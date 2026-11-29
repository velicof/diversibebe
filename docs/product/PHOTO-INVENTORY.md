# Inventar foto pentru aprobare

*Generat 2026-11-22 din catalog, planificator și lista fișierelor din `content/gemini-import/incoming`
(doar citire; nimic din folderul Antigravity nu a fost modificat). Prioritatea = cât de des apare rețeta în planurile generate
(etapele 6–12, 7 zile, mesele implicite, 30 min) și pe primul ecran din Descoperă.*

## Situație
- Catalog publicat: **289** rețete. În aplicație acum: **87** fotografii publicate (29 nov. 2026); 9 de regenerat
  (vizibile doar prin ruta de revizie protejată); restul au prezentare cu pictogramă sau ilustrație.
- Imagini generate de Antigravity: **106** fișiere pentru **96** rețete (toate trec verificarea tehnică; **niciuna
  aprobată vizual**). Previzualizări WebP: `content/gemini-import/review/`.
- Beta nu depinde de fotografii: o rețetă fără fotografie rămâne cu prezentarea actuală, onestă („Prezentare de catalog”).

## Cum se aprobă (per imagine)
Checklist (`docs/ai-ops/GEMINI-HANDOFF.md`): ingredientele din imagine sunt cele din rețetă; textura și forma de servire potrivite
vârstei minime (fără bucăți rotunde întregi, nuci întregi etc.); nimic din ce nu e în rețetă; fără text, mărci sau mâini de adult
în poziții nesigure. Marchezi în coloana „Decizie”: **OK**, **v2** (varianta a doua), **Refă** sau **Nu**.
După aprobare: `imageStatus: "approved"` în `docs/ai-ops/photos/manifest.json` (cu numele tău), apoi publicarea controlată, câte un lot.

## Lotul A — de revizuit întâi (apar des în planuri și în Descoperă)
| # | Rețetă | Masa | Vârsta | Alergeni | Imagini | Decizie |
|---|---|---|---|---|---|---|
| 1 | Piure de păstârnac cu măr (`piure-pastarnac-mar-paine-moale`) | Prânz | 6+ luni | Gluten, Lapte, Fructe cu coajă | 1 | |
| 2 | Piure de păstârnac cu pui și morcov (`piure-pastarnac-pui-6`) | Prânz | 6+ luni | — | 1 | |
| 3 | Piure de curcan cu morcov și cartof (`piure-curcan-morcov-6`) | Prânz | 6+ luni | — | 1 | |
| 4 | Orez cremos cu dovleac și brânză de vaci (`orez-dovleac-branza-vaci`) | Cină | 8+ luni | Lapte | 1 | |
| 5 | Piure de cod cu morcov și păstârnac (`piure-cod-morcov-pastarnac`) | Prânz | 8+ luni | Pește | 1 | |
| 6 | Iaurt cu unt de migdale (`iaurt-unt-migdale`) | Mic dejun | 6+ luni | Lapte, Fructe cu coajă | 1 · pregătită | |
| 7 | Clătite de dovleac cu ricotta (`clatite-dovleac-ricotta`) | Mic dejun | 8+ luni | Gluten, Ou, Lapte, Fructe cu coajă | 1 | |
| 8 | Pere fierte cu ricotta și scorțișoară (`pere-fierte-ricotta`) | Mic dejun | 8+ luni | Lapte, Fructe cu coajă | 1 | |
| 9 | Supă cremă de dovleac (`supa-dovleac`) | Cină | 6+ luni | Lapte | 1 | |
| 10 | Brioșe de dovleac și ovăz (`briose-dovleac-ovaz-10`) | Mic dejun | 10+ luni | Gluten, Ou, Lapte | 1 | |
| 11 | Cereale de casă cu nuci și fructe uscate (`cereale-casa-nuci-fructe-10`) | Mic dejun | 10+ luni | Gluten, Fructe cu coajă | 1 | |
| 12 | Mini muffins de morcov și mere (`muffins-morcov-mere-10`) | Mic dejun | 10+ luni | Gluten, Ou, Lapte | 1 | |
| 13 | Omletă cu morcov ras și brânză (`omleta-morcov-branza-8`) | Mic dejun | 8+ luni | Ou, Lapte | 1 | |
| 14 | Piure de mazăre cu cartof și curcan (`piure-mazare-cartof-curcan`) | Cină | 8+ luni | Lapte | 1 | |
| 15 | Terci de orez cu pere (`terci-orez-pere-8`) | Mic dejun | 8+ luni | Lapte | 1 | |
| 16 | Clătite de ovăz cu măr ras (`clatite-ovaz-mar-8`) | Mic dejun | 8+ luni | Gluten, Ou, Lapte | 2 · pregătită | |
| 17 | Iaurt cu unt de arahide și banană (`iaurt-unt-arahide`) | Mic dejun | 6+ luni | Arahide, Lapte | 1 | |

