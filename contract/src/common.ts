/**
 * The words the whole API shares. Most are lists the server's database knows too; a type test on the
 * server (server/test/contract.test.ts) keeps each equal to the server's own.
 */

/** What an asset is. */
export type AssetClass = "stock" | "etf" | "crypto" | "metal" | "cash" | "other";

/**
 * What an account is. The last four are kept as values per year: a home or other real estate, money
 * lent to others, a debt, and a capital insurance policy.
 */
export type AccountKind =
  | "broker"
  | "exchange"
  | "vault"
  | "wallet"
  | "bank"
  | "physical"
  | "other"
  | "property"
  | "receivable"
  | "debt"
  | "insurance";

/** Whose an account is, for box 3: yours, your partner's, the two of you together, or a child's. */
export type AccountOwner = "self" | "partner" | "joint" | "child";

/**
 * Who has custody of a minor child, which decides whose box 3 the child's assets count in: together
 * (half each), only you, you and someone outside the household (half to you), only your partner.
 */
export type Custody = "together" | "self" | "self_half" | "partner";

/** The kinds of transaction. */
export type TxType =
  "buy" | "sell" | "deposit" | "withdrawal" | "transfer_in" | "transfer_out" | "dividend" | "reward" | "fee" | "split";

/** The precious metals. */
export type MetalName = "gold" | "silver" | "platinum" | "palladium";

/** The amounts of a year that an account kept as values per year has, or a year statement can fill in. */
export type YearField = "valueEur" | "inEur" | "outEur" | "incomeEur" | "costsEur";

/** The providers with a connection (read-only API keys or tokens). */
export type ProviderId = "bitvavo" | "kraken" | "coinbase" | "ibkr" | "bitpanda" | "bitstamp" | "bybit";

/**
 * Where an amount goes in box 3: bank balances, other assets, green investments (exempt up to a limit
 * per person; the rest counts as other assets), or left out of box 3 altogether (such as a pension).
 */
export type Box3Category = "bank" | "other" | "exempt" | "excluded";

/** The app's language, Dutch or English: the screens, and the server's messages too. */
export type Lang = "nl" | "en";

/** The answer of a route that has nothing else to say. */
export interface Ok {
  ok: true;
}
