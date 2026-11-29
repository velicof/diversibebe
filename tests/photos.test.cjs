// Photo candidates: visible only in local/preview builds until a human approves them; variants are light and
// traceable to the exact original that was reviewed.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const {loader,load}=require('./load-ts.cjs');
const {recipePhotos}=load('src/features/v2/content/photos.ts');
const manifest=require('../docs/ai-ops/photos/manifest.json');
const repo=path.join(__dirname,'..');

// When every staged photo has been published there is no real candidate left: one approved photo is then
// turned back into a candidate inside the test's own module instance (the files on disk are not touched).
function withCandidate(env){
  const load=loader(env),photos=load('src/features/v2/content/photos.ts').recipePhotos;
  let ids=Object.keys(photos).filter((k)=>!photos[k].approved);
  if(!ids.length){ids=[Object.keys(photos)[0]];photos[ids[0]]={...photos[ids[0]],approved:false};}
  return {catalog:load('src/features/v2/catalog.ts'),ids};
}

test('an unapproved photo never appears in an online build; local preview shows it for review',()=>{
  const live=withCandidate({NEXT_PUBLIC_V2_CONTENT_MODE:''}),preview=withCandidate({NEXT_PUBLIC_V2_CONTENT_MODE:'preview'});
  assert.ok(live.ids.length>=1);
  for(const id of live.ids)assert.equal(live.catalog.findAnyRecipe(id).photo,undefined,`${id} hidden online`);
  for(const id of preview.ids)assert.equal(preview.catalog.findAnyRecipe(id).photo.approved,false,`${id} visible locally as a candidate`);
  // Published photos do appear online.
  const online=loader({NEXT_PUBLIC_V2_CONTENT_MODE:''})('src/features/v2/catalog.ts');
  for(const [id,p] of Object.entries(recipePhotos).filter(([,x])=>x.approved))
    assert.equal(online.findAnyRecipe(id).photo.approved,true,`${id} published, visible online`);
});

test('every photo has 480/800/1200 WebP variants, 4:3, ≤150 KB at 800w, traceable to the reviewed original',()=>{
  for(const [id,p] of Object.entries(recipePhotos)){
    assert.deepEqual([...p.widths],[480,800,1200]);
    for(const w of p.widths){
      // Candidates live outside public/ (never served statically); approved photos are static files.
      const file=p.approved?path.join(repo,'public',`${p.base}-${w}.webp`):path.join(repo,'content/photo-candidates',`${id}-${w}.webp`);
      assert.ok(fs.existsSync(file),file);
      assert.equal(fs.statSync(file).size,p.bytes[w]);
      if(!p.approved)assert.equal(fs.existsSync(path.join(repo,'public',`${p.base}-${w}.webp`)),false,`${id}-${w} must not be in public/`);
    }
    assert.ok(p.bytes[800]<=150*1024,`${id} 800w ${p.bytes[800]} bytes`);
    assert.match(p.sourceSha256,/^[a-f0-9]{64}$/);
    const entry=manifest.photos.find((e)=>e.recipeId===id);
    assert.equal(entry.provenance.sourceSha256,p.sourceSha256,`${id}: manifest and asset point to the same original`);
    if(!p.approved)assert.notEqual(entry.imageStatus,'published');
    assert.ok(p.alt.length>=20);
  }
});

test('photo decisions must come from a person; publish refuses without approval and terms',()=>{
  const tmp=path.join(require('node:os').tmpdir(),`decisions-${process.pid}.json`);
  fs.writeFileSync(tmp,JSON.stringify({reviewer:'Gemini agent',decidedAt:'2026-11-03T00:00:00Z',decisions:[]}));
  const before=fs.readFileSync(path.join(repo,'docs/ai-ops/photos/manifest.json'),'utf8');
  const decide=spawnSync(process.execPath,['scripts/photo-import.cjs','decide',tmp],{cwd:repo,encoding:'utf8'});
  assert.notEqual(decide.status,0);assert.match(decide.stderr,/persoană/);
  // A recipe without an approved decision: a staged candidate, otherwise one still waiting for its image.
  const id=Object.keys(recipePhotos).find((k)=>!recipePhotos[k].approved)||manifest.photos.find((e)=>!['approved','published'].includes(e.imageStatus)).recipeId;
  const publish=spawnSync(process.execPath,['scripts/photo-import.cjs','publish',id],{cwd:repo,encoding:'utf8'});
  assert.notEqual(publish.status,0);assert.match(publish.stderr,/Nu public/);
  assert.equal(fs.readFileSync(path.join(repo,'docs/ai-ops/photos/manifest.json'),'utf8'),before,'manifest untouched');
  fs.rmSync(tmp,{force:true});
});

