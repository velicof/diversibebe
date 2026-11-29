# Preflight de lansare V2 — 29 nov. 2026

## Stare
| Zonă | Stare |
|---|---|
| Repository | `release/v2-rc`, local `827b6c5` (+ acest raport); pe Preview `5615cc0`. `main` (V1) neschimbat: `9c56e83`. Fișierele Antigravity din `content/gemini-import` neatinse |
| V2 | Rutele `/v2/*` funcționale; poarta cu cod de invitație pe Preview |
| Autentificare | Supabase real; Google + email/parolă; „Confirm email” oprit; SMTP propriu neconfirmat (afectează doar resetarea parolei) |
| Planificator | 1/3/5/7 zile × mesele alese; migrația aplicată în producție pe 14 nov.; salvare atomică |
| Listă de cumpărături | din toate mesele, cantități adunate pe unitate, se recalculează la orice schimbare |
| Alergii | filtrare pe ingrediente (cumulativ, derivate, neverificate excluse din plan), niciun blocaj; mesaj medical + mesaj nou pentru mai multe alergii |
| Mobil | E2E pe 390×844, emulare telefon cu touch (Chromium) și WebKit (motorul Safari). **Fără test pe iPhone/Android real** |
| Fotografii | **87 publicate** (aprobate de fondator 29 nov., prin pipeline: decide → publish); 9 de refăcut |

## Verificări rulate (codul `827b6c5`)
Typecheck, lint V2, build: OK · unitare + DB: **161/161** · E2E Chromium: toate trec (3 omise, ca întotdeauna) ·
E2E WebKit: toate trec, cu excepția testului cunoscut „Tab pe linkuri” (comportament Safari).

## Imagini și Vercel
- Nicio cerere `/_next/image`: fotografiile sunt `<img>` cu WebP pregenerate (`/v2/recipes/<id>-<lățime>.webp`), restul imaginilor
  trec prin loaderul propriu fără optimizare; `main` are `unoptimized: true`. Limita de transformări a contului **nu afectează** V2/V1.
- Candidatele foto sunt servite doar prin ruta protejată de cod de revizie; în build-ul online apar numai fotografiile publicate.

## Fotografii Antigravity
106 imagini / 96 rețete verificate una câte una (`docs/product/PHOTO-REVIEW-2026-11-29.md`):
- **87 trec** (versiunea cea mai bună aleasă la 8 rețete cu variante) → pregătite ca candidate.
- **9 de refăcut**: ingrediente inventate (sos de iaurt ×3, banană, unt de nuci), fruct greșit, biberon în cadru, recipient care pare
  sare, biluțe fără măr vizibil.
- Publicarea cere: **o persoană** care confirmă (pipeline-ul refuză un revizor AI) și **condițiile de utilizare comercială**
  confirmate (Antigravity: https://antigravity.google/terms; Gemini: https://ai.google.dev/gemini-api/terms). Fișierul
  `docs/ai-ops/photos/decisions-2026-11-29.json` e pre-completat: rămâne de pus numele în `reviewer`.

## Verdict
- **P0 (blocante tehnice): niciunul.**
- **P1 (înainte de primele familii):**
  1. Testul fondatorului pe iPhone real (și un Android) — baza nu arată încă nicio folosire a planificatorului nou.
  2. Notă de confidențialitate V2 pentru datele despre alergii (date despre sănătate) + consimțământ — text de aprobat de fondator
     (schița de conținut în `BETA-GO-NOGO.md` §6).
  3. ~~Aprobarea fotografiilor~~ — făcut 29 nov.: 87 publicate (reviewer „Fondator DiversiBebe”, condiții: termsUrl Antigravity + Gemini API).
  4. SMTP: sau configurat, sau beta anunțată „doar cu Google”.
- **P2:** butonul BebeAsist pe `/acces-beta` (fișier V1 comun); în plan, rândurile arată pictograma chiar dacă rețeta are fotografie;
  Next 16.2.0 pe `main`; cheile Vercel de marcat Sensitive; protecția parolelor compromise.
- **GO tehnic. Publicarea pentru părinți: după punctele P1.1–P1.2.**

## Forma publicării (recomandată): `beta.diversibebe.com`
- **Făcut:** domeniul a fost adăugat în Vercel, legat **doar** de branch-ul `release/v2-rc` (gratuit). Inactiv până la DNS.
- **De făcut (fondator, Namecheap → Advanced DNS):** `CNAME`, gazdă `beta`, valoare `ffa7a106f29c127c.vercel-dns-017.com.`
  (alternativ `cname.vercel-dns.com.`).
- **De făcut (Supabase → Auth → URL Configuration → Redirect URLs):** `https://beta.diversibebe.com/**`.
- **Push `release/v2-rc`** (ultimele commituri) ca beta să ruleze codul de azi.
- Impact V1: **zero** (producția rămâne `main`; BebeAsist neatins). Domeniul propriu e scutit de Vercel Authentication; rămâne poarta
  cu cod de invitație și `noindex`.
- **Rollback:** ștergi înregistrarea DNS sau scoți domeniul din Vercel (Settings → Domains). Baza de date nu trebuie atinsă.

## Verificări post-deploy (după DNS + push)
`https://beta.diversibebe.com/v2` → pagina de cod (200, `noindex`) · cu cod: Azi, Descoperă, Plan, Profil · login Google →
revenire pe `beta.` · un plan 3 × 3 salvat apare în baza de date · fără erori la rulare în Vercel · V1 `www.diversibebe.com` neschimbat.
