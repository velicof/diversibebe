# Pre-verificare fotografii Antigravity — 29 nov. 2026

**Nu este o aprobare.** Pipeline-ul cere ca aprobarea vizuală să fie făcută de o persoană (`docs/ai-ops/GEMINI-HANDOFF.md`,
`scripts/photo-import.cjs decide`). Agentul a verificat fiecare imagine față de ingredientele rețetei, vârsta minimă,
`mustNotAppear` și stilul (ceramică crem mată, lemn deschis, in bej, accesorii salvie, 4:3, fără text). Nu e o validare medicală.

- Pe disc: **106** imagini pentru **96** rețete (`content/gemini-import/incoming`, originalele neatinse).
- În aplicație acum: **0** fotografii publicate. **Actualizare 29 nov.:** fondatorul a aprobat toate cele 87; publicate prin `decide` + `publish` (vezi `docs/ai-ops/photos/decisions-2026-11-29.json`).
- Trec pre-verificarea: **87** rețete (versiunea aleasă mai jos). De refăcut: **9**.

## De refăcut (nu se publică)
| Rețetă | Motiv |
|---|---|
| Biluțe cu măr, cremă de brânză și scorțișoară (`biluze-mar-crema-branza-12`) | v1: jucărie de pluș în cadru (element decorativ); v2: biluțe aurii, netede, nu se vede mărul ras din rețetă |
| Cereale de casă cu nuci și fructe uscate (`cereale-casa-nuci-fructe-10`) | arată ca terci, rețeta e un amestec de cereale de casă; biberon în fundal |
| Clătite din făină de năut cu banană (`clatite-banana-naut`) | lângă clătite e o cremă maro care pare unt de nuci (nu e în rețetă; ricotta opțională ar fi albă) |
| Clătite de dovleac cu ricotta (`clatite-dovleac-ricotta`) | banană pe farfurie — nu e în rețetă |
| Iaurt cu ovăz fin și fructe (`iaurt-ovaz-fructe-10`) | fructele din imagine sunt pere/mere; rețeta cere căpșuni și afine |
| Pancake cu banane și ovăz (fără făină) (`pancake-banane-ovaz-10`) | sos de iaurt lângă clătite — nu e în rețetă |
| Piure de avocado cu banană și chia (`piure-avocado-banana-chia-10`) | în fundal un recipient cu cristale albe (pare sare/zahăr) — „sare, zahăr sau miere vizibile” |
| Tortițe de cartof dulce cu ou (`tortita-cartof-dulce-ou-10`) | bol cu sos alb (iaurt/smântână) — nu e în rețetă |
| Waffle de dovlecel cu brânză (`waffle-dovlecel-branza-10`) | bol cu sos alb — nu e în rețetă |

## Variante multiple — alegerea
| Rețetă | Aleasă | De ce |
|---|---|---|
| Clătite de ovăz cu măr ras (`clatite-ovaz-mar-8`) | v2 | v1 pe farfurie albastră și cu borcan în cadru; v2 pe ceramică crem |
| Cuscus cu legume mediteraneene (`cus-cus-legume-12`) | v2 | v1 în bol piersică; v2 în ceramică crem |
| Piure de năut cu tahini și morcov fiert (`naut-piure-tahini-morcov`) | v2 | ambele cu bețe de morcov; v2 are morcovul vizibil fiert (rețeta: morcov fiert). De verificat că nu pare crud |
| Piure de banană & avocado (`piure-banana`) | v2 | v1 are scorțișoară deasupra, opțională abia de la 8 luni; rețeta e de 6+ |
| Piure de cartof dulce cu scorțișoară (`piure-cartof-dulce-scortisoara`) | v2 | v2 mai curat; v1 cu bețe de pâine (opțională) |
| Mămăligă cu afine (`polenta-afine`) | v2 | v2: terci cu afine pasate, potrivit pentru 6+; v1: batoane cu afine întregi coapte și căpșuni |
| Salată de ou cu avocado (`salata-ou-avocado`) | v1 | v2 are fâșii de avocado tăvălite prin semințe; v1 arată exact salata din rețetă |
| Supă cremă de broccoli (`supa-crema-broccoli-12`) | v3 | v1 și v2 au crutoane de pâine (nu sunt în rețetă); v3 fără |