test('candidates are reachable only through the review-gated route, never as static files',async()=>{
  const {photoUrl}=load('src/features/v2/content/photos.ts');
  const [id,asset]=Object.entries(recipePhotos).find(([,x])=>!x.approved)||Object.entries(recipePhotos)[0];
  const p={...asset,approved:false};
  assert.equal(photoUrl(p,800),`/v2/revizie/foto/${id}/800`);
  assert.equal(photoUrl({...p,approved:true},800),`${p.base}-800.webp`);
  // The proxy (review gate) runs for the candidate URL: the matcher only skips static asset extensions.
  const proxySrc=fs.readFileSync(path.join(repo,'src/proxy.ts'),'utf8'),start=proxySrc.indexOf('"/((?!');
  const matcher=JSON.parse(proxySrc.slice(start,proxySrc.indexOf('"',start+1)+1));
  assert.match(`/v2/revizie/foto/${id}/800`,new RegExp('^'+matcher+'$'));
  assert.doesNotMatch(`/v2/revizie/foto/${id}-800.webp`,new RegExp('^'+matcher+'$'),'a .webp URL would bypass the gate');
  assert.ok(fs.readFileSync(path.join(repo,'src/proxy.ts'),'utf8').includes('startsWith("/v2/revizie/")'));
  for(const file of fs.existsSync(path.join(repo,'public/v2/recipes'))?fs.readdirSync(path.join(repo,'public/v2/recipes')):[])
    assert.ok(Object.entries(recipePhotos).some(([k,x])=>x.approved&&file.startsWith(k+'-')),`${file} in public/ is not an approved photo`);
});

test('a regenerated photo is a new version of the same recipe, never a new recipe',()=>{
  const {spawnSync}=require('node:child_process'),path=require('node:path');
  const {parseVersion,pickVersion}=require('../scripts/photo-import.cjs');
  assert.deepEqual({...parseVersion('clatite-ovaz-mar-8-v2.png')},{base:'clatite-ovaz-mar-8',version:2});
  assert.deepEqual({...parseVersion('clatite-ovaz-mar-8.png')},{base:'clatite-ovaz-mar-8',version:1},'the 8 is part of the id, not a version');
  const files=['a-8.png','a-8-v2.png','a-8-v10.png','b.png'];
  assert.equal(pickVersion('a-8',files).file,'a-8-v10.png','newest by number, not alphabetically');
  assert.equal(pickVersion('a-8',files,1).file,'a-8.png');
  assert.equal(pickVersion('a-8',files,2).file,'a-8-v2.png');
  assert.equal(pickVersion('a-8',files,3),undefined);
  const repo=path.join(__dirname,'..');
  const which=spawnSync(process.execPath,['scripts/photo-import.cjs','which','clatite-ovaz-mar-8-v2.png'],{cwd:repo,encoding:'utf8'});
  assert.equal(which.status,0,which.stdout+which.stderr);
  assert.match(which.stdout,/clatite-ovaz-mar-8/);
});

test('stage never approves a version: it stays a candidate until a person decides',()=>{
  const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'../scripts/photo-import.cjs'),'utf8');
  assert.match(src,/writePhotos\(entry\.recipeId, entry, sizes, false, result\.sha256\)/);
  assert.doesNotMatch(src.slice(src.indexOf('async function stage'),src.indexOf('function decide')),/imageStatus = 'approved'|commercialUseTermsChecked = true/);
});
