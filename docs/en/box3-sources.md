# Box 3: the rules used and their sources

_Nederlands: [box3-sources.md](../box3-sources.md)_

Checked on 8 October 2026, the 2027 figures on 4 November 2026, the preview from 2029 on 17 November 2026. Box 3 changes often: check these rules again before you rely on the figures for a year. The sources are Dutch; their titles are kept as they are.

## Deemed return (tax years from 2023)

The official steps and the figures for 2023–2026 are in `server/src/domain/box3.ts` (`DEFAULT_RATES`). You can adjust them in the app under _Box 3 → Rules & rates_.

**Rounding** as in the Belastingdienst's worked examples: assets down and debts up to whole euros; the deemed return on assets down and the one on debts to the nearest euro (€2,494.80 → €2,495; **assumption**: rounding up gives the same in that example, and an example that tells the two apart hasn't been found yet; the difference is at most €1 of return); the share down to two decimals of a percent (82.456% → 82.45%); the benefit and the tax per person down to whole euros. Fiscal partners each get their own share. The five examples for 2025 are a test in `server/test/box3.test.ts` and come out exactly.

- Belastingdienst, _Hoe wordt mijn box 3-inkomen over 2025 berekend?_ (worked examples, checked 7 October 2026): https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/berekening-box-3-inkomen-2025

**2027 has been adopted:** the Senate (Eerste Kamer) adopted the Belastingplan 2027 package on 15 December 2026, with the changes of 3 November (below). So since 0.1.60, 2027 is no longer in as a proposal (no `"proposal": true` in `box3.json`); from 0.1.11 up to 0.1.59 it was. Status on 17 December 2026:

- **Belastingplan 2027** (tax plan; Prinsjesdag, 15 September 2026; bill 37.022): box 3 isn't in the package itself. The key figures assumed a tax-free allowance of €60,098 and a rate of 36%; the usual update brings the deemed return on other assets to **6.37%** (was 6.00%).
- **Cabinet letter of 29 September 2026** (House of Representatives 2026Z20444): proposed taking the tax-free allowance back to the 2020 level from 2027, €30,846 per person, and raising the deemed return for other assets by 1.5 percentage points (to 7.87%), to help pay for the amendment (novelle) below. Up to version 0.1.45, Box3balans used those figures.
- **Change of 3 November 2026** (cover letter for the third amendment (nota van wijziging) and the novelle, Kamerstuk 37 053, no. 5): the earlier proposed cuts of the tax-free allowance and the tax-free result, and the change to the deemed return, are dropped ("zal worden geschrapt"). So other assets keep 6.37%. The third amendment to the Belastingplan applies the table correction factor for 2027 at 59.8% instead of 48%, so an inflation correction of 1.015548 on 1 January 2027 (the table correction factor is 1.026: 1 + 59.8% × 0.026). That makes the tax-free allowance €59,357 × 1.015548 = €60,279.88, rounded **€60,280**. (The Belastingplan's €60,098 is €59,357 × 1.01248, at 48%, rounded the same way.)
- **Adopted:** by the House of Representatives on 12 November 2026 (76 to 74) and by the Senate on 15 December 2026. The factor 1.015548 is in the adopted text (article LI of the Belastingplan 2027). The amounts themselves are in the ministerial regulation in December; article 10.1 of the Wet IB 2001 leaves the rounding to it. The deemed return for other assets isn't in the law but follows from the usual update.
- **The Belastingdienst's figures** for the 2027 provisional assessment (checked on 17 December 2026), which Box3balans uses since 0.1.61: bank balances **1.27%** and debts **2.85%** (both still provisional; set in early 2028), other assets **6.38%** (fixed; the Belastingplan's key figures said 6.37%), tax-free allowance **€60,280**, debt threshold **€3,900** per person, rate **36%**. Up to 0.1.60 Box3balans used 6.37% and 2026's percentages for bank balances and debts and its debt threshold. The page's five worked examples are tests in `server/test/box3.test.ts`. In example 3 the page gives €4,913 tax, but 36% of €13,647 is €4,912.92, and the other examples round the tax down; Box3balans arrives at €4,912.
- **Green investments:** the exemption and the tax credit end on 1 January 2028, not already in 2027 as first planned. In 2027 the exemption is still €200 per person (€400 with a fiscal partner) and the credit 0.1%: the Belastingplan 2026 changes article 5.13 Wet IB 2001 that way from 1 January 2027 ([Stb. 2025, 444](https://zoek.officielebekendmakingen.nl/stb-2025-444.html); [change overview of article 5.13](https://wetten.overheid.nl/BWBR0011353/2026-02-21/0/Hoofdstuk5/Afdeling5.3/Artikel5.13/informatie#tab-wijzigingenoverzicht)).
- The percentages for bank balances and debts for 2027 are only final after the year has ended.

As [belastingregels.md](belastingregels.md) describes, 2027 is now in as an adopted but provisional year (`"final": false`). The 2027 source is the Belastingdienst's page. **In early 2028**, take over the final percentages for bank balances and debts and set `"final": true` ([#4](https://github.com/zenonymous/box3balans/issues/4)). Anyone who wants other figures adjusts them under _Rules & rates_.

- Kabinet, _Voorstellen op box 3, koopkracht werkenden en sociale zekerheid_ (29 September 2026, copy to the Senate): https://www.eerstekamer.nl/brief_in/20260930/voorstellen_op_box_3_koopkracht/f=/vn1fdr15xiz6.pdf
- Staatssecretaris van Financiën, _Aanbiedingsbrief bij derde nota van wijziging wetsvoorstel Belastingplan 2027, novelle Uitbreiding vermogenswinstbelasting box 3 en toezeggingen tweede wetgevingsoverleg_ (3 November 2026; Kamerstuk 37 053, no. 5): https://www.tweedekamer.nl/kamerstukken/brieven_regering/detail?id=2026Z23922&did=2026D55254
- Tweede Kamer (House of Representatives), _Derde nota van wijziging inzake het Belastingplan 2027_ (third amendment, 3 November 2026; bill 37.022; Word file): https://www.tweedekamer.nl/downloads/document?id=2026D55208
- Eerste Kamer (Senate), _Belastingplan 2027 (37.022)_, adopted on 15 December 2026: https://www.eerstekamer.nl/wetsvoorstel/37022_belastingplan_2027
- The Belastingplan 2027 as the Senate adopted it (Kamerstukken I 37.022, A; article LI, the inflation correction of 1.015548 for 2027): https://www.eerstekamer.nl/behandeling/20261112/gewijzigd_voorstel_van_wet_2
- Belastingdienst, _How is my Box 3 income calculated on my provisional assessment 2027?_ (worked examples, checked 17 December 2026): https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/berekening-box-3-inkomen-2027
- Deloitte, _Pakket Belastingplan 2027: tarieven en heffingskortingen_ (deemed return 6.37%): https://www.deloitte.com/nl/nl/services/tax/blogs/pakket-belastingplan-2027-tarieven-heffingskortingen.html
- Rendement, _Vrijstelling groene beleggingen vervalt pas per 2028_: https://www.rendement.nl/inkomen-uit-sparen-en-beleggen/nieuws/vrijstelling-groene-beleggingen-vervalt-pas-per-2028.html
- Holdwise, _Box 3 in 2027_: https://holdwise.nl/kennisbank/box-3-2027

## What falls in which category, and whose it is

What the app applies (Box3balans: _Household_ and _Accounts_):

- **Banktegoeden (bank balances):** bank and savings balances in the Netherlands and abroad, cash above the exemption (per person €596 in 2023, €653 in 2024, €661 in 2025, €672 in 2026; double for partners who are fiscal partners all year), premium deposits, the non-exempt part of green savings.
- **Overige bezittingen (other assets)** (investments and other assets): shares, bonds and other investments, the non-exempt part of green investments, other receivables (such as money lent to others, except between fiscal partners or between parents and minor children), a second home, a let home, other real estate, cryptocurrencies, capital insurance policies (with their own exemptions, which the app doesn't apply).
- **Schulden (debts):** debts that don't belong to the home you live in, such as consumer credit, student debt and loans for investments or a second home. Only the part above the debt threshold counts (€3,700 in 2024, €3,800 in 2025 and 2026, €3,900 in 2027, per person).
- **Let home:** with rent protection the WOZ value counts at a percentage that depends on the annual rent as a percentage of the WOZ value: up to and including 1% → 73%; up to and including 2% → 79%; up to and including 3% → 84%; up to and including 4% → 90%; up to and including 5% → 95%; more → 100%. The same table applies for 2023 up to and including 2026 (in `box3.json` per first year, so a new table can be added). If you let the home for a rent far below the normal one, for example to your child or your own company, 100% always counts (in the app: _to family, well below the usual rent_). The WOZ value with valuation date 1 January of the year before the tax year is used.
- **Fiscal partners** may split the joint savings and investment base as they like, as long as the total is 100%.
- **Minor children:** their assets count for the parent with custody; if both parents have custody, half each. Anyone who is 18 or older on 1 January files their own return.

Sources:

- Belastingdienst, _Hoe wordt het box 3-inkomen over 2025 berekend?_ (categories, split between partners): https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/berekening-box-3-inkomen-2025
- Belastingdienst, _Bezittingen en schulden box 3_ per year (vacant-value ratio, WOZ valuation date, cash, children, debt threshold): https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/bezittingen_en_schulden_box_3_ (and `fisin2023`, `fisin2024`, `fisin2025`)

## Tegenbewijsregeling: actual instead of deemed return (Wet tegenbewijsregeling box 3)

If your actual return is lower than the deemed return, you can be taxed on the actual return. For **2024 and earlier** you report it with the _Opgaaf werkelijk rendement_ (OWR) form in Mijn Belastingdienst, available since 8 July 2025. **From 2025** the income tax return itself asks whether you want to report your actual return; the Belastingdienst then calculates both ways and uses the more favourable one.

What the app applies (Box3balans: _Box 3 → year → Actual return_):

- **Actual return** = direct return (interest, dividends **gross**, rent, other income such as staking rewards) + indirect return (all changes in value, realised and unrealised, of every box 3 asset you had during the year, not only those on 1 January) − **interest actually paid on box 3 debts**.
- **Costs aren't deductible**, except interest on debts. Transaction and account costs don't reduce it, and neither does dividend tax withheld: dividends count gross.
- **No tax-free allowance** and no debt threshold.
- **A negative total counts as €0.** Losses don't carry over to other years.
- Returns are nominal, without inflation correction, and interest counts in the year it accrues (not when it's paid out). **Approximation in the app:** a transaction counts in the year of its date. Interest over December credited early in January then counts a year late; the app warns about interest on 1 to 7 January.
- **Tax:** the box 3 rate (36% from 2024) × the actual return. You never pay more than with the deemed return: the lower of the two applies.
- **Tax credit for green investments:** a credit on the income tax as a whole, so with both ways. The app therefore deducts it on both sides before comparing (**assumption**: the Belastingdienst doesn't mention it separately for the actual return).
- **Fiscal partners:** split by their share in the joint base. For the tax together that makes no difference: there's no tax-free part and the rate is flat.
- **Green investments:** their return is exempt proportionally. The app leaves green accounts and accounts "not in box 3" out of the actual return; that's an approximation.
- **Accounts with values per year:** the value on 1 January of the next year, minus the one on 1 January, minus money in, plus money out, plus income. Interest or dividend that comes in on the account itself is already in the end value and counts once. For a debt only the interest paid counts (repaying isn't a return). A minor child counts for the parents the whole year, even if they turn 18 during the year; the Belastingdienst only counts until the day they come of age in that case. That's an approximation. For the running year, without a value on the next 1 January, the end value for now is the one on 1 January plus money in, minus money out, plus the income credited.
- **Withholding tax on interest from abroad:** the interest counts gross, like dividend; what the country withheld is shown with the tax withheld. The tax return asks, for each account abroad, for the gross interest and the withholding tax, and offsets it up to a maximum (the treaty rate); anything above that you reclaim in that country. If you live abroad, you offset nothing. The app records no withholding tax on rent or on interest paid: real estate abroad is exempted, not credited.

Sources:

- Belastingdienst, _Te verrekenen belasting_ (withholding on foreign savings, offset up to a maximum): https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2025/te_verrekenen_belasting
- Raisin, _Belasting_ (per country the withholding tax, the part you can offset and where it goes in the return; second-hand): https://www.raisin.com/nl-nl/belasting/
- Belastingdienst, _Wat is mijn werkelijk rendement?_: https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/wat-is-mijn-werkelijk-rendement
- Belastingdienst, _Werkelijk rendement in belastingaangifte 2025_: https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/werkelijk-rendement-belastingaangifte
- Belastingdienst, _Rekenvoorbeelden berekening werkelijk rendement_ (checked 7 October 2026; examples 3, 4 and 8 are a test in `server/test/box3-examples.test.ts`). The examples with a let home calculate the change in value over the full WOZ value; Box3balans uses the vacant value, just as for the deemed return. Which of the two is right for the actual return isn't certain: https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/rekenvoorbeelden-berekening-werkelijk-rendement
- Belastingdienst, frequently asked questions about the Opgaaf werkelijk rendement (no tax-free allowance; partners): https://www.belastingdienst.nl/wps/wcm/connect/nl/box-3/content/veelgestelde-vragen-opgaaf-werkelijk-rendement
- SRA, overview of the rebuttal scheme 2017–2027 (gross dividends, no debt threshold, partners, allocation of interest): https://www.sra.nl/dossiers/dossier-hoge-raad-box-3/tegenbewijsregeling-box-3-2017-2027/box-3-een-overzichtsartikel-met-de-belangrijkste-verwijzingen-werkelijk-rendement-box-3-2017-2026

## From 2029: Wet werkelijk rendement box 3 with the amendment, adopted

**Status on 17 December 2026:** on 15 December 2026 the Senate (Eerste Kamer) adopted the Wet werkelijk rendement box 3 (36.748), the amendment (novelle, 37.053) and the Belastingplan 2027 package (37.022), by a show of hands. A proposal to postpone the vote failed (23 to 52). The House of Representatives (Tweede Kamer) had passed the law on 12 February 2026, and the amendment and the Belastingplan on 12 November 2026. The laws aren't in the Staatsblad (the official gazette) yet.

**When:** the Wet werkelijk rendement box 3 takes effect at a time set by royal decree; the cabinet aims for **1 January 2029**. The amendment takes effect at the same moment (article VII, second paragraph), and the Belastingplan's rates apply from 1 January 2029 (article III and article LXIA). So the app gives 1 January 2029 as the planned start.

How it goes:

- **2027 and 2028:** the current system, with the deemed return and the rebuttal scheme, and a rate of 36%. Costs for real estate become deductible in the rebuttal scheme (new article 5.25a Wet IB 2001, from the Grinwis et al. amendment, Kamerstuk 37 053, nr. 14), from a date set by royal decree (article VII, third paragraph, of the novelle). A motion adopted on 15 December (Van den Oetelaar, 37.053, I) asks the cabinet to carry it out. The app doesn't calculate with this yet.
- **From 1 January 2029 (planned):** the new system. **Financial instruments** (shares, bonds, funds, options) and real estate are taxed on their **capital gain** (vermogenswinst), when sold. According to the cabinet that's about 90% of the assets with changes in value in box 3 at the start. The rest (bank balances, crypto you hold yourself, precious metal, receivables and debts) falls under **capital accrual** (vermogensaanwas) in 2029: the change in value every year.
- **From 2030:** the rest on sale too, through a separate law. An adopted motion asks for it to be submitted by Prinsjesdag 2027 at the latest and to take effect by 1 January 2030 at the latest.

Rules of the bill with the amendment, as the Tweede Kamer adopted them (the default setting of the preview in the app):

- **Return per year:** the direct return plus, for what falls under capital accrual, the realised and unrealised changes in value, minus costs. For financial instruments and real estate, the change in value only counts when sold.
- **Real estate:** the gain counts when it's sold, or when it leaves box 3 in another way. For what you already had at the start, the acquisition price is its value then, for a home the WOZ value (art. 10a.31). Each year the rent counts if it's let for all or nearly all of the year, or if the rent is higher than the **vastgoedbijtelling** (real estate addition); otherwise the vastgoedbijtelling counts: **3.35%** of the value, for a home the WOZ value, in proportion to the days you owned it (art. 5.15, 5.19 and 5.20). A summary of the bill (Meijburg & Co, May 2025) says 3.55%, but the text the Tweede Kamer passed says 3.35%.
- **Costs are deductible**, including transaction costs, account costs and interest paid. Dividend tax isn't deductible.
- **Rate:** **35.5%** on the first **€60,000** of taxable income from saving and investing, **38.5%** above it (amendment 37 022, nr. 80, new art. 2.13). In the bill of February it was 36% on everything. The amendment changes art. 2.13 from 1 January 2029 (article III of the Belastingplan 2027); in 2027 and 2028 it stays 36%. The table applies per taxpayer, as in box 1; fiscal partners divide their income from saving and investing as they like (art. 2.17).
- **Tax-free result:** €1,800 per taxpayer. The cut to €1,000 from the letter of 29 September was dropped on 3 November.
- **Losses** above €500 carry forward to later years. Carrying back to an earlier year isn't in the bill.
- **Green investments** keep a tax credit.

**Capital gain on financial instruments** (explanatory memorandum to the amendment, Kamerstuk 37 053, nr. 3: [dossier](https://www.tweedekamer.nl/kamerstukken/wetsvoorstellen/detail?cfg=wetsvoorsteldetails&qry=wetsvoorstel%3A37053)). The app doesn't calculate with this yet; the choices are in [ADR 0013](adr/0013-verkrijgingsprijs-in-de-vooruitblik.md).

- **The value at the start as the acquisition price:** for what you already had on 1 January 2029, the acquisition price is its market value on that day. Changes in value before then stay untaxed.
- **One average:** the acquisition price is the average price of everything you hold of the same kind, as in box 2 (art. 5.26), so across all your accounts together.
- **Costs in the gain:** the costs of buying are part of the acquisition price and the costs of selling come off the proceeds (art. 5.22 and 5.23).
- **Regular benefits** (dividend, interest) count every year, gross.
- **Example from the memorandum:** Henk has one share worth €1,000 on 1 January 2029 and buys two more at €1,600 each: €1,400 on average. With €50 dividend, €50 is taxable in 2029. In 2030 he sells one for €1,700 and gets €40 dividend: a gain of €300 plus €40, €340 together.

**What the preview in the app does:** it applies the yearly rules above to your past years, with the two rates and €60,000 per person as the default. Financial instruments on accounts with transactions count when sold, with their regular benefits each year, as described above; the rest counts with its change in value each year. Since 1 January 2029 hasn't happened yet, the preview acts as if the new system started on 1 January of the first year shown ([ADR 0013](adr/0013-verkrijgingsprijs-in-de-vooruitblik.md)). Every setting can be adjusted.

Earlier in 2026: before the letter of 29 September, the cabinet looked into options such as a rate of 35%, a tax-free result of €1,900 and carrying losses back one year. That letter proposed a capital gains tax from 2028, with a €1,000 tax-free result; the preview had a setting for it until 0.1.48.

Not described in the sources, and assumed by the app:

- **Fiscal partners:** the app divides the taxable income evenly over both partners, so each has €60,000 at the lower rate, €120,000 together. That's the cheapest division.
- A home's gain counts from its WOZ value of the year after the first you entered. For what you already had at a start on 1 January 2028, the bill of February took the WOZ value with waardepeildatum 1 January 2028, which is the WOZ value of 2029; how that moves with a start in 2029 isn't in the text of the amendment. For a home you bought during those years, the purchase price counts.
- For a home, _Bought or improved_ holds the purchase price with the costs of buying, and what you spent on improvements; _Sold for_ holds the sale price minus the costs of selling (art. 5.22 and 5.23). The home is sold in the year after which its value on 1 January is 0.
- A home that leaves box 3, for example because it becomes your own home, counts as sold at the end of the year before, at its value at that moment (art. 5.31): the WOZ value with that waardepeildatum, so the one of the year after if you filled it in and it isn't 0. A change in the share of a home you own doesn't count as a sale.
- A home let with rent protection is let all year. Other rent only counts if it's higher than the vastgoedbijtelling, also when the home was let all year without rent protection.
- The vastgoedbijtelling counts for the whole year, also in the year of sale: the app doesn't know the date of the sale. In the year of purchase the value on 1 January is 0, so it doesn't count then. In the running year, the part of the year passed counts.
- A home's costs, such as maintenance, are only deducted when its rent counts: article 5.38 only allows costs for the rent. According to the summary by Meijburg & Co, maintenance may also come off the vastgoedbijtelling; the app follows the text of the bill.
- A loss of at least the threshold carries forward in full.
- Losses carried forward are set off against the result left after the tax-free result.

Sources:

- Eerste Kamer, bill 36.748, adopted on 15 December 2026, with the article on its entry into force: https://www.eerstekamer.nl/wetsvoorstel/36748_wet_werkelijk_rendement_box
- Eerste Kamer, _Senaat kiest voor vermogenswinstbelasting_ (15 December 2026): https://www.eerstekamer.nl/nieuws/20261215/senaat_kiest_voor
- The amendment as the Senate adopted it (Kamerstukken I 37.053, A; article II, part C, the cost deduction for real estate, and article VII, the entry into force): https://www.eerstekamer.nl/behandeling/20261112/gewijzigd_voorstel_van_wet
- Tweede Kamer, amendment (Kamerstuk 37 053), with the explanatory memorandum (nr. 3) and the vote of 12 November 2026: https://www.tweedekamer.nl/kamerstukken/wetsvoorstellen/detail?cfg=wetsvoorsteldetails&qry=wetsvoorstel%3A37053
- Eerste Kamer, amendment 37.053, adopted on 15 December 2026, with the Van den Oetelaar motion (I): https://www.eerstekamer.nl/wetsvoorstel/37053_novelle_uitbreiding
- Belastingplan 2027, bill (Kamerstuk 37 022, nr. 2), article III: the Wet IB 2001 changed from 1 January 2029: https://zoek.officielebekendmakingen.nl/kst-37022-2.html
- Amended amendment by Klaver and Dassen (Kamerstuk 37 022, nr. 80), two rates in box 3: https://www.tweedekamer.nl/downloads/document?id=2026D57504
- Taxlive, _Tweede Kamer toch akkoord met pakket Belastingplan 2027 en novelle box 3_ (12 November 2026): https://www.taxlive.nl/nl/documenten/vn-vandaag/tweede-kamer-toch-akkoord-met-pakket-belastingplan-2027-en-novelle-box-3
- Meijburg & Co, _Pakket Belastingplan 2027 en Novelle aangenomen door de Tweede Kamer_ (13 November 2026): https://www.meijburg.nl/nieuws/pakket-belastingplan-2027-en-novelle-uitbreiding-vermogenswinstbelasting-box-3-aangenomen
- The bill as passed by the Tweede Kamer (Kamerstukken I 36.748, A), articles 5.15, 5.19, 5.20, 5.22, 5.23, 5.31, 5.38 and 10a.31: https://zoek.officielebekendmakingen.nl/kst-36748-A.html
- Meijburg & Co, summary of the bill (May 2025): https://www.meijburg.nl/sites/default/files/2025-05/Definitieve%20wetsvoorstel%20Wet%20werkelijk%20rendement%20box%203%20gepubliceerd%20mei%202025_2.pdf
- Kabinet, _Voorstellen op box 3, koopkracht werkenden en sociale zekerheid_ (29 September 2026): https://www.eerstekamer.nl/brief_in/20260930/voorstellen_op_box_3_koopkracht/f=/vn1fdr15xiz6.pdf
- SRA, _Wet werkelijk rendement box 3 (voorlopig) nog niet aangenomen_: https://www.sra.nl/nieuwsoverzicht/2026/wet-werkelijk-rendement-box-3-voorlopig-nog-niet-aangenomen
- SRA, overview of the bill (rate, €1,800, €500, deductible costs): https://www.sra.nl/dossiers/dossier-hoge-raad-box-3/box-3-vanaf-2027/box-3-een-overzichtsartikel-met-de-belangrijkste-verwijzingen-box-3-vanaf-2027
- Rijksoverheid, _Plannen werkelijk rendement box 3_: https://www.rijksoverheid.nl/onderwerpen/inkomstenbelasting/plannen-werkelijk-rendement-box-3
- Nextens, options for the amendment (22 June 2026): https://www.nextens.nl/fiscaal-nieuws/nieuws/cat2/wet-werkelijk-rendement-box-3-krijgt-novelle-op-prinsjesdag/
