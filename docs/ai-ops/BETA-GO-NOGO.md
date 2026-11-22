# Beta cu părinți reali — stabilizare și GO/NO-GO

*22 nov. 2026 · cost 0 lei · fără Vercel Pro · fără migrații noi · `main` și V1 neschimbate.*

## 1. Preview și rutele V2
- Preview: `6d123a7`, `dpl_B9vWvsu2vw8mnCcZVGXXXd1cDShY`, READY, fără erori la rulare.
- Orice `/v2/*` fără cod de invitație → pagina `/acces-beta` (200), cum e proiectat. Agentul nu introduce coduri, deci rutele din
  spatele porții au fost verificate pe același cod, local (suita E2E de mai jos): `/v2`, `/v2/azi`, `/v2/idei`, `/v2/plan`,
  `/v2/profil`, `/v2/cont`, `/v2/pregatire`, `/v2/onboarding`, `/v2/retete/<id>`, `/v2/jurnal`, `/v2/premium`.
- **Blocaj pentru părinți:** proiectul are „Vercel Authentication” pe toate adresele `*.vercel.app` (excepție doar domeniile
  proprii). Un părinte fără cont Vercel **nu poate deschide** adresa de Preview, nici cu codul de invitație.

## 2. Imagini (limita de 5.000 de transformări a contului)
- V2 (`release/v2-rc`): `images.loader: "custom"` (`src/image-loader.ts`) — nicio cerere `/_next/image`; fotografiile V2 au
  variante WebP pregenerate (fișiere statice). Candidatele foto sunt servite de o rută care citește fișiere gata făcute.
- V1 (`main`, producția): `images.unoptimized: true` — nici V1 nu folosește optimizarea Vercel.
- În cod nu există nicio adresă `/_next/image` (singura mențiune e excluderea din matcher-ul `src/proxy.ts`).
- Concluzie: DiversiBebe nu consumă transformări și nu poate primi 402 de la optimizarea imaginilor; limita atinsă de NUO Store
  nu afectează DiversiBebe. (Consumul pe proiect nu se poate citi prin uneltele disponibile; concluzia vine din configurație și cod.)
- Nu există fișiere AVIF; WebP e suficient. Nicio imagine nu a fost modificată.

## 3. Teste (Next 16.4.6, codul `a981063`)
| Verificare | Rezultat |
|---|---|
| Typecheck, lint V2, build | OK (lint pe tot `src` arată 46 de erori **doar în fișiere V1 vechi**, neatinse) |
| Unitare + baza de date | 160/160 |
| E2E Chromium (mobil 390×844 + emulare telefon Android cu touch în `phone.spec`) | 146 trec, 3 omise |
| E2E WebKit (motorul Safari) | 145 trec, 3 omise, 1 eșec cunoscut: navigarea cu Tab pe linkuri (Safari nu o face implicit) |

Fluxuri acoperite: cont (email/parolă pe GoTrue real local), profil copil, alergii și marcaje, plan 3 zile × 3 mese, înlocuire și
eliminare, lista de cumpărături cu cantități, salvare și reconectare, navigare mobilă, doi copii, invitat → cont, eroare de rețea.

**Ce NU e dovedit:**
- **Google login** nu poate fi rulat local; ultima dovadă e din jurnalele Supabase (10 nov.). Jurnalele Supabase (plan gratuit)
  păstrează ~1 zi: azi autentificarea e sănătoasă (53/53 `user` 200).
- **Niciun test pe iPhone sau Android real.** Baza de producție arată: de la migrația din 14 nov. **niciun plan salvat, nicio
  setare de planificator, niciun eveniment V2**; ultima activitate V2: 13 nov. Retestul pe iPhone nu a avut loc (sau nu a ajuns la salvare).

## 4. Remedieri P0/P1 făcute local
- **P0 — Next.js 16.4.3 → 16.4.6** (`a981063`): build-ul de producție se oprea pe versiunea vulnerabilă (7 avertismente
  moderate, între care expunerea de cookie HttpOnly pe rute Edge — poarta `/v2` rulează în proxy). Patch, fără schimbări
  incompatibile; `npm audit` (producție): 0 vulnerabilități. **Nepublicat** (push = aprobare separată).
- `main` (V1) are Next 16.2.0, tot în intervalul vulnerabil → corecție separată pentru V1, cu aprobarea ta.

## 5. Fotografii
`docs/product/PHOTO-INVENTORY.md`: 106 imagini pentru 96 de rețete, niciuna aprobată. **Lotul A = 17 rețete** care apar cel mai des
în planuri și în Descoperă — ajunge pentru beta. Beta nu depinde de fotografii (rețetele fără foto au prezentarea actuală, onestă).

