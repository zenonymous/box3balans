# De types van de API staan op één plek, in een eigen workspace

_English: [../en/adr/0014-api-types-in-een-eigen-workspace.md](../en/adr/0014-api-types-in-een-eigen-workspace.md)_

Tot nu toe hield de web-app eigen kopieën bij van wat de server stuurt, en vergeleek een controle (`web/contract`, sinds oktober 2026) 31 van die kopieën bij `npm run typecheck` met de types van de server. Dat vangt een kopie die achterloopt, maar elke wijziging aan een antwoord blijft twee wijzigingen: 30 van de 31 commits die de types van de web-app raakten, wijzigden ook de server. En wat de server niet als type met een naam heeft, valt buiten de controle: antwoorden die een route ter plekke opbouwt (zoals de lijst met rekeningen), types in de pagina's van de web-app, en alles wat de web-app stuurt.

Daarom staan de types van de API voortaan in een eigen workspace, **`contract`** (pakket `@box3balans/contract`), naast `server` en `web` ([#121](https://github.com/zenonymous/box3balans/issues/121)). Het bevat alleen types:

- **Alleen `import type`.** Server en web importeren er alleen types uit, en het contract importeert niets uit server of web. Bij het compileren verdwijnen die imports, dus het runtime-image heeft het pakket niet nodig: de build kopieert het, het runtime-image krijgt alleen zijn `package.json`, zodat `npm ci` bij de lockfile past. Dat dwingt een lintregel af, ook voor `import()` en paden naar de map zelf.
- **Het contract beschrijft JSON.** Bedragen, aantallen en datums zijn strings, zoals ze over de lijn gaan.
- **De server controleert aan de rand.** Een route legt wat ze stuurt, na de omzetting naar JSON, naast het type uit het contract. De domeinmodules importeren het contract niet en houden hun eigen types en namen, zodat ze intern kunnen veranderen zolang de route de afgesproken vorm stuurt.
- **De web-app haalt alles uit haar eigen API-module**, die de types uit het contract opnieuw exporteert. Pagina's merken de verhuizing niet.
- **Ook wat de web-app stuurt.** De bodies van POST en PUT staan in het contract. De server blijft ze met zod controleren; een typetest houdt het zod-schema en het type in het contract gelijk.
- **Namen uit de web-app.** Waar server en web een ander woord gebruiken, krijgt het contract de naam van de web-app (`Box3Category`, niet `Category`): die zijn uniek binnen de hele API.

De verhuizing gaat per groep van routes. De controle in `web/contract` krimpt mee en verdwijnt als de laatste groep over is.

## Overwogen

- **De kopieën houden en de controle uitbreiden** naar alle types en de request-bodies: kleiner, en in lijn met wat er was, maar elke wijziging blijft twee wijzigingen, en voor antwoorden zonder type op de server moet de server dat type toch krijgen.
- **De web-app importeert de types van de server**, als `.d.ts` uit een build van de server: geen nieuw pakket, maar de build van de web-app wacht dan op die van de server, en de interne types van de server worden de API. De bronbestanden van de server direct importeren gaat niet: die halen Node, Fastify en drizzle binnen, die de web-app niet kent.
- **Gedeelde zod-schema's voor de antwoorden**, met de types daaruit afgeleid: ook controle tijdens het draaien, maar zod komt in de bundel van de web-app en elk antwoord krijgt een schema.
- **OpenAPI met gegenereerde clients:** nieuwe afhankelijkheden en een generatiestap, voor een API die maar één client heeft.