## Trec, cu o observație
| Rețetă | Observație |
|---|---|
| Brânză de vaci cu afine (`branza-vaci-afine-8`) | afinele par zdrobite, nu întregi (8+); de confirmat |
| Orez cu lapte de cocos și scorțișoară (`orez-lapte-cocos-scortisoara`) | felii de portocală (opționale în rețetă) lângă batoanele de orez |
| Dip de sfeclă cu nuci și castravete (`dip-sfecla-nuci`) | lingurița e roz, nu verde salvie (stil) |
| Bol de fasole neagră cu avocado (`bol-fasole-neagra`) | fâșii de avocado cu semințe de cânepă (în rețetă) |

## Toate cele 87 care trec
- Avocado pasat cu lămâie (`avocado-suc-lamaie`)
- Banană cu iaurt și scorțișoară (`banana-iaurt-scortisoara`)
- Bol de fasole neagră cu avocado (`bol-fasole-neagra`)
- Brânză de vaci cu afine (`branza-vaci-afine-8`)
- Brioșe de dovleac și ovăz (`briose-dovleac-ovaz-10`)
- Budincă de broccoli cu brânză (`budinca-broccoli-branza`)
- Budincă de chia cu cocos și mango (`budinca-chia-cocos`)
- Budincă de chia cu piersici (`budinca-chia-piersici`)
- Budincă de griș cu fructe (`budinca-gris-fructe-10`)
- Budincă de orez cu pere (`budinca-orez`)
- Cartofi dulci umpluți cu brânză și spanac (`cartofi-dulci-umpluti`)
- Clătite clasice cu fructe proaspete (`clatite-clasice-fructe-12`)
- Clătite de ovăz cu măr ras (`clatite-ovaz-mar-8`, v2)
- Clătite verzi de spanac cu brânză (`clatite-spanac-branza-10`)
- Cremă de banane cu unt de arahide (`crema-banane-unt-arahide-10`)
- Curcan cu piure de mazăre (`curcan-mazare-piure-8`)
- Cuscus cu legume mediteraneene (`cus-cus-legume-12`, v2)
- Dip de fasole albă cu fasole verde la abur (`dip-fasole-alba-verde`)
- Dip de sfeclă cu nuci și castravete (`dip-sfecla-nuci`)
- Fasole roșie cu roșii și iaurt (`fasole-rosie-rosii`)
- Mini frittata cu ardei și brânză (`frittata-ardei-branza-10`)
- Griș cu lapte și fructe de sezon (`gris-lapte-fructe-10`)
- Hummus cu castravete și pâine moale (`hummus-castravete`)
- Iaurt cu unt de arahide și banană (`iaurt-unt-arahide`)
- Iaurt cu unt de migdale (`iaurt-unt-migdale`)
- Mâncare de spanac cu ou (`mancare-spanac-ou`)
- Măr fiert cu scorțișoară (`mar-fiert-scortisoara`)
- Mini quiche cu legume (`mini-quiche-legume-10`)
- Mini muffins de morcov și mere (`muffins-morcov-mere-10`)
- Piure de năut cu tahini și morcov fiert (`naut-piure-tahini-morcov`, v2)
- Omletă curcubeu cu legume (`omleta-legume-curcubeu`)
- Omletă cu morcov ras și brânză (`omleta-morcov-branza-8`)
- Orez cremos cu morcov (`orez-cremos-morcov-6`)
- Orez cu cocos, curry și ou (`orez-cu-ou-curry`)
- Orez cremos cu dovleac și brânză de vaci (`orez-dovleac-branza-vaci`)
- Orez cu lapte de cocos și scorțișoară (`orez-lapte-cocos-scortisoara`)
- Orez cu lapte și mere fierte (`orez-lapte-mere-scortisoara-10`)
- Ou fiert tare cu „soldăței" de toast (`ou-fiert-soldati-toast`)
- Pain perdu (pâine prăjită în ou) cu fructe (`paine-perdue-fructe-12`)
- Paste cu broccoli și ricotta (`paste-broccoli-ricotta-cina`)
- Paste de mic dejun cu brânză și ou (`paste-mic-dejun-branza-ou`)
- Paste cu somon și smântânică (`paste-somon-smantana`)
- Pere fierte cu ricotta și scorțișoară (`pere-fierte-ricotta`)
- Piure de banană & avocado (`piure-banana`, v2)
- Piure de broccoli cu cartof (`piure-broccoli-cartof-6`)
- Piure de cartof dulce cu scorțișoară (`piure-cartof-dulce-scortisoara`, v2)
- Piure de cartof cu spanac și somon (`piure-cartof-spanac-somon`)
- Piure de cod cu morcov și păstârnac (`piure-cod-morcov-pastarnac`)
- Piure de conopidă cu pui (`piure-conopida-pui-6`)
- Piure de curcan cu morcov și cartof (`piure-curcan-morcov-6`)
- Piure de dovleac cu linte și turmeric (`piure-dovleac-linte-6`)
- Piure de dovlecel (`piure-dovlecel`)
- Piure de mazăre cu cartof și curcan (`piure-mazare-cartof-curcan`)
- Piure de mazăre cu cartof dulce (`piure-mazare-cartof-dulce`)
- Piure de mazăre cu mentă pe pâine moale (`piure-mazare-menta-paine-moale`)
- Piure morcov & cartof dulce (`piure-morcov`)
- Piure de morcov cu fasole verde (`piure-morcov-fasole-verde`)
- Piure de morcov cu pui sfărâmat (`piure-morcov-pui-cina`)
- Piure de păstârnac cu măr (`piure-pastarnac-mar-paine-moale`)
- Piure de păstârnac cu pui și morcov (`piure-pastarnac-pui-6`)
- Terci de ovăz cu piure de prune (`piure-prune-ovaz`)
- Piure de pui cu legume (`piure-pui`)
- Piure de sfeclă și morcov (`piure-sfecla-morcov`)
- Mămăligă cu afine (`polenta-afine`, v2)
- Mămăligă cu roșii și ricotta (`polenta-rosii-ricotta`)
- Porridge de hrișcă cu căpșuni (`porridge-hrisca-capsuni-10`)
- Risotto de morcov cu linte roșie (`risotto-morcov-linte`)
- Salată de ou cu avocado (`salata-ou-avocado`, v1)
- Salată de ou cu avocado și roșie (`salata-ou-avocado-pranz`)
- Omletă de dovlecel (`scramble-ou-dovlecel`)
- Scramble de ou cu spanac și cartof dulce (`scramble-ou-spanac-cartof`)
- Scramble de ou cu tofu (`scramble-ou-tofu`)
- Smoothie bowl cu fructe și semințe (`smoothie-bowl-fructe-10`)
- Bol de somon cu orez (`somon-orez-bol`)
- Supă cremă de broccoli (`supa-crema-broccoli-12`, v3)
- Supă cremă de conopidă cu cartof (`supa-crema-conopida-cartof`)
- Supă cremă de dovleac (`supa-dovleac`)
- Supă de linte cu cocos și turmeric (`supa-linte-cocos-turmeric`)
- Tartine cu brânză de vaci și roșii (`tartine-branza-rosii-10`)
- Terci de mei cu banană și scorțișoară (`terci-mei-banana-scortisoara`)
- Terci mov de ovăz cu afine (`terci-mov-afine`)
- Terci de orez cu pere (`terci-orez-pere-8`)
- Terci de ovăz cu piersici (`terci-ovaz-piersici`)
- Terci de quinoa cu mango (`terci-quinoa-mango`)
- Pâine moale cu avocado (`toast-avocado`)
- French toast cu banană (`toast-french-ou-banane-10`)
- Toast cu ricotta, avocado și susan (`toast-ricotta-avocado-susan`)