## Lotul B — apar uneori în planuri
| # | Rețetă | Masa | Vârsta | Alergeni | Imagini | Decizie |
|---|---|---|---|---|---|---|
| 1 | Orez cremos cu morcov (`orez-cremos-morcov-6`) | Prânz | 6+ luni | Lapte | 1 | |
| 2 | Piure de dovleac cu linte și turmeric (`piure-dovleac-linte-6`) | Prânz | 6+ luni | — | 1 | |
| 3 | Măr fiert cu scorțișoară (`mar-fiert-scortisoara`) | Gustare | 6+ luni | — | 1 | |

## Lotul C — rar în planurile implicite (pot aștepta)
| # | Rețetă | Masa | Vârsta | Imagini | Decizie |
|---|---|---|---|---|---|
| 1 | Avocado pasat cu lămâie (`avocado-suc-lamaie`) | Gustare | 6+ luni | 1 | |
| 2 | Banană cu iaurt și scorțișoară (`banana-iaurt-scortisoara`) | Gustare | 7+ luni | 1 | |
| 3 | Biluțe cu măr, cremă de brânză și scorțișoară (`biluze-mar-crema-branza-12`) | Gustare | 12+ luni | 2 | |
| 4 | Bol de fasole neagră cu avocado (`bol-fasole-neagra`) | Mic dejun | 6+ luni | 1 | |
| 5 | Brânză de vaci cu afine (`branza-vaci-afine-8`) | Gustare | 8+ luni | 1 | |
| 6 | Budincă de broccoli cu brânză (`budinca-broccoli-branza`) | Cină | 10+ luni | 1 | |
| 7 | Budincă de chia cu cocos și mango (`budinca-chia-cocos`) | Mic dejun | 6+ luni | 1 | |
| 8 | Budincă de chia cu piersici (`budinca-chia-piersici`) | Mic dejun | 8+ luni | 1 | |
| 9 | Budincă de griș cu fructe (`budinca-gris-fructe-10`) | Mic dejun | 10+ luni | 1 | |
| 10 | Budincă de orez cu pere (`budinca-orez`) | Gustare | 7+ luni | 1 | |
| 11 | Cartofi dulci umpluți cu brânză și spanac (`cartofi-dulci-umpluti`) | Cină | 10+ luni | 1 | |
| 12 | Clătite din făină de năut cu banană (`clatite-banana-naut`) | Mic dejun | 8+ luni | 1 | |
| 13 | Clătite clasice cu fructe proaspete (`clatite-clasice-fructe-12`) | Mic dejun | 12+ luni | 1 | |
| 14 | Clătite verzi de spanac cu brânză (`clatite-spanac-branza-10`) | Mic dejun | 10+ luni | 1 | |
| 15 | Cremă de banane cu unt de arahide (`crema-banane-unt-arahide-10`) | Mic dejun | 10+ luni | 1 | |
| 16 | Curcan cu piure de mazăre (`curcan-mazare-piure-8`) | Prânz | 8+ luni | 1 | |
| 17 | Cuscus cu legume mediteraneene (`cus-cus-legume-12`) | Cină | 12+ luni | 2 | |
| 18 | Dip de fasole albă cu fasole verde la abur (`dip-fasole-alba-verde`) | Prânz | 6+ luni | 1 | |
| 19 | Dip de sfeclă cu nuci și castravete (`dip-sfecla-nuci`) | Prânz | 8+ luni | 1 | |
| 20 | Fasole roșie cu roșii și iaurt (`fasole-rosie-rosii`) | Prânz | 6+ luni | 1 | |
| 21 | Mini frittata cu ardei și brânză (`frittata-ardei-branza-10`) | Mic dejun | 10+ luni | 1 | |
| 22 | Griș cu lapte și fructe de sezon (`gris-lapte-fructe-10`) | Mic dejun | 10+ luni | 1 | |
| 23 | Hummus cu castravete și pâine moale (`hummus-castravete`) | Mic dejun | 8+ luni | 1 | |
| 24 | Iaurt cu ovăz fin și fructe (`iaurt-ovaz-fructe-10`) | Mic dejun | 10+ luni | 1 | |
| 25 | Mâncare de spanac cu ou (`mancare-spanac-ou`) | Cină | 10+ luni | 1 | |
| 26 | Mini quiche cu legume (`mini-quiche-legume-10`) | Mic dejun | 10+ luni | 1 | |
| 27 | Piure de năut cu tahini și morcov fiert (`naut-piure-tahini-morcov`) | Cină | 8+ luni | 2 | |
| 28 | Omletă curcubeu cu legume (`omleta-legume-curcubeu`) | Mic dejun | 8+ luni | 1 | |
| 29 | Orez cu cocos, curry și ou (`orez-cu-ou-curry`) | Mic dejun | 8+ luni | 1 | |
| 30 | Orez cu lapte de cocos și scorțișoară (`orez-lapte-cocos-scortisoara`) | Mic dejun | 8+ luni | 1 | |
| 31 | Orez cu lapte și mere fierte (`orez-lapte-mere-scortisoara-10`) | Mic dejun | 10+ luni | 1 | |
| 32 | Ou fiert tare cu „soldăței" de toast (`ou-fiert-soldati-toast`) | Mic dejun | 10+ luni | 1 | |
| 33 | Pain perdu (pâine prăjită în ou) cu fructe (`paine-perdue-fructe-12`) | Mic dejun | 12+ luni | 1 | |
| 34 | Pancake cu banane și ovăz (fără făină) (`pancake-banane-ovaz-10`) | Mic dejun | 10+ luni | 1 | |
| 35 | Paste cu broccoli și ricotta (`paste-broccoli-ricotta-cina`) | Cină | 8+ luni | 1 | |
| 36 | Paste de mic dejun cu brânză și ou (`paste-mic-dejun-branza-ou`) | Mic dejun | 8+ luni | 1 | |
| 37 | Paste cu somon și smântânică (`paste-somon-smantana`) | Prânz | 10+ luni | 1 | |
| 38 | Piure de avocado cu banană și chia (`piure-avocado-banana-chia-10`) | Mic dejun | 10+ luni | 1 | |
| 39 | Piure de banană & avocado (`piure-banana`) | Mic dejun | 6+ luni | 2 | |
| 40 | Piure de broccoli cu cartof (`piure-broccoli-cartof-6`) | Prânz | 6+ luni | 1 | |
| 41 | Piure de cartof dulce cu scorțișoară (`piure-cartof-dulce-scortisoara`) | Mic dejun | 6+ luni | 2 | |
| 42 | Piure de cartof cu spanac și somon (`piure-cartof-spanac-somon`) | Cină | 8+ luni | 1 | |
| 43 | Piure de conopidă cu pui (`piure-conopida-pui-6`) | Prânz | 6+ luni | 1 | |
| 44 | Piure de dovlecel (`piure-dovlecel`) | Prânz | 6+ luni | 1 | |
| 45 | Piure de mazăre cu cartof dulce (`piure-mazare-cartof-dulce`) | Prânz | 6+ luni | 1 | |
| 46 | Piure de mazăre cu mentă pe pâine moale (`piure-mazare-menta-paine-moale`) | Prânz | 8+ luni | 1 | |
| 47 | Piure morcov & cartof dulce (`piure-morcov`) | Prânz | 6+ luni | 1 | |
| 48 | Piure de morcov cu fasole verde (`piure-morcov-fasole-verde`) | Prânz | 6+ luni | 1 | |
| 49 | Piure de morcov cu pui sfărâmat (`piure-morcov-pui-cina`) | Cină | 8+ luni | 1 | |
| 50 | Terci de ovăz cu piure de prune (`piure-prune-ovaz`) | Mic dejun | 8+ luni | 1 | |
| 51 | Piure de pui cu legume (`piure-pui`) | Prânz | 6+ luni | 1 | |
| 52 | Piure de sfeclă și morcov (`piure-sfecla-morcov`) | Mic dejun | 8+ luni | 1 | |
| 53 | Mămăligă cu afine (`polenta-afine`) | Mic dejun | 6+ luni | 2 | |
| 54 | Mămăligă cu roșii și ricotta (`polenta-rosii-ricotta`) | Prânz | 6+ luni | 1 | |
| 55 | Porridge de hrișcă cu căpșuni (`porridge-hrisca-capsuni-10`) | Mic dejun | 10+ luni | 1 | |
| 56 | Risotto de morcov cu linte roșie (`risotto-morcov-linte`) | Cină | 8+ luni | 1 | |
| 57 | Salată de ou cu avocado (`salata-ou-avocado`) | Mic dejun | 6+ luni | 2 | |
| 58 | Salată de ou cu avocado și roșie (`salata-ou-avocado-pranz`) | Prânz | 6+ luni | 1 | |
| 59 | Omletă de dovlecel (`scramble-ou-dovlecel`) | Mic dejun | 6+ luni | 1 | |
| 60 | Scramble de ou cu spanac și cartof dulce (`scramble-ou-spanac-cartof`) | Mic dejun | 8+ luni | 1 | |
| 61 | Scramble de ou cu tofu (`scramble-ou-tofu`) | Mic dejun | 8+ luni | 1 | |
| 62 | Smoothie bowl cu fructe și semințe (`smoothie-bowl-fructe-10`) | Mic dejun | 10+ luni | 1 | |
| 63 | Bol de somon cu orez (`somon-orez-bol`) | Mic dejun | 8+ luni | 1 | |
| 64 | Supă cremă de broccoli (`supa-crema-broccoli-12`) | Prânz | 12+ luni | 3 | |
| 65 | Supă cremă de conopidă cu cartof (`supa-crema-conopida-cartof`) | Cină | 8+ luni | 1 | |
| 66 | Supă de linte cu cocos și turmeric (`supa-linte-cocos-turmeric`) | Cină | 8+ luni | 1 | |
| 67 | Tartine cu brânză de vaci și roșii (`tartine-branza-rosii-10`) | Mic dejun | 10+ luni | 1 | |
| 68 | Terci de mei cu banană și scorțișoară (`terci-mei-banana-scortisoara`) | Mic dejun | 8+ luni | 1 | |
| 69 | Terci mov de ovăz cu afine (`terci-mov-afine`) | Mic dejun | 6+ luni | 1 | |
| 70 | Terci de ovăz cu piersici (`terci-ovaz-piersici`) | Mic dejun | 6+ luni | 1 | |
| 71 | Terci de quinoa cu mango (`terci-quinoa-mango`) | Mic dejun | 8+ luni | 1 | |
| 72 | Pâine moale cu avocado (`toast-avocado`) | Mic dejun | 8+ luni | 1 | |
| 73 | French toast cu banană (`toast-french-ou-banane-10`) | Mic dejun | 10+ luni | 1 | |
| 74 | Toast cu ricotta, avocado și susan (`toast-ricotta-avocado-susan`) | Mic dejun | 8+ luni | 1 | |
| 75 | Tortițe de cartof dulce cu ou (`tortita-cartof-dulce-ou-10`) | Mic dejun | 10+ luni | 1 | |
| 76 | Waffle de dovlecel cu brânză (`waffle-dovlecel-branza-10`) | Mic dejun | 10+ luni | 1 | |

