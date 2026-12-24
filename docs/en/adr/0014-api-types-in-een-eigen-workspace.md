# The API's types live in one place, a workspace of their own

_Nederlands: [0014-api-types-in-een-eigen-workspace.md](../../adr/0014-api-types-in-een-eigen-workspace.md)_

Until now the web app kept its own copies of what the server sends, and a check (`web/contract`, since October 2026) compared 31 of those copies with the server's types during `npm run typecheck`. That catches a copy that falls behind, but every change to a response still takes two edits: 30 of the 31 commits that touched the web app's types also changed the server. And whatever the server has no named type for falls outside the check: responses a route builds on the spot (such as the list of accounts), types in the web app's pages, and everything the web app sends.

So the API's types now live in a workspace of their own, **`contract`** (package `@box3balans/contract`), next to `server` and `web` ([#121](https://github.com/zenonymous/box3balans/issues/121)). It holds types only:

- **`import type` only.** Server and web import nothing but types from it, and the contract imports nothing from server or web. Those imports disappear when compiling, so the runtime image doesn't need the package: the build copies it, and the runtime image gets only its `package.json`, so `npm ci` matches the lockfile. A lint rule enforces this, for `import()` and paths into the folder too.
- **The contract describes JSON.** Amounts, quantities and dates are strings, as they go over the wire.
- **The server checks at the edge.** A route compares what it sends, after conversion to JSON, with the type from the contract. The domain modules don't import the contract and keep their own types and names, so they can change inside as long as the route sends the agreed shape.
- **The web app takes everything from its own API module**, which re-exports the contract's types. Pages don't notice the move.
- **What the web app sends, too.** The bodies of POST and PUT are in the contract. The server keeps checking them with zod; a type test keeps the zod schema and the contract's type equal.
- **The web app's names.** Where server and web use different words, the contract gets the web app's name (`Box3Category`, not `Category`): those are unique across the whole API.

The move goes one group of routes at a time. The check in `web/contract` shrinks along with it and goes once the last group has moved.

## Considered

- **Keep the copies and extend the check** to all types and the request bodies: smaller, and in line with what was there, but every change still takes two edits, and responses without a type on the server would need one there anyway.
- **The web app imports the server's types**, as `.d.ts` from a server build: no new package, but the web app's build then waits for the server's, and the server's internal types become the API. Importing the server's source files directly doesn't work: they pull in Node, Fastify and drizzle, which the web app doesn't know.
- **Shared zod schemas for the responses**, with the types derived from them: checking at runtime too, but zod enters the web app's bundle and every response needs a schema.
- **OpenAPI with generated clients:** new dependencies and a generation step, for an API with a single client.
