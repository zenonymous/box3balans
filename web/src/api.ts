import type {
  AccountKind,
  AccountOwner,
  AssetClass,
  Box3Category,
  Custody,
  MetalName,
  ProviderId,
  TxType,
  YearField,
} from "@box3balans/contract";
import { getLang } from "./i18n";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public issues?: { path: (string | number)[]; message: string }[],
    // The whole error body, for answers like { needsCode: true } at sign-in.
    public data?: Record<string, unknown>,
  ) {
    super(message);
  }
}

let onUnauthorized: () => void = () => {};
export const setUnauthorizedHandler = (fn: () => void) => {
  onUnauthorized = fn;
};

export async function api<T = unknown>(method: string, url: string, body?: unknown): Promise<T> {
  if (__STATIC_DEMO__) return (await import("./staticDemo")).staticApi<T>(method, url, body);
  const res = await fetch(url, {
    method,
    credentials: "same-origin",
    headers: {
      "x-requested-with": "portfolio",
      ...(body !== undefined ? { "content-type": "application/json" } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = res.headers.get("content-type")?.includes("json") ? await res.json() : null;
  if (!res.ok) {
    if (res.status === 401 && !url.startsWith("/api/auth/")) onUnauthorized();
    const issues = data?.issues as ApiError["issues"];
    // The path (rows.0.details.taxCountry) means nothing to the user: the message alone. The server
    // gives fields a user may get wrong a message of their own, so it says which field.
    const detail = issues?.length ? [...new Set(issues.map((i) => i.message))].join("; ") : "";
    throw new ApiError(res.status, detail || data?.error || res.statusText, issues, data ?? undefined);
  }
  return data as T;
}

/** Polls `fn` until `done` holds (e.g. waiting for a background sync), with a generous timeout. */
export async function pollUntil<T>(
  fn: () => Promise<T>,
  done: (v: T) => boolean,
  intervalMs = 2_000,
  timeoutMs = 20 * 60_000,
): Promise<T> {
  const until = Date.now() + timeoutMs;
  for (;;) {
    const v = await fn();
    if (done(v) || Date.now() > until) return v;
    await new Promise((r) => setTimeout(r, intervalMs));
  }
}

/** Where a download link goes: the online demo has a saved copy (scripts/build-online-demo.js). */
export const downloadHref = (url: string) =>
  __STATIC_DEMO__ ? `${import.meta.env.BASE_URL}data/${getLang()}/files/${url.split("/").pop()}` : url;

// T is what the answer holds; for post, B is what the body holds. Both are the contract's types.
export const get = <T>(url: string) => api<T>("GET", url);
export function post<T>(url: string, body?: unknown): Promise<T>;
/** With the body's type B, the body has to be there. */
export function post<T, B>(url: string, body: B): Promise<T>;
export function post<T>(url: string, body?: unknown): Promise<T> {
  return api<T>("POST", url, body ?? {});
}
export const put = <T>(url: string, body: unknown) => api<T>("PUT", url, body);
export const del = <T>(url: string) => api<T>("DELETE", url);

// ---- Types of the API's answers and request bodies ----
// Those from @box3balans/contract are the API's own (ADR 0014); the rest still mirror the server and
// move there one group of routes at a time (#121).
export type { AccountKind, AccountOwner, AssetClass, Box3Category, Custody, MetalName, ProviderId, TxType, YearField };
export type {
  AuthState,
  Lang,
  LoginBody,
  Ok,
  PasswordChangeBody,
  RecoveryCodes,
  RecoveryCodesRenewBody,
  SetupBody,
  SignedIn,
  TwoFactorDisableBody,
  TwoFactorEnableBody,
  TwoFactorSetup,
  TwoFactorStatus,
  User,
} from "@box3balans/contract";

export interface Account {
  id: number;
  name: string;
  kind: AccountKind;
  provider: string | null;
  notes: string | null;
  archived: boolean;
  tracking: "transactions" | "yearly";
  owner: AccountOwner;
  ownerChildId: number | null;
  jointSelfPct: string;
  foreign: boolean;
  txCount: number;
  itemCount: number;
  latestYear: number | null;
  latestValueEur: string | null;
}

export interface Person {
  id: number;
  name: string;
  role: "self" | "partner" | "child";
  birthDate: string | null;
  custody: Custody;
}

export interface AccountYear {
  accountId: number;
  year: number;
  valueEur: string | null;
  inEur: string;
  outEur: string;
  incomeEur: string;
  costsEur: string;
  details: {
    rented?: boolean;
    rentEur?: string;
    relatedBelowMarket?: boolean;
    taxWithheldEur?: string;
    taxCountry?: string;
    source?: string;
  };
}

export interface BankYear {
  year: number;
  valueEur: string | null;
  valueEstimated: boolean;
  interestEur: string;
  inEur: string;
  outEur: string;
  fullYear: boolean;
  lines: number;
}

export interface BankImport {
  format: "camt053" | "mt940" | "abn-tab" | "csv";
  accounts: {
    account: string;
    // Revolut and Wise name it; amounts are converted to euros unless `inEuros` is false.
    currency: string | null;
    inEuros: boolean;
    from: string;
    to: string;
    lines: number;
    years: BankYear[];
  }[];
  needsClosingBalance: boolean;
  warnings: string[];
}

/** What the server found in the text of a year statement (PDF), for the user to pick from. */
export interface YearStatement {
  template: string | null;
  year: number | null;
  found: {
    year: number;
    field: YearField;
    amount: string;
    page: number;
    line: string;
    sure: boolean;
    // The account it belongs to, for a statement of several: its header line.
    group?: string;
  }[];
}

export interface LatestPrice {
  price: string;
  currency: string;
  priceEur: string;
  changePct24h: string | null;
  source: string;
  fetchedAt: string;
}

export interface Asset {
  id: number;
  assetClass: AssetClass;
  name: string;
  symbol: string;
  isin: string | null;
  currency: string;
  priceSource: "yahoo" | "coingecko" | "bitvavo" | "metal" | "fx" | "manual";
  priceRef: string | null;
  unit: string;
  hidden: boolean;
  terPct: string | null;
  price: LatestPrice | null;
  /** A coin swapped for another (NU for T), valued as `ratio` of its successor from `since`. */
  swappedFor: { symbol: string; name: string; ratio: string; since: string } | null;
}

export interface AssetCandidate {
  assetClass: "stock" | "etf" | "crypto";
  name: string;
  symbol: string;
  priceSource: "yahoo" | "coingecko";
  priceRef: string;
  exchange?: string;
  isin?: string;
}

export interface Transaction {
  id: number;
  accountId: number;
  assetId: number;
  type: TxType;
  occurredAt: string;
  quantity: string;
  price: string;
  currency: string;
  fxRate: string;
  feeEur: string;
  amount: string;
  taxWithheld: string;
  transferGroup: string | null;
  settleAssetId: number | null;
  externalId: string | null;
  source: "manual" | "csv" | "api" | "chain";
  notes: string | null;
  assetName: string;
  assetSymbol: string;
  assetClass: AssetClass;
  accountName: string;
}

export interface Holding {
  key: string;
  assetId: number;
  name: string;
  symbol: string;
  assetClass: AssetClass;
  unit: string;
  physical: boolean;
  quantity: string;
  avgCostEur: string | null;
  costEur: string;
  priceEur: string | null;
  valueEur: string;
  unrealizedEur: string;
  unrealizedPct: string | null;
  realizedEur: string;
  incomeEur: string;
  feesEur: string;
  localCurrency: string | null;
  priceEffectEur: string | null;
  fxEffectEur: string | null;
  changePct24h: string | null;
  dayChangeEur: string;
  weightPct: string;
  priceFetchedAt: string | null;
  priceStale: boolean;
  accounts: { accountId: number; accountName: string; quantity: string; valueEur: string; costEur: string }[];
}

export interface Summary {
  totalEur: string;
  costEur: string;
  unrealizedEur: string;
  realizedEur: string;
  incomeEur: string;
  dayChangeEur: string;
  dayChangePct: string | null;
  byClass: Record<AssetClass, string>;
  byAccount: { accountId: number; name: string; kind: AccountKind; valueEur: string }[];
  periodChanges: { period: "1W" | "1M" | "YTD"; fromDay: string; changeEur: string; changePct: string | null }[];
  missingPrices: string[];
  warnings: string[];
  // Accounts kept as values per year, which totalEur leaves out (server: PortfolioSummary.yearlyAccounts).
  yearlyAccounts: { netEur: string; year: number; yearsDiffer: boolean; olderLeftOut: boolean } | null;
}

export interface Snapshot {
  day: string;
  totalEur: string;
  byClass: Record<AssetClass, string>;
}

export interface RefreshStatus {
  at: string;
  updated: number;
  failed: { assetId: number; symbol: string; error: string }[];
  fallbacks?: { symbol: string; source: string }[];
  fxDate?: string;
  fxError?: string;
}

export interface MetalProduct {
  metal: MetalName;
  name: string;
  grossWeightG: string;
  purity: string;
}

export interface MetalItem {
  id: number;
  accountId: number;
  accountName: string;
  metal: MetalName;
  product: string;
  grossWeightG: string;
  purity: string;
  quantity: number;
  purchaseDate: string;
  purchasePriceEur: string;
  spotValueAtPurchaseEur: string | null;
  dealer: string | null;
  notes: string | null;
  soldDate: string | null;
  salePriceEur: string | null;
  fineWeightG: string;
  fineWeightOz: string;
  valueEur: string | null;
  premiumEur: string | null;
  premiumPct: string | null;
  pnlEur: string | null;
  pnlPct: string | null;
  photoIds: number[];
}

export interface MetalsOverview {
  spot: { metal: MetalName; eurPerGram: string | null; eurPerOz: string | null }[];
  totals: {
    metal: MetalName;
    physicalG: string;
    vaultedG: string;
    totalG: string;
    totalOz: string;
    valueEur: string;
    costEur: string;
    pnlEur: string;
    premiumPaidEur: string;
    premiumPaidPct: string | null;
  }[];
  items: MetalItem[];
  vaulted: {
    metal: MetalName;
    accountId: number;
    accountName: string;
    grams: string;
    oz: string;
    costEur: string;
    valueEur: string | null;
    pnlEur: string | null;
  }[];
}

export interface ProviderInfo {
  id: ProviderId;
  label: string;
  accountKind: AccountKind;
  fields: { name: string; label: string; secret: boolean; multiline?: boolean; placeholder?: string }[];
  instructions: string[];
}

export interface Mismatch {
  assetId: number;
  symbol: string;
  reported: string;
  computed: string;
  difference: string;
}

/** What a year's peildatum (1 January) still needs, per account. */
export interface ChecklistItem {
  key: string;
  // todo: now; later: after 31 December; info: worth a look.
  status: "ok" | "todo" | "later" | "info";
  account: string | null;
  text: string;
  link?: { to: string; label: string };
}

export interface PeildatumChecklist {
  year: number;
  day: string;
  passed: boolean;
  open: number;
  items: ChecklistItem[];
}

/** One position (or currency) of a broker's statement next to what the transactions add up to. */
export interface StatementRow {
  // Null when no asset has this ISIN yet.
  assetId: number | null;
  name: string;
  isin: string | null;
  reported: string;
  computed: string;
  difference: string;
  price: string | null;
  currency: string;
}

export interface StatementCheck {
  accountId: number;
  source: string;
  day: string;
  rows: StatementRow[];
  differences: number;
}

export interface SyncResult {
  at: string;
  status: "ok" | "warning" | "error";
  durationMs: number;
  fetched: number;
  inserted: number;
  duplicates: number;
  ignored: number;
  transfersMatched: number;
  /** Rewards and deposits booked at €0 earlier that now have a value. */
  revalued?: number;
  /** Bitvavo coin swaps (old coin out, new coin in) booked as a sale and a purchase. */
  swaps?: number;
  newAssets: string[];
  mismatches: Mismatch[];
  warnings: string[];
  error?: string;
}

export interface Integration {
  id: number;
  accountId: number;
  accountName: string;
  provider: ProviderId;
  keyHint: string | null;
  enabled: boolean;
  lastSyncAt: string | null;
  lastStatus: "ok" | "warning" | "error" | null;
  lastResult: SyncResult | null;
  running: boolean;
  intervalHours: number;
}

export interface ChainInfo {
  id: string;
  label: string;
  nativeSymbol: string;
  addressHint: string;
  supportsXpub: boolean;
  scriptTypes: string[];
  evm: boolean;
  // Set when the chain needs setting up first (e.g. an API key).
  unavailable: string | null;
}

export interface WalletSyncResult {
  at: string;
  status: "ok" | "warning" | "error";
  durationMs: number;
  fetched: number;
  inserted: number;
  duplicates: number;
  ignored: number;
  transfersMatched: number;
  /** Rewards and deposits booked at €0 earlier that now have a value. */
  revalued?: number;
  newAssets: string[];
  mismatches: Mismatch[];
  skippedTokens: { symbol: string; contract: string }[];
  pendingTokens: number;
  partial: boolean;
  info?: string;
  warnings: string[];
  error?: string;
}

export interface WalletAddress {
  id: number;
  accountId: number;
  accountName: string;
  chain: string;
  address: string;
  label: string | null;
  scriptType: string | null;
  includeUnlisted: boolean;
  enabled: boolean;
  lastSyncAt: string | null;
  lastStatus: "ok" | "warning" | "error" | null;
  lastResult: WalletSyncResult | null;
  running: boolean;
}

export interface HistoryPoint {
  day: string;
  totalEur: number;
  byClass: Record<AssetClass, number>;
  investedEur: number;
  unrealizedEur: number;
}

export interface HistoryResponse {
  points: HistoryPoint[];
  estimated: { symbol: string; until: string }[];
}

export interface YearResult {
  year: number;
  realizedEur: string;
  dividendsEur: string;
  rewardsEur: string;
  interestEur: string;
  incomeEur: string;
  unrealizedChangeEur: string;
  resultEur: string;
  feesEur: string;
  taxWithheldEur: string;
  netWorthStartEur: string | null;
  netWorthEndEur: string;
}

export interface RealizedRow {
  kind: "sale" | "fee";
  txId: number;
  date: string;
  assetId: number;
  symbol: string;
  name: string;
  accountName: string;
  quantity: string;
  proceedsEur: string;
  costEur: string;
  gainEur: string;
  physical: boolean;
}

export interface Performance {
  costMethod: "average" | "fifo";
  years: YearResult[];
  allTime: { realizedEur: string; incomeEur: string; unrealizedEur: string; resultEur: string; feesEur: string };
  byAsset: {
    key: string;
    assetId: number;
    name: string;
    symbol: string;
    assetClass: AssetClass;
    valueEur: string;
    costEur: string;
    unrealizedEur: string;
    realizedEur: string;
    incomeEur: string;
    feesEur: string;
    totalEur: string;
    localCurrency: string | null;
    priceEffectEur: string | null;
    fxEffectEur: string | null;
  }[];
  realized: RealizedRow[];
}

export interface IncomeEvent {
  txId: number;
  date: string;
  kind: "dividend" | "reward" | "interest";
  assetId: number;
  symbol: string;
  name: string;
  accountName: string;
  grossEur: string;
  taxEur: string;
  netEur: string;
}

export interface IncomeResponse {
  events: IncomeEvent[];
  byYear: {
    year: number;
    dividendsEur: string;
    rewardsEur: string;
    interestEur: string;
    totalEur: string;
    taxWithheldEur: string;
  }[];
  byMonth: { month: string; dividendsEur: string; rewardsEur: string; interestEur: string }[];
  byAsset: {
    assetId: number;
    symbol: string;
    name: string;
    count: number;
    grossEur: string;
    taxEur: string;
    netEur: string;
  }[];
}

export interface Box3Rates {
  bankPct: string;
  otherPct: string;
  debtPct: string;
  allowanceEur: string;
  debtThresholdEur: string;
  taxRatePct: string;
  greenExemptEur: string;
  greenCreditPct: string;
  final: boolean;
}

export interface Box3Config {
  mapping: {
    cashByAccountKind: Record<string, Box3Category>;
    classCategory: Record<string, Box3Category>;
    accountOverrides: Record<string, Box3Category>;
    // From a year on, another category for the whole account.
    accountChanges: Record<string, { fromYear: number; category: Box3Category }>;
  };
  rates: Record<string, Box3Rates>;
  years: Record<
    string,
    {
      partner: boolean;
      debtsEur: string;
      extraOtherEur: string;
      extraBankEur: string;
      debtInterestEur?: string;
      extraReturnEur?: string;
      allocationSelfPct?: string;
    }
  >;
}

export interface Box3Overview {
  years: number[];
  config: Box3Config;
  defaultRates: Record<string, Box3Rates>;
  rules: { checkedAt: string; sources: Record<string, string> };
  accounts: { id: number; name: string; kind: AccountKind; archived: boolean }[];
}

export type AttributionNote =
  "partner-not-fiscal" | "joint-partner-share" | "child-adult" | "child-other-parent" | "child-missing";

export interface Box3Row {
  accountId: number;
  accountName: string;
  accountKind: string;
  source: "transactions" | "yearly";
  assetId: number;
  symbol: string;
  name: string;
  // An account kept as values per year has no asset; its row gets the class of its kind, or "debt".
  assetClass: AssetClass | "debt";
  physical: boolean;
  quantity: string;
  unit: string;
  priceEur: string | null;
  priceDay: string | null;
  valueEur: string;
  countedEur: string;
  category: Box3Category | "debt";
  missingPrice: boolean;
  owner: AccountOwner;
  ownerChildId: number | null;
  countedPct: string;
  note?: AttributionNote;
}

export interface Box3PersonTotals {
  bank: string;
  other: string;
  green: string;
  debts: string;
}

export interface Box3PersonTax {
  taxableBaseEur: string;
  benefitEur: string;
  taxEur: string;
}

/** Where a year's box 3 amounts come from (GET /api/box3/:year/dossier). */
export interface Dossier {
  year: number;
  generatedAt: string;
  version: string;
  accounts: {
    id: number;
    sync: { provider: string; lastSyncAt: string | null } | null;
    wallets: { chain: string; address: string }[];
    imports: { fileName: string; at: string; inserted: number }[];
    entries: { api: number; chain: number; csv: number; manual: number };
    yearly: { source: string | null; updatedAt: string } | null;
  }[];
  // Source of each holding's close, e.g. "bitvavo:BTC-EUR"; null when not recorded (then `feed`).
  prices: { assetId: number; day: string; source: string | null; feed: string | null }[];
}

export interface Box3Year {
  year: number;
  peildatum: string;
  valuedAt: string;
  partner: boolean;
  rates: (Box3Rates & { source: "default" | "custom" }) | null;
  totals: Record<Box3Category, string>;
  otherBreakdown: { investments: string; crypto: string; metals: string; cash: string; other: string };
  extra: { bankEur: string; otherEur: string; debtsEur: string };
  debtsEur: string;
  perPerson: { self: Box3PersonTotals; partner: Box3PersonTotals | null };
  allocation: { selfPct: string; self: Box3PersonTax; partner: Box3PersonTax } | null;
  calculation: {
    bankEur: string;
    otherEur: string;
    debtsEur: string;
    deductibleDebtsEur: string;
    deemedReturnEur: string;
    baseEur: string;
    allowanceEur: string;
    taxableBaseEur: string;
    sharePct: string;
    benefitEur: string;
    taxEur: string;
    greenEur: string;
    greenExemptEur: string;
    greenAboveLimitEur: string;
    greenCreditEur: string;
    netTaxEur: string;
  } | null;
  rows: Box3Row[];
  warnings: string[];
  actualReturn: ActualReturn;
}

export interface ReturnPart {
  startEur: number;
  endEur: number;
  inEur: number;
  outEur: number;
  valueChangeEur: number;
  directEur: number;
  returnEur: number;
}

export interface ActualReturn {
  year: number;
  complete: boolean;
  endDay: string;
  parts: Record<"bank" | "investments" | "crypto" | "metals" | "cash" | "other", ReturnPart>;
  costsEur: number;
  taxWithheldEur: number;
  leftOut: { category: "exempt" | "excluded"; returnEur: number }[];
  extraReturnEur: number;
  debtInterestEur: number;
  totalEur: number;
  warnings: string[];
  comparison: {
    deemedBenefitEur: number;
    deemedTaxEur: number;
    actualTaxableEur: number;
    actualTaxEur: number;
    // The green-investment credit, taken off both taxes.
    greenCreditEur: number;
    lowerTaxEur: number;
    savingEur: number;
    worthFiling: boolean;
  } | null;
}
