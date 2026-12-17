# Box 3: gebruikte regels en hun bronnen

_English: [en/box3-sources.md](en/box3-sources.md)_

Gecontroleerd op 8 oktober 2026, de cijfers voor 2027 op 4 november 2026, de vooruitblik vanaf 2029 op 17 november 2026. Box 3 verandert vaak: controleer deze regels opnieuw voordat je op de cijfers van een jaar vertrouwt.

## Forfaitair rendement (belastingjaren vanaf 2023)

De officiële stappen en de cijfers voor 2023–2026 staan in `server/src/domain/box3.ts` (`DEFAULT_RATES`). Je kunt ze aanpassen in de app onder _Box 3 → Regels en tarieven_.

**Afronding** zoals in de rekenvoorbeelden van de Belastingdienst: bezittingen naar beneden en schulden naar boven op hele euro's; het forfaitaire rendement op bezittingen naar beneden en dat op schulden op de dichtstbijzijnde euro (€ 2.494,80 → € 2.495; **aanname**: naar boven afronden geeft in dat voorbeeld hetzelfde, en een voorbeeld dat de twee uit elkaar houdt is nog niet gevonden; het verschil is hooguit € 1 rendement); het aandeel naar beneden op twee decimalen van een procent (82,456% → 82,45%); het voordeel en de belasting per persoon naar beneden op hele euro's. Fiscale partners krijgen elk hun eigen aandeel. De vijf voorbeelden voor 2025 staan als test in `server/test/box3.test.ts` en komen precies uit.

- Belastingdienst, _Hoe wordt mijn box 3-inkomen over 2025 berekend?_ (rekenvoorbeelden, gecontroleerd 7 oktober 2026): https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/berekening-box-3-inkomen-2025

**2027 is aangenomen:** de Eerste Kamer nam het pakket Belastingplan 2027 op 15 december 2026 aan, met de aanpassingen van 3 november (hieronder). Sinds 0.1.60 staat 2027 er daarom niet meer als voorstel in (zonder `"proposal": true` in `box3.json`); van 0.1.11 tot en met 0.1.59 wel. Stand op 17 december 2026:

- **Belastingplan 2027** (Prinsjesdag, 15 september 2026; wetsvoorstel 37.022): box 3 staat niet in het pakket zelf. De kerncijfers gingen uit van een heffingsvrij vermogen van € 60.098 en een tarief van 36%; de gewone actualisatie brengt het forfaitaire rendement op overige bezittingen op **6,37%** (was 6,00%).
- **Brief van het kabinet van 29 september 2026** (Tweede Kamer 2026Z20444): stelde voor het heffingsvrij vermogen per 2027 terug te brengen naar het niveau van 2020, € 30.846 per persoon, en het forfait voor overige bezittingen 1,5 procentpunt te verhogen (naar 7,87%), om mee te betalen aan de novelle hieronder. Tot en met versie 0.1.45 rekende Box3balans met die cijfers.
- **Aanpassing van 3 november 2026** (aanbiedingsbrief bij de derde nota van wijziging en de novelle, Kamerstuk 37 053, nr. 5): "De eerder voorgestelde verlaging van de grens van het heffingsvrij vermogen en heffingsvrij rendement, alsmede het forfait, zal worden geschrapt." Overige bezittingen houden dus 6,37%. De derde nota van wijziging op het Belastingplan past de tabelcorrectiefactor voor 2027 toe voor 59,8% in plaats van 48%, dus een inflatiecorrectie van 1,015548 per 1 januari 2027 (de tabelcorrectiefactor is 1,026: 1 + 59,8% × 0,026). Het heffingsvrij vermogen wordt daarmee € 59.357 × 1,015548 = € 60.279,88, afgerond **€ 60.280**. (De € 60.098 uit het Belastingplan is € 59.357 × 1,01248, met 48%, op dezelfde manier afgerond.)
- **Aangenomen:** door de Tweede Kamer op 12 november 2026 (76 tegen 74) en door de Eerste Kamer op 15 december 2026. De factor 1,015548 staat in de aangenomen tekst (artikel LI van het Belastingplan 2027). De bedragen zelf staan in de ministeriële regeling van december; artikel 10.1 Wet IB 2001 laat de afronding daaraan over. Het forfait voor overige bezittingen staat niet in de wet maar volgt uit de gewone actualisatie.
- **De cijfers van de Belastingdienst** voor de voorlopige aanslag 2027 (gecontroleerd op 17 december 2026), waarmee Box3balans sinds 0.1.61 rekent: banktegoeden **1,27%** en schulden **2,85%** (allebei nog voorlopig; begin 2028 vastgesteld), overige bezittingen **6,38%** (staat vast; de kerncijfers van het Belastingplan noemden 6,37%), heffingsvrij vermogen **€ 60.280**, schuldendrempel **€ 3.900** per persoon, tarief **36%**. Tot en met 0.1.60 rekende Box3balans met 6,37% en met de percentages voor banktegoeden en schulden en de schuldendrempel van 2026. De vijf rekenvoorbeelden van de pagina staan als test in `server/test/box3.test.ts`. In voorbeeld 3 noemt de pagina € 4.913 belasting, maar 36% van € 13.647 is € 4.912,92, en de andere voorbeelden ronden de belasting naar beneden af; Box3balans komt daar op € 4.912.
- **Groene beleggingen:** de vrijstelling en de heffingskorting vervallen per 1 januari 2028, niet al in 2027 zoals eerst gepland. In 2027 is de vrijstelling nog € 200 per persoon (€ 400 met een fiscale partner) en de heffingskorting 0,1%: het Belastingplan 2026 wijzigt artikel 5.13 Wet IB 2001 zo per 1 januari 2027 ([Stb. 2025, 444](https://zoek.officielebekendmakingen.nl/stb-2025-444.html); [wijzigingenoverzicht artikel 5.13](https://wetten.overheid.nl/BWBR0011353/2026-02-21/0/Hoofdstuk5/Afdeling5.3/Artikel5.13/informatie#tab-wijzigingenoverzicht)).
- De percentages voor banktegoeden en schulden over 2027 zijn pas na afloop van het jaar definitief.

Zoals [belastingregels.md](belastingregels.md) beschrijft, staat 2027 er nu als aangenomen maar voorlopig jaar in (`"final": false`). De bron van 2027 is de pagina van de Belastingdienst. **Begin 2028** de definitieve percentages voor banktegoeden en schulden overnemen en `"final": true` zetten ([#4](https://github.com/zenonymous/box3balans/issues/4)). Wie andere cijfers wil, past ze aan onder _Regels en tarieven_.

- Kabinet, _Voorstellen op box 3, koopkracht werkenden en sociale zekerheid_ (29 september 2026, afschrift aan de Eerste Kamer): https://www.eerstekamer.nl/brief_in/20260930/voorstellen_op_box_3_koopkracht/f=/vn1fdr15xiz6.pdf
- Staatssecretaris van Financiën, _Aanbiedingsbrief bij derde nota van wijziging wetsvoorstel Belastingplan 2027, novelle Uitbreiding vermogenswinstbelasting box 3 en toezeggingen tweede wetgevingsoverleg_ (3 november 2026; Kamerstuk 37 053, nr. 5): https://www.tweedekamer.nl/kamerstukken/brieven_regering/detail?id=2026Z23922&did=2026D55254
- Tweede Kamer, _Derde nota van wijziging inzake het Belastingplan 2027_ (3 november 2026; wetsvoorstel 37.022; Word-bestand): https://www.tweedekamer.nl/downloads/document?id=2026D55208
- Eerste Kamer, _Belastingplan 2027 (37.022)_, aangenomen op 15 december 2026: https://www.eerstekamer.nl/wetsvoorstel/37022_belastingplan_2027
- Belastingplan 2027 zoals de Eerste Kamer het aannam (Kamerstukken I 37.022, A; artikel LI, de inflatiecorrectie van 1,015548 voor 2027): https://www.eerstekamer.nl/behandeling/20261112/gewijzigd_voorstel_van_wet_2
- Belastingdienst, _Hoe is het box 3-inkomen op mijn voorlopige aanslag 2027 berekend?_ (rekenvoorbeelden, gecontroleerd 17 december 2026): https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/berekening-box-3-inkomen-2027
- Deloitte, _Pakket Belastingplan 2027: tarieven en heffingskortingen_ (forfait 6,37%): https://www.deloitte.com/nl/nl/services/tax/blogs/pakket-belastingplan-2027-tarieven-heffingskortingen.html
- Rendement, _Vrijstelling groene beleggingen vervalt pas per 2028_: https://www.rendement.nl/inkomen-uit-sparen-en-beleggen/nieuws/vrijstelling-groene-beleggingen-vervalt-pas-per-2028.html
- Holdwise, _Box 3 in 2027_: https://holdwise.nl/kennisbank/box-3-2027

## Wat in welke categorie valt, en van wie het is

Wat de app toepast (Box3balans: _Huishouden_ en _Rekeningen_):

- **Banktegoeden:** bank- en spaartegoeden in Nederland en daarbuiten, contant geld boven de vrijstelling (per persoon € 596 in 2023, € 653 in 2024, € 661 in 2025, € 672 in 2026; het dubbele voor partners die het hele jaar fiscale partner zijn), premiedepots, het niet-vrijgestelde deel van groene spaartegoeden.
- **Overige bezittingen** (beleggingen en andere bezittingen): aandelen, obligaties en andere beleggingen, het niet-vrijgestelde deel van groene beleggingen, overige vorderingen (zoals uitgeleend geld, behalve tussen fiscale partners of tussen ouders en minderjarige kinderen), een tweede woning, een verhuurde woning, overige onroerende zaken, cryptovaluta, kapitaalverzekeringen (met hun eigen vrijstellingen, die de app niet toepast).
- **Schulden:** schulden die niet bij de eigen woning horen, zoals consumptief krediet, studieschuld en leningen voor beleggingen of een tweede woning. Alleen het deel boven de schuldendrempel telt (€ 3.700 in 2024, € 3.800 in 2025 en 2026, € 3.900 in 2027, per persoon).
- **Verhuurde woning:** met huurbescherming telt de WOZ-waarde voor een percentage dat afhangt van de jaarhuur als percentage van de WOZ-waarde: tot en met 1% → 73%; tot en met 2% → 79%; tot en met 3% → 84%; tot en met 4% → 90%; tot en met 5% → 95%; meer → 100%. Dezelfde tabel geldt voor 2023 tot en met 2026 (in `box3.json` per eerste jaar, zodat een nieuwe tabel erbij kan). Verhuur je de woning voor een huur ver onder de gewone, bijvoorbeeld aan je kind of je eigen bv, dan telt altijd 100% (in de app: _aan familie, ver onder de gewone huur_). Gebruikt wordt de WOZ-waarde met waardepeildatum 1 januari van het jaar vóór het belastingjaar.
- **Fiscale partners** mogen de gezamenlijke grondslag sparen en beleggen verdelen zoals ze willen, als het totaal 100% is.
- **Minderjarige kinderen:** hun bezittingen tellen voor de ouder met gezag; hebben beide ouders gezag, dan ieder de helft. Wie op 1 januari 18 of ouder is, doet zelf aangifte.

Bronnen:

- Belastingdienst, _Hoe wordt het box 3-inkomen over 2025 berekend?_ (categorieën, verdeling tussen partners): https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/berekening-box-3-inkomen-2025
- Belastingdienst, _Bezittingen en schulden box 3_ per jaar (leegwaarderatio, WOZ-waardepeildatum, contant geld, kinderen, schuldendrempel): https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/bezittingen_en_schulden_box_3_ (en `fisin2023`, `fisin2024`, `fisin2025`)

## Tegenbewijsregeling: werkelijk in plaats van forfaitair rendement (Wet tegenbewijsregeling box 3)

Is je werkelijke rendement lager dan het forfaitaire, dan kun je over het werkelijke rendement belast worden. Over **2024 en eerder** geef je het door met het formulier _Opgaaf werkelijk rendement_ (OWR) in Mijn Belastingdienst, beschikbaar sinds 8 juli 2025. **Vanaf 2025** vraagt de aangifte inkomstenbelasting zelf of je je werkelijk rendement wilt opgeven; de Belastingdienst rekent dan beide manieren uit en gebruikt de gunstigste.

Wat de app toepast (Box3balans: _Box 3 → jaar → Werkelijk rendement_):

- **Werkelijk rendement** = direct rendement (rente, dividenden **bruto**, huur, andere inkomsten zoals stakingbeloningen) + indirect rendement (alle waardeveranderingen, gerealiseerd en ongerealiseerd, van elke box 3-bezitting die je in het jaar had, niet alleen die op 1 januari) − **werkelijk betaalde rente op box 3-schulden**.
- **Kosten zijn niet aftrekbaar**, behalve rente op schulden. Transactie- en accountkosten verlagen het niet, en ingehouden dividendbelasting ook niet: dividenden tellen bruto.
- **Geen heffingsvrij vermogen** en geen schuldendrempel.
- **Een negatief totaal telt als € 0.** Verliezen schuiven niet door naar andere jaren.
- Rendementen zijn nominaal, zonder inflatiecorrectie, en rente telt in het jaar waarin die opkomt (niet wanneer die wordt uitbetaald). **Benadering in de app:** een transactie telt in het jaar van haar datum. Rente over december die begin januari wordt bijgeschreven, telt dan een jaar te laat; de app waarschuwt bij rente op 1 tot en met 7 januari.
- **Belasting:** het box 3-tarief (36% vanaf 2024) × het werkelijke rendement. Je betaalt nooit meer dan met het forfaitaire rendement: het laagste van de twee geldt.
- **Heffingskorting groene beleggingen:** een heffingskorting op de inkomstenbelasting als geheel, dus bij beide manieren. De app trekt haar daarom aan beide kanten af voordat ze vergelijkt (**aanname**: de Belastingdienst noemt haar niet apart bij het werkelijk rendement).
- **Fiscale partners:** verdeeld naar hun aandeel in de gezamenlijke grondslag. Voor de belasting samen maakt dat niets uit: er is geen heffingsvrij deel en het tarief is vlak.
- **Groene beleggingen:** hun rendement is naar verhouding vrijgesteld. De app laat groene rekeningen en rekeningen "niet in box 3" buiten het werkelijk rendement; dat is een benadering.
- **Rekeningen met waarden per jaar:** de waarde op 1 januari van het jaar erna, min die op 1 januari, min geld erin, plus geld eruit, plus inkomsten. Rente of dividend dat op de rekening zelf binnenkomt, zit al in de eindwaarde en telt één keer. Bij een schuld telt alleen de betaalde rente (aflossen is geen rendement). Een minderjarig kind telt het hele jaar mee voor de ouders, ook als het in de loop van het jaar 18 wordt; de Belastingdienst rekent in dat geval alleen tot de dag van meerderjarigheid. Dat is een benadering. Voor het lopende jaar, zonder waarde op 1 januari erna, is de eindwaarde voorlopig die op 1 januari plus geld erin, min geld eruit, plus de bijgeschreven inkomsten.
- **Bronbelasting op rente uit het buitenland:** de rente telt bruto, net als dividend; wat het land inhield, staat bij de ingehouden belasting. De aangifte vraagt bij elke buitenlandse rekening naar de bruto rente en de ingehouden bronbelasting, en verrekent die tot een maximum (het verdragstarief); meer vraag je terug in dat land. Woon je in het buitenland, dan verreken je niets. Op huur en op betaalde rente legt de app geen bronbelasting vast: voor onroerend goed in het buitenland geldt vrijstelling, geen verrekening.

Bronnen:

- Belastingdienst, _Te verrekenen belasting_ (bronheffing op buitenlandse spaartegoeden, tot een maximum te verrekenen): https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2025/te_verrekenen_belasting
- Raisin, _Belasting_ (per land de bronbelasting, het verrekenbare deel en waar het in de aangifte staat; tweedehands): https://www.raisin.com/nl-nl/belasting/
- Belastingdienst, _Wat is mijn werkelijk rendement?_: https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/wat-is-mijn-werkelijk-rendement
- Belastingdienst, _Werkelijk rendement in belastingaangifte 2025_: https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/werkelijk-rendement-belastingaangifte
- Belastingdienst, _Rekenvoorbeelden berekening werkelijk rendement_ (gecontroleerd 7 oktober 2026; voorbeelden 3, 4 en 8 staan als test in `server/test/box3-examples.test.ts`). De voorbeelden met een verhuurde woning rekenen de waardeverandering over de volle WOZ-waarde; Box3balans gebruikt de leegwaarde, net als voor het forfaitaire rendement. Welke van de twee klopt voor het werkelijk rendement is niet zeker: https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/rekenvoorbeelden-berekening-werkelijk-rendement
- Belastingdienst, veelgestelde vragen over de Opgaaf werkelijk rendement (geen heffingsvrij vermogen; partners): https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/veelgestelde-vragen-opgaaf-werkelijk-rendement
- SRA, overzicht van de tegenbewijsregeling 2017–2027 (bruto dividenden, geen schuldendrempel, partners, toerekening van rente): https://www.sra.nl/dossiers/dossier-hoge-raad-box-3/tegenbewijsregeling-box-3-2017-2027/box-3-een-overzichtsartikel-met-de-belangrijkste-verwijzingen-werkelijk-rendement-box-3-2017-2026

## Vanaf 2029: Wet werkelijk rendement box 3 met de novelle, aangenomen

**Stand op 17 december 2026:** de Eerste Kamer nam op 15 december 2026 de Wet werkelijk rendement box 3 (36.748), de novelle (37.053) en het pakket Belastingplan 2027 (37.022) aan, bij zitten en opstaan. Een voorstel om de stemming uit te stellen haalde het niet (23 tegen 52). De Tweede Kamer had de wet op 12 februari 2026 aangenomen, en de novelle en het Belastingplan op 12 november 2026. De wetten staan nog niet in het Staatsblad.

**Wanneer:** de Wet werkelijk rendement box 3 treedt in werking op een tijdstip dat bij koninklijk besluit wordt bepaald; het kabinet mikt op **1 januari 2029**. De novelle treedt op hetzelfde moment in werking (artikel VII, tweede lid), en de tarieven van het Belastingplan gaan in per 1 januari 2029 (artikel III en artikel LXIA). De app noemt 1 januari 2029 daarom als geplande start.

Hoe het gaat:

- **2027 en 2028:** het huidige stelsel, met forfaitair rendement en de tegenbewijsregeling, en een tarief van 36%. Kosten voor onroerende zaken mogen in de tegenbewijsregeling af (nieuw artikel 5.25a Wet IB 2001, uit het amendement-Grinwis c.s., Kamerstuk 37 053, nr. 14), vanaf een datum die bij koninklijk besluit wordt bepaald (artikel VII, derde lid, van de novelle). Een op 15 december aangenomen motie (Van den Oetelaar, 37.053, I) vraagt het kabinet daar uitvoering aan te geven. De app rekent daar nog niet mee.
- **Vanaf 1 januari 2029 (gepland):** het nieuwe stelsel. **Financiële instrumenten** (aandelen, obligaties, fondsen, opties) en onroerende zaken worden belast op hun **vermogenswinst**, bij verkoop. Volgens het kabinet is dat bij de start circa 90% van het vermogen met waardeontwikkeling in box 3. De rest (banktegoeden, crypto die je zelf hebt, edelmetaal, vorderingen en schulden) valt in 2029 onder de **vermogensaanwas**: elk jaar de waardeverandering.
- **Vanaf 2030:** ook de rest bij verkoop, met een aparte wet. Een aangenomen motie vraagt die uiterlijk met Prinsjesdag 2027 in te dienen en uiterlijk per 1 januari 2030 in te laten gaan.

Regels van het wetsvoorstel met de novelle, zoals de Tweede Kamer ze aannam (de standaardinstelling van de vooruitblik in de app):

- **Rendement per jaar:** het directe rendement plus, voor wat onder de vermogensaanwas valt, de gerealiseerde en ongerealiseerde waardeveranderingen, min kosten. Bij financiële instrumenten en onroerende zaken telt de waardeverandering pas bij verkoop.
- **Onroerende zaken:** de winst telt bij verkoop, of als de zaak box 3 op een andere manier verlaat. Voor wat je bij de start al had, is de verkrijgingsprijs de waarde op dat moment, bij een woning de WOZ-waarde (art. 10a.31). Elk jaar telt de huur als de zaak het hele of nagenoeg het hele jaar verhuurd is, of als de huur hoger is dan de **vastgoedbijtelling**; anders telt de vastgoedbijtelling: **3,35%** van de waarde, bij een woning de WOZ-waarde, naar rato van de dagen dat je de zaak had (art. 5.15, 5.19 en 5.20). Een samenvatting van het wetsvoorstel (Meijburg & Co, mei 2025) noemt 3,55%, maar de tekst die de Tweede Kamer aannam zegt 3,35%.
- **Kosten zijn aftrekbaar**, inclusief transactiekosten, accountkosten en betaalde rente. Dividendbelasting is niet aftrekbaar.
- **Tarief:** **35,5%** over de eerste **€ 60.000** belastbaar inkomen uit sparen en beleggen, **38,5%** daarboven (amendement 37 022, nr. 80, nieuw art. 2.13). In het wetsvoorstel van februari was het 36% over alles. Het amendement wijzigt art. 2.13 met ingang van 1 januari 2029 (artikel III van het Belastingplan 2027); in 2027 en 2028 blijft het 36%. De tabel geldt per belastingplichtige, zoals in box 1; fiscale partners verdelen hun inkomen uit sparen en beleggen zoals ze willen (art. 2.17).
- **Heffingsvrij resultaat:** € 1.800 per belastingplichtige. De verlaging naar € 1.000 uit de brief van 29 september is op 3 november geschrapt.
- **Verliezen** boven € 500 schuiven door naar latere jaren. Terugwenteling naar een eerder jaar staat niet in het wetsvoorstel.
- **Groene beleggingen** houden een heffingskorting.

**Vermogenswinst op financiële instrumenten** (memorie van toelichting bij de novelle, Kamerstuk 37 053, nr. 3: [dossier](https://www.tweedekamer.nl/kamerstukken/wetsvoorstellen/detail?cfg=wetsvoorsteldetails&qry=wetsvoorstel%3A37053)). De app rekent hier nog niet mee; de keuzes staan in [ADR 0013](adr/0013-verkrijgingsprijs-in-de-vooruitblik.md).

- **Waarde bij de start als verkrijgingsprijs:** voor wat je op 1 januari 2029 al had, is de verkrijgingsprijs de waarde in het economische verkeer op die dag. Waardeveranderingen van daarvoor blijven onbelast.
- **Eén gemiddelde:** de verkrijgingsprijs is de gemiddelde prijs van alles wat je van dezelfde soort hebt, zoals in box 2 (art. 5.26), dus over al je rekeningen samen.
- **Kosten in de winst:** aankoopkosten horen bij de verkrijgingsprijs en verkoopkosten gaan van de opbrengst af (art. 5.22 en 5.23).
- **Reguliere voordelen** (dividend, rente) tellen elk jaar, bruto.
- **Voorbeeld uit de toelichting:** Henk heeft op 1 januari 2029 één aandeel van € 1.000 en koopt er twee bij voor € 1.600 per stuk: gemiddeld € 1.400. Met € 50 dividend is er in 2029 € 50 belastbaar. In 2030 verkoopt hij er één voor € 1.700 en krijgt hij € 40 dividend: € 300 winst plus € 40, samen € 340.

**Wat de vooruitblik in de app doet:** hij past de jaarregels hierboven toe op je afgelopen jaren, met de twee tarieven en € 60.000 per persoon als standaard. Financiële instrumenten op rekeningen met transacties tellen bij verkoop, met elk jaar hun reguliere voordelen, zoals hierboven beschreven; de rest telt met de waardeverandering per jaar. Omdat 1 januari 2029 nog niet geweest is, doet de vooruitblik alsof het nieuwe stelsel begon op 1 januari van het eerste jaar dat je ziet ([ADR 0013](adr/0013-verkrijgingsprijs-in-de-vooruitblik.md)). Elke instelling is aan te passen.

Eerder in 2026: vóór de brief van 29 september onderzocht het kabinet opties als een tarief van 35%, een heffingsvrij resultaat van € 1.900 en één jaar verliesverrekening naar achteren. Die brief stelde een vermogenswinstbelasting per 2028 voor, met € 1.000 heffingsvrij resultaat; de vooruitblik had daar tot 0.1.48 een instelling voor.

Niet beschreven in de bronnen, en aangenomen door de app:

- **Fiscale partners:** de app verdeelt het belastbare inkomen gelijk over beide partners, zodat ieder € 60.000 tegen het lage tarief heeft, samen € 120.000. Dat is de goedkoopste verdeling.
- De winst op een woning telt vanaf de WOZ-waarde van het jaar na het eerste dat je invulde. Het wetsvoorstel van februari nam voor wat je bij de start op 1 januari 2028 al had de WOZ-waarde met waardepeildatum 1 januari 2028, en dat is de WOZ-waarde van 2029; hoe dat met een start in 2029 verschuift, staat niet in de tekst van de novelle. Voor een woning die je in die jaren kocht, telt de aankoopprijs.
- Bij een woning vul je bij _Gekocht of verbeterd_ de aankoopprijs met de kosten van de aankoop in, en wat je aan verbeteringen uitgaf; bij _Verkocht voor_ de verkoopprijs min de kosten van de verkoop (art. 5.22 en 5.23). De woning is verkocht in het jaar waarna haar waarde op 1 januari 0 is.
- Een woning die box 3 verlaat, bijvoorbeeld omdat ze je eigen woning wordt, telt als verkocht aan het eind van het jaar ervoor, tegen haar waarde op dat moment (art. 5.31): de WOZ-waarde met die waardepeildatum, dus die van het jaar daarna als je die invulde en die niet 0 is. Een verandering in het deel dat je van een woning hebt, telt niet als verkoop.
- Een woning die verhuurd is met huurbescherming, is het hele jaar verhuurd. Andere huur telt alleen als die hoger is dan de vastgoedbijtelling, ook als de woning zonder huurbescherming het hele jaar verhuurd was.
- De vastgoedbijtelling telt over het hele jaar, ook in het jaar van verkoop: de app kent de datum van verkoop niet. In het jaar van aankoop is de waarde op 1 januari 0, dus telt ze dan niet. In het lopende jaar telt het deel van het jaar dat voorbij is.
- De kosten van een woning, zoals onderhoud, gaan alleen af als de huur telt: artikel 5.38 laat alleen kosten voor de huur toe. Volgens de samenvatting van Meijburg & Co mag onderhoud ook af van de vastgoedbijtelling; de app volgt de wettekst.
- Een verlies van minstens de drempel schuift volledig door.
- Doorgeschoven verliezen worden verrekend met het resultaat dat overblijft na het heffingsvrije resultaat.

Bronnen:

- Eerste Kamer, wetsvoorstel 36.748, aangenomen op 15 december 2026, met het artikel over de inwerkingtreding: https://www.eerstekamer.nl/wetsvoorstel/36748_wet_werkelijk_rendement_box
- Eerste Kamer, _Senaat kiest voor vermogenswinstbelasting_ (15 december 2026): https://www.eerstekamer.nl/nieuws/20261215/senaat_kiest_voor
- Novelle zoals de Eerste Kamer hem aannam (Kamerstukken I 37.053, A; artikel II, onderdeel C, de kostenaftrek voor onroerende zaken, en artikel VII, de inwerkingtreding): https://www.eerstekamer.nl/behandeling/20261112/gewijzigd_voorstel_van_wet
- Tweede Kamer, novelle (Kamerstuk 37 053), met de memorie van toelichting (nr. 3) en de stemming van 12 november 2026: https://www.tweedekamer.nl/kamerstukken/wetsvoorstellen/detail?cfg=wetsvoorsteldetails&qry=wetsvoorstel%3A37053
- Eerste Kamer, novelle 37.053, aangenomen op 15 december 2026, met de motie-Van den Oetelaar (I): https://www.eerstekamer.nl/wetsvoorstel/37053_novelle_uitbreiding
- Belastingplan 2027, wetsvoorstel (Kamerstuk 37 022, nr. 2), artikel III: de Wet IB 2001 gewijzigd met ingang van 1 januari 2029: https://zoek.officielebekendmakingen.nl/kst-37022-2.html
- Gewijzigd amendement Klaver en Dassen (Kamerstuk 37 022, nr. 80), twee tarieven in box 3: https://www.tweedekamer.nl/downloads/document?id=2026D57504
- Taxlive, _Tweede Kamer toch akkoord met pakket Belastingplan 2027 en novelle box 3_ (12 november 2026): https://www.taxlive.nl/nl/documenten/vn-vandaag/tweede-kamer-toch-akkoord-met-pakket-belastingplan-2027-en-novelle-box-3
- Meijburg & Co, _Pakket Belastingplan 2027 en Novelle aangenomen door de Tweede Kamer_ (13 november 2026): https://www.meijburg.nl/nieuws/pakket-belastingplan-2027-en-novelle-uitbreiding-vermogenswinstbelasting-box-3-aangenomen
- Wetsvoorstel zoals de Tweede Kamer het aannam (Kamerstukken I 36.748, A), artikelen 5.15, 5.19, 5.20, 5.22, 5.23, 5.31, 5.38 en 10a.31: https://zoek.officielebekendmakingen.nl/kst-36748-A.html
- Meijburg & Co, samenvatting van het wetsvoorstel (mei 2025): https://www.meijburg.nl/sites/default/files/2025-05/Definitieve%20wetsvoorstel%20Wet%20werkelijk%20rendement%20box%203%20gepubliceerd%20mei%202025_2.pdf
- Kabinet, _Voorstellen op box 3, koopkracht werkenden en sociale zekerheid_ (29 september 2026): https://www.eerstekamer.nl/brief_in/20260930/voorstellen_op_box_3_koopkracht/f=/vn1fdr15xiz6.pdf
- SRA, _Wet werkelijk rendement box 3 (voorlopig) nog niet aangenomen_: https://www.sra.nl/nieuwsoverzicht/2026/wet-werkelijk-rendement-box-3-voorlopig-nog-niet-aangenomen
- SRA, overzicht van het wetsvoorstel (tarief, € 1.800, € 500, aftrekbare kosten): https://www.sra.nl/dossiers/dossier-hoge-raad-box-3/box-3-vanaf-2027/box-3-een-overzichtsartikel-met-de-belangrijkste-verwijzingen-box-3-vanaf-2027
- Rijksoverheid, _Plannen werkelijk rendement box 3_: https://www.rijksoverheid.nl/onderwerpen/inkomstenbelasting/plannen-werkelijk-rendement-box-3
- Nextens, opties voor de novelle (22 juni 2026): https://www.nextens.nl/fiscaal-nieuws/nieuws/cat2/wet-werkelijk-rendement-box-3-krijgt-novelle-op-prinsjesdag/