## 6. Blocaje reale pentru beta
| # | Blocaj | Stare | Ce trebuie |
|---|---|---|---|
| B1 | **Acces pentru părinți** (Preview cere cont Vercel) | blocant | Un domeniu propriu pentru branch (vezi §7) |
| B2 | **SMTP** (Resend) | neconfirmat; „P0” în `RELEASE-READINESS.md` | Confirmi configurarea; sau beta doar cu Google, cu recuperarea prin Google |
| B3 | **Confidențialitate**: alergiile/reacțiile copilului sunt date despre sănătate (categorie specială GDPR); `/termeni` spune „nu partajăm cu terți”, dar folosim Supabase, Vercel, Google, iar BebeAsist (V1) trimite date unui furnizor AI | blocant | Notă de confidențialitate V2 + consimțământ explicit pentru alergii (schiță mai jos; verificare juridică recomandată) |
| B4 | **BebeAsist**: dezactivat pe `release/v2-rc` (API 503 din 27 oct.), ascuns în `/v2`, dar butonul V1 apare pe `/acces-beta`; **activ în V1 producție** | decizie | Pentru beta pe subdomeniu: nimic de făcut în V1. Opțional (P2): ascunderea butonului pe `/acces-beta` (fișier V1 comun, cere aprobare) |
| B5 | Avertismente: conținut nevalidat medical | **OK** | Mesajul medical în Azi/Descoperă/Plan/Profil; „nu are o revizie medicală” pe fiecare rețetă; fără „100% sigur” |
| B6 | Siguranța datelor | parțial | RLS verificat; security advisor: 3 observații vechi (protecția parolelor compromise oprită — poate cere plan plătit; `consume_bebeasist_quota` SECURITY DEFINER; tabel intern fără politici). Rămâne de marcat cheile Vercel ca „Sensitive” și rotite |
| B7 | Test real pe iPhone/Android | lipsă | Retestul tău (`IPHONE-RETEST-PLANNER.md`) + un telefon Android |

### Schiță: ce trebuie să spună nota de confidențialitate V2 (de verificat juridic)
Ce date (cont, copil: etichetă și etapă, alimente încercate, alergii/reacții, plan, preferințe, evenimente anonime de folosire),
de ce (personalizarea meselor), temeiul (consimțământ explicit pentru alergii), cine le prelucrează (Supabase — UE, Vercel,
Google pentru autentificare), cât timp, drepturile (acces, ștergere, export) și contactul; că rețetele nu au revizie medicală.

## 7. GO/NO-GO: publicare protejată

### Opțiunea A (recomandată) — subdomeniu propriu pentru beta, fără atingerea V1
`beta.diversibebe.com` atașat **doar** branch-ului `release/v2-rc` în Vercel. Domeniile proprii sunt excluse din Vercel
Authentication, iar poarta cu cod de invitație rămâne. Variabilele V2 sunt deja setate pentru acest branch.
- Cere: (1) push `a981063` (Next 16.4.6); (2) domeniul în Vercel (gratuit pe Hobby); (3) o înregistrare DNS `CNAME beta →
  cname.vercel-dns.com` la Namecheap (o faci tu sau aprobi); (4) URL-ul `https://beta.diversibebe.com/**` în Supabase Redirect URLs.
- Impact V1: **zero** (producția rămâne `main`, BebeAsist neschimbat). Rollback: scoți domeniul din Vercel sau ștergi înregistrarea DNS.

### Opțiunea B — `www.diversibebe.com/v2` (ce ai cerut)
Înseamnă că `main` primește cele 85 de commituri ale branch-ului (fast-forward, fără conflicte) și variabilele V2 în Production.
Efecte asupra V1: **BebeAsist se oprește în V1** (API 503), Next 16.2 → 16.4.6, 28 fișiere din afara V2 schimbate (layout, proxy,
`globals.css`, `istoric`, `planSelection`, `nutrition`, configurația de imagini), plus verificarea completă V1 în browser care
lipsește din ultimul ciclu. Rollback: Instant Rollback în Vercel la deploymentul de acum al lui `main` (baza nu trebuie
atinsă: V1 nu folosește tabelele V2).

### Decizie
**NO-GO pentru opțiunea B acum** (schimbă V1, inclusiv BebeAsist, fără verificarea V1 în browser).
**GO condiționat pentru opțiunea A**, după: push-ul cu Next 16.4.6 (aprobare), retestul tău pe iPhone pe Preview,
decizia SMTP (B2) și nota de confidențialitate aprobată (B3). Primele 10–15 familii pot intra apoi pe `beta.diversibebe.com`.
