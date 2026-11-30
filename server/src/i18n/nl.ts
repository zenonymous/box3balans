/** Dutch server messages, keyed by the English text in the code (grouped by where a message is first found). */
export const NL: Record<string, string> = {
  // app.ts
  "Missing CSRF header": "CSRF-header ontbreekt",
  "Not logged in": "Niet ingelogd",
  "Invalid input": "Ongeldige invoer",
  "That already exists": "Dat bestaat al",
  "It is still used by other records": "Het wordt nog door andere gegevens gebruikt",
  "Internal error": "Interne fout",
  "Database unavailable": "Database niet beschikbaar",
  "Not found": "Niet gevonden",
  // domain/attention.ts
  "{list} and {n} more": "{list} en nog {n}",
  "{n} h ago": "{n} uur geleden",
  "{n} days ago": "{n} dagen geleden",
  "{name}: the last sync failed": "{name}: de laatste sync is mislukt",
  "Unknown error": "Onbekende fout",
  Wallets: "Wallets",
  Connections: "Koppelingen",
  "{list} compared with what the chain reports. Usually missing history; fix it or adjust.":
    "{list} vergeleken met wat de blockchain meldt. Meestal ontbrekende geschiedenis; herstel het of corrigeer.",
  "{list} compared with what the exchange reports. Usually missing history; fix it or adjust.":
    "{list} vergeleken met wat de exchange meldt. Meestal ontbrekende geschiedenis; herstel het of corrigeer.",
  Review: "Bekijken",
  "{name}: history still importing": "{name}: geschiedenis wordt nog geïmporteerd",
  "Rate-limited sources load older history over several syncs.":
    "Bronnen met een limiet laden oudere geschiedenis over meerdere syncs.",
  "{name} hasn't synced for {ago}": "{name} is sinds {ago} niet gesynchroniseerd",
  "Syncs should run every {n} h.": "Syncs horen elke {n} uur te lopen.",
  Prices: "Koersen",
  "{list}: valued at €0 until a price is found or entered.":
    "{list}: gewaardeerd op € 0 tot er een koers gevonden of ingevuld is.",
  Assets: "Beleggingen",
  "{list}: not updated in the last refreshes.": "{list}: niet bijgewerkt bij de laatste verversingen.",
  "{list}. Charts value them at cost where history is missing.":
    "{list}. Grafieken waarderen ze tegen aankoopwaarde waar geschiedenis ontbreekt.",
  "Negative balance: {quantity} {symbol} in {account}": "Negatief saldo: {quantity} {symbol} in {account}",
  "Buys are paid from cash that was never deposited. Add the deposits, or stop booking cash for these trades.":
    "Aankopen worden betaald uit geld dat nooit is gestort. Voeg de stortingen toe, of boek geen geld meer bij deze transacties.",
  "More was sold, sent or spent than was bought or received. Some history is missing (an earlier buy or deposit).":
    "Er is meer verkocht, verstuurd of uitgegeven dan gekocht of ontvangen. Er ontbreekt geschiedenis (een eerdere aankoop of storting).",
  Transactions: "Transacties",
  "{list}: booked at €0 because no price was known for that day, which overstates gains when sold. Edit them to enter the value.":
    "{list}: geboekt op € 0 omdat er voor die dag geen koers bekend was, waardoor de winst bij verkoop te hoog uitvalt. Bewerk ze om de waarde in te vullen.",
  "{list}. Box 3 counts what you had on 1 January: take it from the year statement (jaaroverzicht) or, for a home, the WOZ assessment.":
    "{list}. Box 3 telt wat je op 1 januari had: haal het uit het jaaroverzicht of, voor een woning, de WOZ-beschikking.",
  Accounts: "Rekeningen",
  "{list}. If they went to a wallet of yours, track that wallet so the purchase cost moves along; otherwise they count as disposals.":
    "{list}. Als ze naar een eigen wallet gingen, volg die wallet dan zodat de aankoopwaarde meegaat; anders tellen ze als afgestoten.",
  "The last automatic backup failed": "De laatste automatische back-up is mislukt",
  Backups: "Back-ups",
  "No automatic backup since {ago}": "Geen automatische back-up sinds {ago}",
  "No backups": "Geen back-ups",
  "Automatic backups are off (BACKUP_INTERVAL_HOURS=0) and there are no manual ones.":
    "Automatische back-ups staan uit (BACKUP_INTERVAL_HOURS=0) en er zijn geen handmatige.",
  "Backups aren't encrypted": "Back-ups zijn niet versleuteld",
  "{name}: {n} balance difference": "{name}: {n} saldoverschil",
  "{name}: {n} balance differences": "{name}: {n} saldoverschillen",
  "Prices couldn't be updated for {n} asset": "Koers van {n} belegging kon niet worden bijgewerkt",
  "Prices couldn't be updated for {n} assets": "Koersen van {n} beleggingen konden niet worden bijgewerkt",
  "No price for {n} holding": "Geen koers voor {n} positie",
  "No price for {n} holdings": "Geen koers voor {n} posities",
  "Stale price for {n} holding": "Verouderde koers voor {n} positie",
  "Stale price for {n} holdings": "Verouderde koersen voor {n} posities",
  "Price history couldn't be loaded for {n} asset": "Koersgeschiedenis van {n} belegging kon niet worden geladen",
  "Price history couldn't be loaded for {n} assets": "Koersgeschiedenis van {n} beleggingen kon niet worden geladen",
  "{n} deposit or reward without a value": "{n} storting of beloning zonder waarde",
  "{n} deposits or rewards without a value": "{n} stortingen of beloningen zonder waarde",
  "{n} account without a value on 1 January {year}": "{n} rekening zonder waarde op 1 januari {year}",
  "{n} accounts without a value on 1 January {year}": "{n} rekeningen zonder waarde op 1 januari {year}",
  "{n} crypto withdrawal from exchanges not linked to a deposit":
    "{n} crypto-opname van exchanges niet gekoppeld aan een storting",
  "{n} crypto withdrawals from exchanges not linked to a deposit":
    "{n} crypto-opnames van exchanges niet gekoppeld aan een storting",
  // domain/benchmark.ts
  "MSCI World (iShares IWDA)": "MSCI World (iShares IWDA)",
  "FTSE All-World (Vanguard VWCE)": "FTSE All-World (Vanguard VWCE)",
  "S&P 500 (iShares CSPX)": "S&P 500 (iShares CSPX)",
  Gold: "Goud",
  Bitcoin: "Bitcoin",
  // domain/box3.ts
  "No price for {symbol} on or before {day}; it is counted as €0.":
    "Geen koers voor {symbol} op of vóór {day}; het telt als € 0.",
  "{symbol} is valued at its close of {priceDay}, the latest price before {day}.":
    "{symbol} is gewaardeerd tegen de slotkoers van {priceDay}, de laatste koers vóór {day}.",
  "{account} has a negative {symbol} balance on {day}; check its history.":
    "{account} heeft op {day} een negatief {symbol}-saldo; controleer de geschiedenis.",
  "{name}: no value on 1 January {year}. Enter it under Accounts → Values per year.":
    "{name}: geen waarde op 1 januari {year}. Vul die in onder Rekeningen → Waarden per jaar.",
  "No box 3 rates for {year}. Add them under “Rules & rates” to estimate the tax.":
    "Geen box 3-tarieven voor {year}. Voeg ze toe onder “Regels en tarieven” om de belasting te schatten.",
  "The {year} rates are provisional; the final bank and debt percentages follow after the year.":
    "De tarieven voor {year} zijn voorlopig; de definitieve percentages voor banktegoeden en schulden volgen na afloop van het jaar.",
  // domain/box3Actual.ts
  "{name}: no value on 1 January {day}, so its return for {year} is left out.":
    "{name}: geen waarde op 1 januari {day}, dus het rendement over {year} telt niet mee.",
  // import/bank.ts
  "No date and amount columns found. Is this a transaction export from your bank?":
    "Geen kolommen met datum en bedrag gevonden. Is dit een export van mutaties van je bank?",
  "Skipped a line that couldn't be read: {line}": "Een regel die niet te lezen was is overgeslagen: {line}",
  "No statements found in this CAMT.053 file": "Geen afschriften gevonden in dit CAMT.053-bestand",
  "Statement for {account} up to {day} doesn't add up to its closing balance.":
    "Het afschrift van {account} tot {day} komt niet uit op het eindsaldo.",
  "Statement for the account up to {day} doesn't add up to its closing balance.":
    "Het afschrift van de rekening tot {day} komt niet uit op het eindsaldo.",
  "No transactions found in this file": "Geen mutaties gevonden in dit bestand",
  "Skipped {n} line that was pending, reverted or declined.":
    "{n} regel overgeslagen die nog in behandeling was, is teruggedraaid of geweigerd.",
  "Skipped {n} lines that were pending, reverted or declined.":
    "{n} regels overgeslagen die nog in behandeling waren, zijn teruggedraaid of geweigerd.",
  "{account}: converted from {currency} at the ECB rate (of 31 December for the balance).":
    "{account}: omgerekend van {currency} tegen de ECB-koers (voor het saldo die van 31 december).",
  "{account}: the amounts are in {currency}; no exchange rates were found to convert them.":
    "{account}: de bedragen zijn in {currency}; er zijn geen wisselkoersen gevonden om ze om te rekenen.",
  "This file mentions a money market fund (such as Revolut's Flexible Cash Funds). In box 3 that's not a bank balance but other assets: keep it in an account of its own.":
    "Dit bestand noemt een geldmarktfonds (zoals Flexible Cash Funds van Revolut). Dat is in box 3 geen banktegoed maar een overige bezitting: houd het bij in een eigen rekening.",
  // import/plan.ts
  Quantity: "Aantal",
  Price: "Koers",
  Total: "Totaal",
  "Dividend amount": "Dividendbedrag",
  "Tax withheld": "Ingehouden belasting",
  "an earlier import": "een eerdere import",
  "an exchange sync": "een exchange-sync",
  "a wallet sync": "een wallet-sync",
  "entered by hand": "met de hand ingevoerd",
  "{field} “{value}” is not a number": "{field} “{value}” is geen getal",
  "No date column chosen": "Geen datumkolom gekozen",
  "Date “{value}” can't be read": "Datum “{value}” is niet te lezen",
  "No quantity to tell buy from sell": "Geen aantal om aankoop van verkoop te onderscheiden",
  "Type “{value}” is skipped": "Soort “{value}” wordt overgeslagen",
  "Unknown type “{value}”: choose what it means": "Onbekende soort “{value}”: kies wat het betekent",
  "No type": "Geen soort",
  "Currency “{value}” isn't a currency code": "Valuta “{value}” is geen valutacode",
  "“{value}” isn't a currency": "“{value}” is geen valuta",
  "“{value}” isn't gold, silver, platinum or palladium": "“{value}” is geen goud, zilver, platina of palladium",
  "No asset symbol": "Geen symbool",
  "Price in {currency}: only trades priced in a currency like EUR":
    "Koers in {currency}: alleen transacties met een koers in een valuta zoals EUR",
  "No asset symbol or ISIN": "Geen symbool of ISIN",
  "No quantity": "Geen aantal",
  "Needs a price or a total": "Heeft een koers of een totaal nodig",
  "Buying or selling a currency isn't supported; use deposit/withdrawal":
    "Valuta kopen of verkopen wordt niet ondersteund; gebruik storting/opname",
  "Dividend without an amount": "Dividend zonder bedrag",
  "A dividend needs the security it was paid on": "Een dividend heeft het effect nodig waarop het is uitgekeerd",
  "Split needs the ratio as quantity (e.g. 4 for 4-for-1)":
    "Een splitsing heeft de verhouding als aantal nodig (bijv. 4 voor 4-op-1)",
  "Already imported": "Al geïmporteerd",
  "Imported before and deleted since": "Eerder geïmporteerd en daarna verwijderd",
  "Looks like transaction #{id} ({source})": "Lijkt op transactie #{id} ({source})",
  "No exchange rate for {currency} on {day}": "Geen wisselkoers voor {currency} op {day}",
  "Line {line}: no market price for {symbol} on {day}; booked at €0.":
    "Regel {line}: geen marktkoers voor {symbol} op {day}; geboekt op € 0.",
  "Line {line} skipped: {error}": "Regel {line} overgeslagen: {error}",
  // lib/errors.ts
  "{what} not found": "{what} niet gevonden",
  // lib/validation.ts
  "Must be a non-negative number": "Moet een getal van 0 of meer zijn",
  "Must be a 3-letter currency code": "Moet een valutacode van 3 letters zijn",
  "Must be YYYY-MM-DD": "Moet JJJJ-MM-DD zijn",
  // routes/accounts.ts
  "Must be a number": "Moet een getal zijn",
  "Choose the country that withheld the tax": "Kies het land dat de belasting heeft ingehouden",
  "The tax withheld can't be more than the income": "De ingehouden belasting kan niet meer zijn dan de inkomsten",
  "The tax withheld can't be negative": "De ingehouden belasting kan niet negatief zijn",
  "Only interest received can have tax withheld abroad":
    "Alleen op ontvangen rente kan in het buitenland belasting zijn ingehouden",
  "This account has transactions; add a new account for values per year instead":
    "Deze rekening heeft transacties; voeg in plaats daarvan een nieuwe rekening toe voor waarden per jaar",
  "Choose which child the account belongs to": "Kies van welk kind de rekening is",
  "This account is kept with transactions, not values per year":
    "Deze rekening wordt bijgehouden met transacties, niet met waarden per jaar",
  "Each year can appear only once": "Elk jaar mag maar één keer voorkomen",
  "Account has transactions or items; archive it instead":
    "De rekening heeft transacties of stukken; archiveer hem in plaats daarvan",
  // routes/activity.ts
  Wallet: "Wallet",
  Fee: "Kosten",
  Account: "Rekening",
  Buy: "Aankoop",
  Sell: "Verkoop",
  Deposit: "Storting",
  Withdrawal: "Opname",
  "Transfer in": "Overboeking in",
  "Transfer out": "Overboeking uit",
  Dividend: "Dividend",
  Reward: "Beloning",
  Split: "Splitsing",
  "Values per year · {account}": "Waarden per jaar · {account}",
  "account #{id}": "rekening #{id}",
  you: "jij",
  partner: "partner",
  child: "kind",
  "asset #{id}": "belegging #{id}",
  item: "stuk",
  "Photo of {product}": "Foto van {product}",
  "Photo of an item": "Foto van een stuk",
  "CSV import": "CSV-import",
  "Connection {provider}": "Koppeling {provider}",
  "History entry": "Geschiedenisregel",
  "Only deleted transactions and metal items can be restored":
    "Alleen verwijderde transacties en edelmetaalstukken kunnen worden teruggezet",
  "It's already there": "Het staat er al",
  "Its account no longer exists": "De rekening bestaat niet meer",
  "Its asset no longer exists": "De belegging bestaat niet meer",
  // routes/assets.ts
  Asset: "Belegging",
  "Running costs must be between 0 and 5%": "Lopende kosten moeten tussen 0 en 5% liggen",
  "Search failed: {error}": "Zoeken mislukt: {error}",
  "A Yahoo ticker is required": "Een Yahoo-ticker is verplicht",
  "Could not price {ref} on Yahoo: {error}": "Kon geen koers voor {ref} vinden op Yahoo: {error}",
  "A CoinGecko id is required": "Een CoinGecko-id is verplicht",
  "This asset already exists": "Deze belegging bestaat al",
  "{ref} is already used by “{name}”": "{ref} wordt al gebruikt door “{name}”",
  "Only manually priced assets accept a price": "Alleen beleggingen met een handmatige koers accepteren een koers",
  "Built-in metal assets cannot be deleted": "Ingebouwde edelmetalen kunnen niet worden verwijderd",
  "Asset has transactions; hide it instead": "De belegging heeft transacties; verberg hem in plaats daarvan",
  "This cash balance is used to settle trades; hide it instead":
    "Dit saldo wordt gebruikt om transacties te verrekenen; verberg het in plaats daarvan",
  // routes/auth.ts
  "Fill in a username": "Vul een gebruikersnaam in",
  "A username can have at most 64 characters": "Een gebruikersnaam heeft hoogstens 64 tekens",
  "Password must be at least 12 characters": "Het wachtwoord moet minstens 12 tekens hebben",
  "Already set up": "Al ingesteld",
  "Invalid username or password": "Onjuiste gebruikersnaam of wachtwoord",
  "Current password is incorrect": "Het huidige wachtwoord klopt niet",
  "That password isn't right": "Dat wachtwoord klopt niet",
  "More {asset} was sold or sent away than was held, so a purchase is probably missing. Only what was held is counted.":
    "Van {asset} is meer verkocht of weggestuurd dan er was, dus er ontbreekt waarschijnlijk een aankoop. Alleen wat er was, telt mee.",
  "{name} is kept as values per year, so its sales aren't known: it counts with its yearly change in value.":
    "{name} staat erin met waarden per jaar, dus de verkopen zijn niet bekend: de rekening telt met haar waardeverandering per jaar.",
  "No value on 1 January {year} for {asset}: it counts with its yearly change in value instead.":
    "Geen waarde op 1 januari {year} voor {asset}: die telt in plaats daarvan met de waardeverandering per jaar.",
  "No value for {asset} on {day}, when it came in: it counts with its yearly change in value instead.":
    "Geen waarde voor {asset} op {day}, toen die binnenkwam: die telt in plaats daarvan met de waardeverandering per jaar.",
  "This backup comes from a newer version of the app; update the app first.":
    "Deze back-up komt uit een nieuwere versie van de app; werk de app eerst bij.",
  // routes/backups.ts
  "Invalid backup name": "Ongeldige naam voor een back-up",
  "Backup not found": "Back-up niet gevonden",
  "Type RESTORE to confirm": "Typ RESTORE om te bevestigen",
  "Wait for running syncs to finish": "Wacht tot lopende syncs klaar zijn",
  "Restore failed, nothing was changed: {error}": "Terugzetten mislukt, er is niets gewijzigd: {error}",
  // backup/backup.ts
  "This backup holds no user: it was made before Box3balans was set up, so there's nothing in it to restore.":
    "Deze back-up bevat geen gebruiker: hij is gemaakt voordat Box3balans was ingesteld, dus er valt niets uit terug te zetten.",
  // routes/box3.ts
  "The peildatum of that year hasn't happened yet": "De peildatum van dat jaar is nog niet geweest",
  // routes/household.ts
  Person: "Persoon",
  "Use YYYY-MM-DD": "Gebruik JJJJ-MM-DD",
  "You're already in the household": "Je staat al in het huishouden",
  "There's already a partner": "Er is al een partner",
  // routes/imports.ts
  "The uploaded file has expired; choose it again": "Het geüploade bestand is verlopen; kies het opnieuw",
  "That isn't a CSV text file": "Dat is geen CSV-tekstbestand",
  Import: "Import",
  // routes/integrations.ts
  "Could not reach {provider}: {error}": "Kon {provider} niet bereiken: {error}",
  "This account already has a connection": "Deze rekening heeft al een koppeling",
  Connection: "Koppeling",
  // routes/metals.ts
  "Weight must be > 0": "Het gewicht moet > 0 zijn",
  "Purity must be between 0 and 1 (e.g. 0.9999)": "De zuiverheid moet tussen 0 en 1 liggen (bijv. 0,9999)",
  "Unknown storage location": "Onbekende opslaglocatie",
  Item: "Stuk",
  "Sale date and sale price must be given together": "Verkoopdatum en verkoopprijs moeten samen worden ingevuld",
  "Photo is too large (max 4 MB)": "De foto is te groot (max. 4 MB)",
  "That isn't a JPEG, PNG or WebP image": "Dat is geen JPEG-, PNG- of WebP-afbeelding",
  "At most {n} photos per item": "Maximaal {n} foto's per stuk",
  Photo: "Foto",
  // routes/transactions.ts
  Transaction: "Transactie",
  "Split ratio must be > 0": "De splitsingsverhouding moet > 0 zijn",
  "Quantity must be > 0": "Het aantal moet > 0 zijn",
  "Dividend amount must be > 0": "Het dividendbedrag moet > 0 zijn",
  "Date is in the future": "De datum ligt in de toekomst",
  "No FX rate for {currency}; enter it manually ({error})":
    "Geen wisselkoers voor {currency}; vul hem zelf in ({error})",
  "Unknown asset": "Onbekende belegging",
  "Use /api/transactions/transfer to record transfers":
    "Gebruik /api/transactions/transfer om overboekingen vast te leggen",
  "Choose two different accounts": "Kies twee verschillende rekeningen",
  "This transaction is not part of a transfer": "Deze transactie hoort niet bij een overboeking",
  // routes/wallets.ts
  "Unknown account": "Onbekende rekening",
  "A sync is already running": "Er loopt al een sync",
  "Wait for the running sync to finish": "Wacht tot de lopende sync klaar is",
  "Unsupported chain {chain}": "Blockchain {chain} wordt niet ondersteund",
  "Invalid address": "Ongeldig adres",
  "Script types only apply to Bitcoin-like chains": "Adressoorten gelden alleen voor blockchains zoals Bitcoin",
  "This address is already tracked in that account": "Dit adres wordt al gevolgd in die rekening",
  Address: "Adres",
  // sync/assets.ts
  "No price feed found for {symbol}; created it as a manually priced asset.":
    "Geen koersbron gevonden voor {symbol}; aangemaakt als belegging met een handmatige koers.",
  // sync/importer.ts
  "Skipped {kind} {id}: {error}": "{kind} {id} overgeslagen: {error}",
  "No EUR price for {symbol} on {day}; reward {id} booked at €0.":
    "Geen EUR-koers voor {symbol} op {day}; beloning {id} geboekt op € 0.",
  "No EUR price to value trade {id} ({pair}); booked at €0.":
    "Geen EUR-koers om transactie {id} ({pair}) te waarderen; geboekt op € 0.",
  // sync/providers/bitvavo.ts
  "API secret": "API-geheim",
  "Log in to bitvavo.com → Settings → API → Create new API key.":
    "Log in op bitvavo.com → Instellingen → API → Nieuwe API-sleutel aanmaken.",
  "Give it only the “View” permission. Do not enable trading or withdrawals.":
    "Geef alleen de rechten “Bekijken”. Zet handelen en opnemen niet aan.",
  "Optionally restrict it to your server's public IP address.":
    "Beperk hem eventueel tot het openbare IP-adres van je server.",
  "Copy the key and the secret (the secret is shown only once).":
    "Kopieer de sleutel en het geheim (het geheim wordt maar één keer getoond).",
  "Couldn't read the fixed-staking balance ({error}); staked assets may show as a difference.":
    "Kon het saldo van vaste staking niet lezen ({error}); gestakete tegoeden kunnen als verschil verschijnen.",
  // sync/providers/coinbase.ts
  "Coinbase: the private key could not be read. Paste the full PEM including the BEGIN/END lines.":
    "Coinbase: de privésleutel kon niet worden gelezen. Plak de volledige PEM inclusief de BEGIN- en END-regels.",
  "API key name": "Naam van de API-sleutel",
  "Open the Coinbase Developer Platform (portal.cdp.coinbase.com) → API Keys → Create API key, signed in with your Coinbase account.":
    "Open het Coinbase Developer Platform (portal.cdp.coinbase.com) → API Keys → Create API key, ingelogd met je Coinbase-account.",
  "Under advanced settings choose the ECDSA signature algorithm (Ed25519 keys are not accepted by the Coinbase App API).":
    "Kies bij de geavanceerde instellingen het ondertekeningsalgoritme ECDSA (Ed25519-sleutels worden niet geaccepteerd door de Coinbase App API).",
  "Grant only “View” permissions on your Coinbase App portfolio. No trade or transfer permissions.":
    "Geef alleen “View”-rechten op je Coinbase App-portfolio. Geen rechten om te handelen of over te maken.",
  "Paste the key name (organizations/…/apiKeys/…) and the full private key including the BEGIN/END lines.":
    "Plak de naam van de sleutel (organizations/…/apiKeys/…) en de volledige privésleutel inclusief de BEGIN- en END-regels.",
  "Coinbase shows no transactions and no balances for this API key. A Coinbase key belongs to one portfolio: check that you made it for the portfolio that holds your crypto.":
    "Coinbase toont voor deze API-sleutel geen transacties en geen saldi. Een Coinbase-sleutel hoort bij één portfolio: controleer of je hem hebt gemaakt voor het portfolio met je crypto.",
  "Your Coinbase native currency is not EUR; set it to EUR in Coinbase settings so trades can be valued exactly.":
    "Je standaardvaluta bij Coinbase is niet EUR; zet die op EUR in de instellingen van Coinbase, zodat transacties exact gewaardeerd kunnen worden.",
  // sync/providers/bitpanda.ts
  "Bitpanda refused the key. Check that it hasn't expired and has the scopes Balances, Transaction and Trade (Read).":
    "Bitpanda weigert de sleutel. Controleer of hij niet verlopen is en de rechten Balances, Transaction en Trade (Read) heeft.",
  "Bitpanda → Account settings → API Keys → New API key (or app.bitpanda.com/my-account/apikey).":
    "Bitpanda → Account settings → API Keys → New API key (of app.bitpanda.com/my-account/apikey).",
  "Tick only the read scopes: Balances, Transaction and Trade (Read). Not Trade (Write) or Earn (Write): with those a key can trade.":
    "Vink alleen de leesrechten aan: Balances, Transaction en Trade (Read). Niet Trade (Write) of Earn (Write): daarmee kan een sleutel handelen.",
  "Set an expiry date (at most a year) and paste the key here; Bitpanda shows it only once.":
    "Kies een vervaldatum (hooguit een jaar) en plak de sleutel hier; Bitpanda toont hem maar één keer.",
  "Built on Bitpanda's documentation and not yet tested with a real key: check the balances after the first sync.":
    "Gebouwd op de documentatie van Bitpanda en nog niet getest met een echte sleutel: controleer de saldi na de eerste synchronisatie.",
  "{n} Bitpanda operation couldn't be read for sure (no date, or more than one asset on a side) and was left out.":
    "{n} transactie van Bitpanda kon niet met zekerheid gelezen worden (geen datum, of meer dan één belegging aan één kant) en is overgeslagen.",
  "{n} Bitpanda operations couldn't be read for sure (no date, or more than one asset on a side) and were left out.":
    "{n} transacties van Bitpanda konden niet met zekerheid gelezen worden (geen datum, of meer dan één belegging aan één kant) en zijn overgeslagen.",
  "{n} earlier metal purchase or sale was booked as money only, before Box3balans read metals at Bitpanda. To read it as metal, remove the connection under Connections together with its transactions, and connect again.":
    "{n} eerdere aankoop of verkoop van metaal is alleen als geld geboekt, voordat Box3balans metalen bij Bitpanda inlas. Om hem als metaal in te lezen: verwijder de koppeling bij Koppelingen samen met haar transacties, en koppel opnieuw.",
  "{n} earlier metal purchases or sales were booked as money only, before Box3balans read metals at Bitpanda. To read them as metal, remove the connection under Connections together with its transactions, and connect again.":
    "{n} eerdere aankopen of verkopen van metaal zijn alleen als geld geboekt, voordat Box3balans metalen bij Bitpanda inlas. Om ze als metaal in te lezen: verwijder de koppeling bij Koppelingen samen met haar transacties, en koppel opnieuw.",
  "Commodities at Bitpanda aren't read ({symbols}); add them by hand.":
    "Grondstoffen bij Bitpanda worden niet ingelezen ({symbols}); voeg ze met de hand toe.",
  "Bitpanda shows no operations and no balances for this key. Check that it has the scopes Balances and Transaction.":
    "Bitpanda toont voor deze sleutel geen transacties en geen saldi. Controleer of hij de rechten Balances en Transaction heeft.",
  // sync/providers/ibkr.ts
  "IBKR: the statement was not ready after a minute; try again later.":
    "IBKR: het overzicht was na een minuut nog niet klaar; probeer het later opnieuw.",
  "Flex Web Service token": "Flex Web Service-token",
  "Flex Query ID": "Flex Query ID",
  "LYNX accounts are Interactive Brokers accounts: the same steps should work in LYNX's portal, where the token may be under Account Settings → Reporting. Not tested with LYNX yet.":
    "Een LYNX-rekening is een rekening bij Interactive Brokers: dezelfde stappen zouden in het portaal van LYNX moeten werken, waar het token mogelijk onder Account Settings → Reporting staat. Nog niet getest met LYNX.",
  "Client Portal → Performance & Reports → Flex Queries → create an Activity Flex Query.":
    "Client Portal → Performance & Reports → Flex Queries → maak een Activity Flex Query aan.",
  "Sections: Trades (Execution level), Cash Transactions (Detail), Open Positions (Summary) and Cash Report. Select all fields in each.":
    "Secties: Trades (Execution level), Cash Transactions (Detail), Open Positions (Summary) en Cash Report. Selecteer in elk alle velden.",
  "Format XML, period “Last 365 Calendar Days”. Save and note the Query ID.":
    "Formaat XML, periode “Last 365 Calendar Days”. Sla op en noteer de Query ID.",
  "Flex Queries page → Flex Web Service Configuration → enable it and generate a token.":
    "Pagina Flex Queries → Flex Web Service Configuration → zet het aan en maak een token aan.",
  "The Flex service only covers up to 365 days per query; import older history via CSV.":
    "De Flex-service beslaat maximaal 365 dagen per query; importeer oudere geschiedenis via CSV.",
  "Skipped {n} {category} trade: only stocks and ETFs are tracked.":
    "{n} {category}-transactie overgeslagen: alleen aandelen en ETF's worden bijgehouden.",
  "Skipped {n} {category} trades: only stocks and ETFs are tracked.":
    "{n} {category}-transacties overgeslagen: alleen aandelen en ETF's worden bijgehouden.",
  // sync/providers/kraken.ts
  "API key": "API-sleutel",
  "Private key": "Privésleutel",
  "Log in to kraken.com → Settings → API → Create API key.": "Log in op kraken.com → Settings → API → Create API key.",
  "Enable only: “Query Funds” and “Query Ledger Entries”. Leave every trading, deposit and withdrawal permission off.":
    "Zet alleen “Query Funds” en “Query Ledger Entries” aan. Laat alle rechten voor handelen, storten en opnemen uit.",
  "Copy the API key and the private key.": "Kopieer de API-sleutel en de privésleutel.",
  // sync/providers/bitstamp.ts
  "Log in to bitstamp.net → Settings → API access → New API key.":
    "Log in op bitstamp.net → Settings → API access → New API key.",
  "Tick only “Account balance” and “User transactions”. Leave every trading, deposit and withdrawal permission off.":
    "Vink alleen “Account balance” en “User transactions” aan. Laat alle rechten voor handelen, storten en opnemen uit.",
  "Copy the key and the secret, then activate the key with the link in the e-mail Bitstamp sends.":
    "Kopieer de sleutel en het geheim, en activeer de sleutel met de link in de e-mail die Bitstamp stuurt.",
  "{n} Bitstamp transaction of a kind Box3balans doesn't follow (such as derivatives, settlements or a conversion of more than two currencies) was left out. If a balance differs from Bitstamp's, it's the likely cause.":
    "{n} Bitstamp-transactie van een soort die Box3balans niet volgt (zoals derivaten, afrekeningen of een omzetting van meer dan twee valuta's) is overgeslagen. Wijkt een saldo af van dat bij Bitstamp, dan ligt het waarschijnlijk daaraan.",
  "{n} Bitstamp transactions of kinds Box3balans doesn't follow (such as derivatives, settlements or a conversion of more than two currencies) were left out. If a balance differs from Bitstamp's, they're the likely cause.":
    "{n} Bitstamp-transacties van soorten die Box3balans niet volgt (zoals derivaten, afrekeningen of een omzetting van meer dan twee valuta's) zijn overgeslagen. Wijkt een saldo af van dat bij Bitstamp, dan ligt het waarschijnlijk daaraan.",
  // sync/providers/bybit.ts
  "Log in to bybit.eu → your profile → API → Create New Key → System-generated API Keys.":
    "Log in op bybit.eu → je profiel → API → Create New Key → System-generated API Keys.",
  "Choose “Read-Only”. Leave trading, withdrawals and every other permission off.":
    "Kies “Read-Only”. Laat handelen, opnemen en alle andere rechten uit.",
  "A key without IP addresses expires after 90 days. Tie it to your server's public IP address to keep it, or extend it at bybit.eu before then; Box3balans warns two weeks ahead.":
    "Een sleutel zonder IP-adressen verloopt na 90 dagen. Koppel hem aan het openbare IP-adres van je server om hem te houden, of verleng hem op tijd op bybit.eu; Box3balans waarschuwt twee weken van tevoren.",
  "Copy the key and the secret: Bybit shows the secret only once.":
    "Kopieer de sleutel en het geheim: Bybit laat het geheim maar één keer zien.",
  "Bybit doesn't know this API key. Check that you made it at bybit.eu (not bybit.com) and copied all of it.":
    "Bybit kent deze API-sleutel niet. Controleer dat je hem op bybit.eu hebt gemaakt (niet bybit.com) en helemaal hebt gekopieerd.",
  "Bybit says the signature is wrong. Check that the API secret is copied in full.":
    "Bybit zegt dat de ondertekening niet klopt. Controleer dat het API-geheim helemaal is gekopieerd.",
  "This Bybit key may not read this. Give it the read-only permissions the steps list.":
    "Deze Bybit-sleutel mag dit niet lezen. Geef hem de leesrechten uit de stappen.",
  "This Bybit key is tied to other IP addresses than the one Box3balans connects from.":
    "Deze Bybit-sleutel is gekoppeld aan andere IP-adressen dan het adres waarvandaan Box3balans verbindt.",
  "This Bybit API key has expired. Extend it, or make a new one, under API management at bybit.eu.":
    "Deze Bybit API-sleutel is verlopen. Verleng hem, of maak een nieuwe, onder API management op bybit.eu.",
  "Bybit refused the connection (HTTP 403): too many requests, or a country it doesn't serve.":
    "Bybit weigerde de verbinding (HTTP 403): te veel verzoeken, of een land dat Bybit niet bedient.",
  "This Bybit key can do more than read. Make a new key with “Read-Only”: Box3balans only reads, and a key that can do more is worth more to anyone who gets hold of it.":
    "Deze Bybit-sleutel kan meer dan lezen. Maak een nieuwe sleutel met “Read-Only”: Box3balans leest alleen, en een sleutel die meer kan, is meer waard voor wie hem in handen krijgt.",
  "This Bybit API key expires on {date}. Extend it under API management at bybit.eu, or tie it to your server's IP address so it doesn't expire.":
    "Deze Bybit API-sleutel verloopt op {date}. Verleng hem onder API management op bybit.eu, of koppel hem aan het IP-adres van je server, dan verloopt hij niet.",
  "This Bybit API key expired on {date}. Extend it, or make a new one, under API management at bybit.eu.":
    "Deze Bybit API-sleutel is verlopen op {date}. Verleng hem, of maak een nieuwe, onder API management op bybit.eu.",
  "Bybit gives spot trades for the last two years only. Trades between {from} and {to} couldn't be read; import them from Bybit's Data Export (CSV).":
    "Bybit geeft spothandel alleen over de laatste twee jaar. Handel tussen {from} en {to} kon niet worden gelezen; importeer die uit de Data Export van Bybit (CSV).",
  "{n} Bybit spot trade on a market Box3balans doesn't know was left out. If a balance differs from Bybit's, it's the likely cause.":
    "{n} spottransactie bij Bybit op een markt die Box3balans niet kent, is overgeslagen. Wijkt een saldo af van dat bij Bybit, dan ligt het waarschijnlijk daaraan.",
  "{n} Bybit spot trades on markets Box3balans doesn't know were left out. If a balance differs from Bybit's, they're the likely cause.":
    "{n} spottransacties bij Bybit op markten die Box3balans niet kent, zijn overgeslagen. Wijkt een saldo af van dat bij Bybit, dan ligt het waarschijnlijk daaraan.",
  "{coins} at Bybit is borrowed (spot margin) and isn't counted as yours. Enter the loan as a debt if it was still open on 1 January.":
    "{coins} bij Bybit is geleend (spot margin) en telt niet als van jou. Voer de lening in als schuld als hij op 1 januari nog openstond.",
  // wallets/ankr.ts
  "{chain} needs a free Ankr API key: set ANKR_API_KEY (see the README) and restart.":
    "{chain} heeft een gratis Ankr API-sleutel nodig: zet ANKR_API_KEY (zie de README) en herstart.",
  "Ankr refused the API key ({error}). Check ANKR_API_KEY.":
    "Ankr weigerde de API-sleutel ({error}). Controleer ANKR_API_KEY.",
  // wallets/bitcoin.ts
  "Not a valid extended public key (checksum failed)": "Geen geldige extended public key (controlegetal klopt niet)",
  "Not a valid extended public key": "Geen geldige extended public key",
  "Unsupported extended key type for {chain} (multisig and private keys are not accepted)":
    "Niet-ondersteunde soort extended key voor {chain} (multisig en privésleutels worden niet geaccepteerd)",
  "That is a private key. Only paste the public key (xpub/ypub/zpub).":
    "Dat is een privésleutel. Plak alleen de publieke sleutel (xpub/ypub/zpub).",
  "bc1… / 1… / 3… address, or an xpub/ypub/zpub": "bc1…- / 1…- / 3…-adres, of een xpub/ypub/zpub",
  "ltc1… / L… / M… address, or an xpub/ypub/zpub/Ltub/Mtub": "ltc1…- / L…- / M…-adres, of een xpub/ypub/zpub/Ltub/Mtub",
  // wallets/cardano.ts
  "stake1… stake address, or any addr1… address of the wallet": "stake1…-stakeadres, of een addr1…-adres van de wallet",
  "Not a valid Cardano stake address": "Geen geldig Cardano-stakeadres",
  "Testnet addresses aren't tracked": "Testnetadressen worden niet gevolgd",
  "Use a stake1… address or a Shelley addr1… address (old Byron addresses aren't supported)":
    "Gebruik een stake1…-adres of een Shelley-addr1…-adres (oude Byron-adressen worden niet ondersteund)",
  "Not a valid Cardano address": "Geen geldig Cardano-adres",
  // wallets/dogecoin.ts
  "Not a valid {chain} address": "Geen geldig {chain}-adres",
  "{n} used address found from the extended key": "{n} gebruikt adres gevonden via de extended key",
  "{n} used addresses found from the extended key": "{n} gebruikte adressen gevonden via de extended key",
  "D… address, or a dgub/xpub extended public key": "D…-adres, of een dgub/xpub extended public key",
  "BlockCypher's free limit (100 requests an hour) was reached; the rest of the history follows in the next sync.":
    "De gratis limiet van BlockCypher (100 verzoeken per uur) is bereikt; de rest van de geschiedenis volgt bij de volgende sync.",
  // wallets/evm.ts
  "0x… address (same address works on every EVM chain)": "0x…-adres (hetzelfde adres werkt op elke EVM-blockchain)",
  "Not a valid EVM address (0x followed by 40 hex characters)":
    "Geen geldig EVM-adres (0x gevolgd door 40 hexadecimale tekens)",
  // wallets/service.ts
  "{n} token not identified yet (CoinGecko rate limit); it is added on the next sync.":
    "{n} token nog niet herkend (limiet van CoinGecko); die wordt bij de volgende sync toegevoegd.",
  "{n} tokens not identified yet (CoinGecko rate limit); they are added on the next sync.":
    "{n} tokens nog niet herkend (limiet van CoinGecko); die worden bij de volgende sync toegevoegd.",
  // wallets/solana.ts
  "Solana wallet address (base58)": "Solana-walletadres (base58)",
  "Not a valid Solana address": "Geen geldig Solana-adres",
  // wallets/tron.ts
  "TronGrid returned an unexpected next-page link": "TronGrid gaf een onverwachte link naar de volgende pagina",
  "T… address": "T…-adres",
  "Not a valid Tron address (starts with T)": "Geen geldig Tron-adres (begint met T)",
  // wallets/xrp.ts
  "r… classic address": "r…-adres (classic)",
  "Not a valid XRP address (starts with r)": "Geen geldig XRP-adres (begint met r)",
  // lib/errors.ts (demo)
  "Not available in the demo": "Niet beschikbaar in de demo",
  // built-in assets
  Silver: "Zilver",
  Platinum: "Platina",
  Palladium: "Palladium",
  Euro: "Euro",
  "{name} (vaulted)": "{name} (in kluis)",
  "{name} (physical)": "{name} (fysiek)",
  // import/formats
  "Rabobank Beleggen transactions": "Rabobank Beleggen mutaties",
  "Other lines (corporate actions, product changes)": "Overige regels (corporate actions, productwijzigingen)",
  "Trade Republic transactions": "Trade Republic transacties",
  "Trading 212 history": "Trading 212 geschiedenis",
  "Lightyear transactions": "Lightyear transacties",
  "Scalable Capital transactions": "Scalable Capital transacties",
  "Orders that weren't executed": "Orders die niet zijn uitgevoerd",
  "Tax withheld on a sale was left out (line {line}).":
    "Ingehouden belasting op een verkoop is weggelaten (regel {line}).",
  "Dividend tax in another currency was left out (line {line}).":
    "Dividendbelasting in een andere valuta is weggelaten (regel {line}).",
  "Cash movements (deposits, withdrawals, currency exchange)": "Geldbewegingen (stortingen, opnames, valutawissel)",
  "BUX history": "BUX geschiedenis",
  "Costs without a trade (subscription, service fees)": "Kosten zonder transactie (abonnement, servicekosten)",
  "Saxo transaction overview": "Saxo transactieoverzicht",
  "Cash movements and account costs": "Geldbewegingen en rekeningkosten",
  "Revolut stocks statement": "Revolut aandelenoverzicht",
  "Bitvavo transaction history": "Bitvavo transactiegeschiedenis",
  "Cancelled or pending": "Geannuleerd of in behandeling",
  "Lines without an amount": "Regels zonder bedrag",
  "Trading fee": "Transactiekosten",
  "Network fee": "Netwerkkosten",
  "Staking moves and other lines": "Staking-verplaatsingen en overige regels",
  "Coinbase transaction report": "Coinbase transactierapport",
  "Conversions without details": "Omzettingen zonder details",
  "Conversions to the same coin (e.g. ETH to ETH2)": "Omzettingen naar dezelfde munt (bijv. ETH naar ETH2)",
  "Euro deposits and withdrawals": "Stortingen en opnames in euro's",
  "Moves within Coinbase (staking, Coinbase Pro)": "Verplaatsingen binnen Coinbase (staking, Coinbase Pro)",
  "Crypto.com App transactions": "Crypto.com App transacties",
  "Moves within Crypto.com (Earn, staking, lockups)": "Verplaatsingen binnen Crypto.com (Earn, staking, lockups)",
  "Balance conversions without their other half": "Saldo-omzettingen zonder hun andere helft",
  "Other kinds: {kind}": "Andere soorten: {kind}",
  // lib/net.ts (where Box3balans may go)
  "Prices of gold, silver, platinum and palladium": "Koersen van goud, zilver, platina en palladium",
  "Only which metal": "Alleen welk metaal",
  "At every price refresh": "Bij elke koersverversing",
  "Exchange rates of the ECB": "Wisselkoersen van de ECB",
  "Only the currency and the day": "Alleen de valuta en de dag",
  "Daily, and for the dates of transactions in another currency":
    "Dagelijks, en voor de data van transacties in een andere valuta",
  "Prices of stocks and ETFs": "Koersen van aandelen en ETF's",
  "The symbols and ISINs of the stocks and ETFs you hold, and what you search for":
    "De symbolen en ISIN's van de aandelen en ETF's die je hebt, en wat je zoekt",
  "At every price refresh, for price history, and when you add an asset":
    "Bij elke koersverversing, voor koersgeschiedenis, en als je een belegging toevoegt",
  "Crypto prices": "Cryptokoersen",
  "The symbols (or contract addresses) of the coins you hold, and what you search for":
    "De symbolen (of contractadressen) van de munten die je hebt, en wat je zoekt",
  "Balances and transactions of your wallets": "Saldi en transacties van je wallets",
  "The addresses or public keys (xpub) you add; never a private key":
    "De adressen of publieke sleutels (xpub) die je toevoegt; nooit een privésleutel",
  "Only for wallets you add, at every sync": "Alleen voor wallets die je toevoegt, bij elke synchronisatie",
  "Connections with exchanges and brokers": "Koppelingen met beurzen en brokers",
  "Requests signed with your read-only key; they answer with your balances and transactions":
    "Verzoeken ondertekend met je sleutel met alleen leesrechten; het antwoord bevat je saldi en transacties",
  "Only for connections you set up, at every sync": "Alleen voor koppelingen die je instelt, bij elke synchronisatie",
  "Check for new versions": "Controleren op nieuwe versies",
  "Nothing about you: only which project": "Niets over jou: alleen welk project",
  "Only when you turn it on (Settings → About)": "Alleen als je het aanzet (Instellingen → Over)",
  // routes/auth.ts (setup code)
  "That setup code isn't right. Box3balans prints it in its log when it starts (docker compose logs app).":
    "Die setupcode klopt niet. Box3balans zet hem bij het starten in zijn log (docker compose logs app).",
  // import/formats/goldrepublic.ts
  "Goldrepublic account statement": "Goldrepublic, rekeningoverzicht",
  "cash differs by €{amount}": "het geld wijkt €{amount} af",
  "{metal} differs by {grams} g": "{metal} wijkt {grams} g af",
  "{n} order couldn't be read (no product, quantity or amount): add it by hand.":
    "{n} order kon niet worden gelezen (geen product, hoeveelheid of bedrag): voeg die met de hand toe.",
  "{n} orders couldn't be read (no product, quantity or amount): add them by hand.":
    "{n} orders konden niet worden gelezen (geen product, hoeveelheid of bedrag): voeg die met de hand toe.",
  "After reading, the statement doesn't add up ({gaps}): check the balances after importing.":
    "Na het lezen klopt het overzicht niet ({gaps}): controleer de saldi na het importeren.",
  // import/statement.ts (opening balance)
  "The opening balance on {date} matches what this account already holds in Box3balans.":
    "Het beginsaldo op {date} klopt met wat deze rekening al in Box3balans heeft.",
  "{asset}: {reported} on the statement, {computed} in Box3balans":
    "{asset}: {reported} op het overzicht, {computed} in Box3balans",
  "The statement starts on {date} with other amounts than this account holds in Box3balans: {differences}. Import the statements of the years before first, or check the account.":
    "Het overzicht begint op {date} met andere bedragen dan deze rekening in Box3balans heeft: {differences}. Importeer eerst de overzichten van de jaren ervoor, of controleer de rekening.",
  "What will be imported doesn't end at the statement's closing balance ({gaps}): see what was left out.":
    "Wat geïmporteerd wordt, eindigt niet op het eindsaldo van het overzicht ({gaps}): kijk wat er is weggelaten.",
  "{n} line, like: {line}": "{n} regel, zoals: {line}",
  "{n} lines, like: {line}": "{n} regels, zoals: {line}",
  "none in {year}": "geen in {year}",
  "Box3balans can't read this PDF as transactions: only Goldrepublic's account statement so far. For a year statement (jaaroverzicht), use Values per year on the account.":
    "Box3balans kan deze pdf niet als transacties lezen: voorlopig alleen het rekeningoverzicht van Goldrepublic. Een jaaroverzicht lees je in bij Waarden per jaar van de rekening.",
  "Revolut crypto statement": "Revolut crypto-overzicht",
  "Bitstamp transactions": "Bitstamp transacties",
  "Binance transaction history": "Binance transactiegeschiedenis",
  "Futures and margin (no ownership of the coins)": "Futures en margin (geen bezit van de munten)",
  "Small balances converted to BNB": "Kleine saldi omgezet in BNB",
  "Moves within Binance (Earn, staking, savings)": "Verplaatsingen binnen Binance (Earn, staking, sparen)",
  // import/formats/bitpanda.ts
  "Bitpanda transaction history": "Bitpanda transactiegeschiedenis",
  "Commodities (add them by hand)": "Grondstoffen (voeg die met de hand toe)",
  "Moves within Bitpanda (staking)": "Verplaatsingen binnen Bitpanda (staking)",
  "Deposit or withdrawal fee": "Kosten van storting of opname",
  "Other products: {kind}": "Andere producten: {kind}",
  "{n} purchase or sale of a commodity or other product was left out, and its euros with it: add it by hand and correct the euro balance.":
    "{n} aankoop of verkoop van een grondstof of ander product is weggelaten, en de euro's ervan ook: voeg die met de hand toe en corrigeer het eurosaldo.",
  "{n} purchases or sales of commodities or other products were left out, and their euros with them: add them by hand and correct the euro balance.":
    "{n} aankopen of verkopen van grondstoffen of andere producten zijn weggelaten, en de euro's ervan ook: voeg die met de hand toe en corrigeer het eurosaldo.",
  // import/formats/bybit.ts
  "Bybit Unified Trading Account (asset changes)": "Bybit Unified Trading Account (saldowijzigingen)",
  "Bybit Funding account (asset changes)": "Bybit Funding-rekening (saldowijzigingen)",
  "Moves within Bybit (between its accounts, Earn)": "Verplaatsingen binnen Bybit (tussen de rekeningen, Earn)",
  "{n} line of futures was left out: its profit, loss and fees change the balance of the coin it settles in (often USDT), so check that balance against Bybit.":
    "{n} regel van futures is weggelaten: de winst, het verlies en de kosten veranderen het saldo van de munt waarin hij wordt afgerekend (vaak USDT), dus controleer dat saldo met Bybit.",
  "{n} lines of futures were left out: their profit, loss and fees change the balance of the coin they settle in (often USDT), so check that balance against Bybit.":
    "{n} regels van futures zijn weggelaten: de winst, het verlies en de kosten veranderen het saldo van de munt waarin ze worden afgerekend (vaak USDT), dus controleer dat saldo met Bybit.",
  "{n} purchase by card is booked at that day's market price (the export has no price for it).":
    "{n} aankoop met de kaart is geboekt tegen de marktprijs van die dag (de export noemt geen prijs).",
  "{n} purchases by card are booked at that day's market price (the export has no price for them).":
    "{n} aankopen met de kaart zijn geboekt tegen de marktprijs van die dag (de export noemt geen prijs).",
  "{n} moment with more than one trade at once was left out: it can't be split for sure.":
    "{n} moment met meer dan één transactie tegelijk is overgeslagen: dat is niet met zekerheid te splitsen.",
  "{n} moments with more than one trade at once were left out: they can't be split for sure.":
    "{n} momenten met meer dan één transactie tegelijk zijn overgeslagen: die zijn niet met zekerheid te splitsen.",
  "CoinTracking trade table": "CoinTracking transactietabel",
  "Delta export": "Delta-export",
  "Currency exchanges": "Valutawissels",
  "{n} trade between two coins was left out: the export has no value in euros for it. Correct those balances afterwards, or import that exchange's own export.":
    "{n} ruil tussen twee munten is overgeslagen: de export heeft er geen waarde in euro's voor. Corrigeer die saldi daarna, of importeer de eigen export van die beurs.",
  "{n} trades between two coins were left out: the export has no value in euros for them. Correct those balances afterwards, or import that exchange's own export.":
    "{n} ruilen tussen twee munten zijn overgeslagen: de export heeft er geen waarde in euro's voor. Corrigeer die saldi daarna, of importeer de eigen export van die beurs.",
  "This file has lines from {n} places ({names}). They all go into the account you chose; to keep them apart, export one place at a time.":
    "Dit bestand heeft regels van {n} plekken ({names}). Ze komen allemaal in de rekening die je koos; wil je ze apart houden, exporteer dan per plek.",
  "Staking and unstaking (the coins stay yours)": "Staken en unstaken (de munten blijven van jou)",
  "eToro account activity": "eToro accountactiviteit",
  "XTB cash operations": "XTB kasoperaties",
  "Schwab Equity Awards transactions": "Schwab Equity Awards transacties",
  "Vests as lapses: the shares come in as a deposit": "Vestings als lapse: de aandelen komen binnen als storting",
  "XTB amounts are read as euros, the currency of a Dutch XTB account.":
    "Bedragen van XTB worden gelezen als euro's, de valuta van een Nederlandse XTB-rekening.",
  "Withholding tax without its dividend": "Bronbelasting zonder bijbehorend dividend",
  "eToro amounts are read as US dollars, the currency of an eToro account.":
    "Bedragen van eToro worden gelezen als Amerikaanse dollars, de valuta van een eToro-rekening.",
  "CFDs (no ownership of the underlying)": "CFD's (geen bezit van het onderliggende)",
  "This statement has no Asset type column: crypto is read as shares. Check the assets before importing.":
    "Dit overzicht heeft geen kolom Asset type: crypto wordt als aandeel gelezen. Controleer de beleggingen voordat je importeert.",
  "Stamp duty (SDRT) without its purchase": "Zegelrecht (SDRT) zonder bijbehorende aankoop",
  "Cash: deposits, withdrawals, interest and their fees": "Geld: stortingen, opnames, rente en de kosten daarvan",
  "Kraken ledgers": "Kraken ledgers",
  "{n} trade between two coins (not against euros) was left out: connect Kraken with an API key to include it.":
    "{n} transactie tussen twee munten (niet tegen euro's) is weggelaten: koppel Kraken met een API-sleutel om die mee te nemen.",
  "{n} trades between two coins (not against euros) were left out: connect Kraken with an API key to include them.":
    "{n} transacties tussen twee munten (niet tegen euro's) zijn weggelaten: koppel Kraken met een API-sleutel om ze mee te nemen.",
  "DEGIRO account statement": "DEGIRO rekeningoverzicht",
  "Lines without a date": "Regels zonder datum",
  "A DEGIRO cost in {currency} was counted as EUR.": "Een DEGIRO-kostenpost in {currency} is als EUR geteld.",
  "Platform costs (connection fees)": "Platformkosten (aansluitingskosten)",
  "Interest on cash": "Rente op geld",
  "Interest lines without an amount": "Renteregels zonder bedrag",
  "DEGIRO portfolio": "DEGIRO-portefeuille",
  "1 January {year}: {n} thing left for box 3": "1 januari {year}: nog {n} ding te doen voor box 3",
  "1 January {year}: {n} things left for box 3": "1 januari {year}: nog {n} dingen te doen voor box 3",
  "No bank accounts yet: savings and current accounts count for box 3 with their balance on 1 January.":
    "Nog geen bankrekeningen: spaar- en betaalrekeningen tellen voor box 3 mee met hun saldo op 1 januari.",
  "Value on 1 January {year} entered": "Waarde op 1 januari {year} ingevuld",
  "Enter the value on 1 January {year}": "Vul de waarde op 1 januari {year} in",
  "Synced after 31 December": "Gesynchroniseerd na 31 december",
  "Sync after 31 December {year}": "Synchroniseer na 31 december {year}",
  "Import the account statement up to 31 December {year}, then the portfolio (Portefeuille) of that day":
    "Importeer het rekeningoverzicht tot en met 31 december {year}, en daarna de portefeuille van die dag",
  "Checked against the portfolio of 31 December": "Gecontroleerd met de portefeuille van 31 december",
  "Imported after 31 December": "Geïmporteerd na 31 december",
  "Import the transactions up to 31 December {year}": "Importeer de transacties tot en met 31 december {year}",
  "Kept by hand: check that its transactions up to 31 December are complete":
    "Met de hand bijgehouden: kijk of de transacties tot en met 31 december compleet zijn",
  "No price on 31 December for {list}; counted as €0.": "Geen koers op 31 december voor {list}; telt als € 0.",
  "No box 3 rules for {year} yet; a newer version of Box3balans brings them.":
    "Nog geen box 3-regels voor {year}; een nieuwere versie van Box3balans brengt ze mee.",
  "The box 3 rules for {year} are still provisional.": "De box 3-regels voor {year} zijn nog voorlopig.",
  "{n} difference with the portfolio of 31 December": "{n} verschil met de portefeuille van 31 december",
  "{n} differences with the portfolio of 31 December": "{n} verschillen met de portefeuille van 31 december",
  "{n} crypto withdrawal from an exchange in {year} didn't arrive in an account here. Is each of your wallets in the app?":
    "{n} crypto-opname van een exchange in {year} is niet aangekomen op een rekening hier. Staan al je wallets in de app?",
  "{n} crypto withdrawals from exchanges in {year} didn't arrive in an account here. Is each of your wallets in the app?":
    "{n} crypto-opnames van exchanges in {year} zijn niet aangekomen op een rekening hier. Staan al je wallets in de app?",
  "This file isn't a portfolio statement": "Dit bestand is geen portefeuille-overzicht",
  "A portfolio statement is for an account kept with transactions":
    "Een portefeuille-overzicht hoort bij een rekening die je met transacties bijhoudt",
  "{name}: {n} difference with the statement of {day}": "{name}: {n} verschil met het overzicht van {day}",
  "{name}: {n} differences with the statement of {day}": "{name}: {n} verschillen met het overzicht van {day}",
  "{list} don't add up to what the broker reported. Usually missing history; fix it or adjust.":
    "{list} klopt niet met wat de broker meldt. Meestal ontbreekt er geschiedenis; vul die aan of corrigeer het saldo.",
  "Corporate action read as a purchase or sale: {line}": "Corporate action gelezen als aan- of verkoop: {line}",
  "Transaction tax on {date} without a purchase was left out.":
    "Transactiebelasting op {date} zonder aankoop is weggelaten.",
  "Dividend tax on {date} without a dividend was left out.":
    "Dividendbelasting op {date} zonder dividend is weggelaten.",
  "DEGIRO transactions": "DEGIRO transacties",
  "Lines without a date or quantity": "Regels zonder datum of aantal",
  "Left out: {reason} ({n})": "Weggelaten: {reason} ({n})",
  "Box3balans template": "Box3balans-sjabloon",
  // stage E
  "Box3balans {version} is available": "Box3balans {version} is beschikbaar",
  "You're running {current}. The release notes say what changed; update the way you installed it.":
    "Je gebruikt {current}. In de release notes staat wat er veranderd is; werk bij zoals je het hebt geïnstalleerd.",
  About: "Over",
  "The box 3 rules in this version are from {date}": "De box 3-regels in deze versie zijn van {date}",
  "Newer figures may exist. Update Box3balans, or check the rates per year on the Box 3 page under “Rules & rates”.":
    "Er kunnen nieuwere cijfers zijn. Werk Box3balans bij, of controleer de tarieven per jaar op de pagina Box 3 onder “Regels en tarieven”.",
  "Box 3": "Box 3",
  "The source address isn't a GitHub repository.": "Het bronadres is geen GitHub-repository.",
  "No releases found yet": "Nog geen versies gevonden",
  "Enter the code from your authenticator app": "Vul de code uit je authenticator-app in",
  "That code isn't right, or was already used": "Die code klopt niet, of is al gebruikt",
  "Too many wrong codes. Try again in {n} minute.": "Te veel verkeerde codes. Probeer het over {n} minuut opnieuw.",
  "Too many wrong codes. Try again in {n} minutes.": "Te veel verkeerde codes. Probeer het over {n} minuten opnieuw.",
  "Two-step verification is already on": "Tweestapsverificatie staat al aan",
  "That code isn't right; check the time on your phone and try again":
    "Die code klopt niet; controleer de tijd op je telefoon en probeer het opnieuw",
  // review
  "Two-step verification can't be checked: its key can't be read (was APP_SECRET changed?). Turn it off on the server with node dist/cli.js disable-2fa, then set it up again.":
    "Tweestapsverificatie kan niet worden gecontroleerd: de sleutel is niet te lezen (is APP_SECRET veranderd?). Zet het op de server uit met node dist/cli.js disable-2fa en stel het daarna opnieuw in.",
  "The commission on {date} couldn't be worked out and was left out.":
    "De commissie op {date} kon niet worden berekend en is weggelaten.",
  // lib/secrets.ts
  "Stored credentials cannot be decrypted (was APP_SECRET changed?). Re-enter the API key.":
    "Opgeslagen sleutels zijn niet te ontsleutelen (is APP_SECRET veranderd?). Voer de API-sleutel opnieuw in.",
  // import/contribute.ts, routes/imports.ts
  "Box3balans couldn't make a sample without parts of your file in it. Please report this.":
    "Box3balans kon geen voorbeeld maken zonder stukjes van je bestand erin. Meld dit alsjeblieft.",
  "A format can be shared when the file has a header row with at least three columns":
    "Een formaat delen kan als het bestand een kopregel met minstens drie kolommen heeft",
  "The file has no lines below the header row": "Het bestand heeft geen regels onder de kopregel",
  "A format can only be shared for a CSV file Box3balans doesn't read by itself":
    "Een formaat delen kan alleen voor een CSV-bestand dat Box3balans niet zelf leest",
  // domain/box3.ts
  "{account} owes {amount} in {symbol} on {day} (a margin loan or an overdraft): counted as a debt. If it isn't one, check its history.":
    "{account} heeft op {day} een schuld van {amount} in {symbol} (een effectenkrediet of rood staan): telt als schuld. Is het er geen, controleer dan de geschiedenis.",
  // domain/box3Actual.ts
  "Interest of {amount} was booked in the first week of January {year}. If it's for December, it belongs to {previous}: it counts for {year} here.":
    "Er is {amount} rente bijgeschreven in de eerste week van januari {year}. Is die over december, dan hoort ze bij {previous}: hier telt ze voor {year}.",
  "The {year} rates are incomplete: the tax rate, the tax-free allowance or the percentage for other assets is 0. Fill them in under “Rules & rates”.":
    "De tarieven van {year} zijn niet compleet: het belastingtarief, het heffingsvrij vermogen of het percentage voor overige bezittingen is 0. Vul ze in onder “Regels en tarieven”.",
  "The {year} rates are a proposal: the tax-free allowance and the percentage for other assets are what the cabinet proposes, not yet law, and the other figures are those of {previous} until the {year} ones are known.":
    "De tarieven van {year} zijn een voorstel: het heffingsvrij vermogen en het percentage voor overige bezittingen zijn wat het kabinet voorstelt, nog geen wet, en de andere cijfers zijn die van {previous} tot die van {year} bekend zijn.",
  // sync/providers/coinbase.ts
  trade: "handelen",
  "move money": "geld verplaatsen",
  " and ": " en ",
  "This Coinbase key can also {rights}. Make a new key with only “View” permissions: Box3balans only reads, and a key that can do more is worth more to anyone who gets hold of it.":
    "Deze Coinbase-sleutel kan ook {rights}. Maak een nieuwe sleutel met alleen “View”-rechten: Box3balans leest alleen, en een sleutel die meer kan, is meer waard voor wie hem in handen krijgt.",
  // import/formats/binance.ts
  "{n} trade between two coins is booked as a sale and a purchase, each at that day's market price (the export has no value in money for it).":
    "{n} handel tussen twee munten is geboekt als een verkoop en een aankoop, elk tegen de marktkoers van die dag (de export noemt er geen bedrag in geld bij).",
  "{n} trades between two coins are booked as a sale and a purchase, each at that day's market price (the export has no value in money for them).":
    "{n} handels tussen twee munten zijn geboekt als een verkoop en een aankoop, elk tegen de marktkoers van die dag (de export noemt er geen bedrag in geld bij).",
  // sync/providers/bitpanda.ts
  "{n} trade between two coins was left out: it has no value in money. Correct that balance afterwards.":
    "{n} ruil tussen twee munten is overgeslagen: die heeft geen waarde in geld. Corrigeer dat saldo daarna.",
  "{n} trades between two coins were left out: they have no value in money. Correct those balances afterwards.":
    "{n} ruilen tussen twee munten zijn overgeslagen: die hebben geen waarde in geld. Corrigeer die saldi daarna.",
  // domain/attention.ts
  "Anyone with a copy can read all your data. Set BACKUP_PASSPHRASE_FILE (Box3balans then makes a passphrase and keeps it there) or BACKUP_PASSPHRASE in .env, and restart.":
    "Wie een kopie heeft, kan al je gegevens lezen. Zet BACKUP_PASSPHRASE_FILE (Box3balans maakt dan zelf een wachtzin en bewaart die daar) of BACKUP_PASSPHRASE in .env, en herstart.",
  "Anyone with a copy can read all your data. Set BACKUP_PASSPHRASE in .env, or remove BACKUP_ENCRYPT=false (without Docker, set BACKUP_PASSPHRASE_FILE too), and restart.":
    "Wie een kopie heeft, kan al je gegevens lezen. Zet BACKUP_PASSPHRASE in .env, of haal BACKUP_ENCRYPT=false eruit (zonder Docker: zet ook BACKUP_PASSPHRASE_FILE), en herstart.",
  "Keep your backup passphrase": "Bewaar de wachtzin van je back-ups",
  "Backups are encrypted with a passphrase Box3balans made. Put it in your password manager (Settings → Backups shows it); without it, a backup can't be restored on another server. Dismiss this once it's there.":
    "Back-ups zijn versleuteld met een wachtzin die Box3balans maakte. Zet die in je wachtwoordmanager (Instellingen → Back-ups laat hem zien); zonder kun je een back-up niet op een andere server terugzetten. Verberg deze melding als hij erin staat.",
  // routes/imports.ts
  "ING portfolio overview": "ING-portefeuilleoverzicht",
};
