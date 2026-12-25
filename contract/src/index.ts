/**
 * The API between server and web app: what each route sends and what each request carries, as JSON
 * (amounts, quantities and dates are strings). Types only: server and web use `import type`, so
 * nothing here is ever run or bundled, and this file imports nothing from either side.
 *
 * See docs/adr/0014-api-types-in-een-eigen-workspace.md. The types move here one group of routes at
 * a time (#121).
 */
export type * from "./common.js";
export type * from "./auth.js";
export type * from "./household.js";