## Fără imagine, dar des în planuri (candidate pentru generarea următoare)
| # | Rețetă | Masa | Vârsta |
|---|---|---|---|
| 1 | Piure de țelină cu morcov și pui (`piure-telina-morcov-pui`) | Prânz | 6+ luni |
| 2 | Piure de păstârnac cu pere și pui (`piure-pastarnac-pere-pui`) | Cină | 8+ luni |
| 3 | Piure de dovleac cu mere și scorțișoară (`piure-dovleac-mere-scortisoara`) | Cină | 8+ luni |
| 4 | Piure de varză kale cu cartof și pui (`piure-varza-kale-cartof-pui`) | Cină | 8+ luni |
| 5 | Paste cu curcan și sos de dovleac (`paste-curcan-sos-dovleac`) | Cină | 10+ luni |
| 6 | Omletă moale cu legume (`omleta-legume-8`) | Prânz | 8+ luni |
| 7 | Năut pasat cu morcov și paste mici (`naut-morcov-paste-8`) | Prânz | 8+ luni |
| 8 | Piure de cartof cu somon (`piure-cartof-somon-6`) | Prânz | 6+ luni |
| 9 | Supă cremă de dovleac cu cartof dulce (`supa-dovleac-cartof-dulce`) | Cină | 8+ luni |
| 10 | Ciorbă ușoară de legume cu smântână (`ciorba-burta-falsa-bebelusi`) | Cină | 10+ luni |
| 11 | Sardine cu piure de cartof (`sardine-piure-cartof`) | Prânz | 8+ luni |
| 12 | Cod cu piure de țelină și mere (`cod-piure-telina-mere`) | Cină | 12+ luni |
| 13 | Supă cremă de linte roșie cu morcov (`supa-linte-rosie-morcov`) | Prânz | 6+ luni |
| 14 | Piure de morcov cu năut (`piure-morcov-naut-6`) | Prânz | 6+ luni |
| 15 | Quesadilla cu dovleac și mozzarella (`quesadilla-dovleac`) | Prânz | 12+ luni |
| 16 | Supă cremă de mazăre cu mentă (`supa-crema-mazare-menta`) | Prânz | 10+ luni |
| 17 | Supă de legume cu paste alfabet (`supa-legume-paste-alfabet`) | Prânz | 12+ luni |
| 18 | Piure de broccoli cu cartof și brânză (`piure-brocoli-cartof-branza`) | Cină | 8+ luni |
| 19 | Supă cremă de sparanghel (`supa-crema-sparanghel-cartof`) | Cină | 10+ luni |
| 20 | Brioșe cu dovleac și nuci pecan (`briose-dovleac-nuci-12`) | Gustare | 12+ luni |

## Recomandare
- Pentru beta ajung lotul A (17 rețete) aprobat: acoperă mesele văzute cel mai des. Loturile B (3) și C (76) pot veni după.
- Cele 20 rețete frecvente fără imagine rămân cu prezentarea actuală până la un lot nou de generare (cost 0, cu aceeași aprobare).
