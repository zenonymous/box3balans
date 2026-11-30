import { msg, tr, trn } from "../../i18n/index.js";
import {
  type BrokerFormat,
  type TemplateRow,
  abs,
  cell,
  coinAsset,
  column,
  converted,
  dateAndTime,
  hasColumns,
  norm,
  num,
  skip,
} from "./types.js";

/*
 * Bitpanda's transaction history (History → Export, CSV). A few lines about the account come above
 * the header row. A purchase or sale is one row: Amount Fiat in euros, Amount Asset of the coin,
 * stock, ETF or metal (in grams). All in euros, so deposits, withdrawals and the euros of trades are
 * booked and the cash balance stays right. Built on public samples (bitpanda-csv, Bitpanda-Report,
 * BittyTax), not yet tested with a real export.
 */

const ASSET_TYPE: Record<string, TemplateRow["assetType"]> = {
  cryptocurrency: "crypto",
  metal: "metal",
  stock: "stock",
  "stock derivative": "stock",
  etf: "etf",
  "etf derivative": "etf",
};

export const bitpanda: BrokerFormat = {
  id: "bitpanda",
  label: msg("Bitpanda transaction history"),
  detect: (h) =>
    hasColumns(
      h,
      "transaction id",
      "timestamp",
      "transaction type",
      "in/out",
      "amount fiat",
      "amount asset",
      "asset class",
    ),
  convert(table) {
    const out = converted({ settleCash: true });
    const h = table[0]!;
    const c = {
      id: column(h, "transaction id"),
      at: column(h, "timestamp"),
      type: column(h, "transaction type"),
      direction: column(h, "in/out"),
      fiatAmount: column(h, "amount fiat"),
      fiat: column(h, "fiat"),
      amount: column(h, "amount asset"),
      asset: column(h, "asset"),
      price: column(h, "asset market price"),
      priceCurrency: column(h, "asset market price currency"),
      cls: column(h, "asset class"),
      fee: column(h, "fee"),
      feeAsset: column(h, "fee asset"),
    };
    // "-" is an empty cell.
    const get = (r: string[], i: number) => {
      const v = cell(r, i);
      return v === "-" ? "" : v;
    };
    const decimal = (r: string[], i: number) => abs(num(get(r, i), "."));
    let leftOut = 0;
    for (const r of table.slice(1)) {
      if (r.filter((x) => x.trim()).length < 2) continue;
      const when = dateAndTime(get(r, c.at));
      const type = norm(get(r, c.type));
      const cls = norm(get(r, c.cls));
      const fiat = (get(r, c.fiat) || "EUR").toUpperCase();
      const fiatAmount = decimal(r, c.fiatAmount);
      const amount = decimal(r, c.amount);
      const hasAmount = !!amount && !!Number(amount);
      const symbol = get(r, c.asset).toUpperCase();
      const fee = decimal(r, c.fee);
      const feeAsset = (get(r, c.feeAsset) || fiat).toUpperCase();
      const id = get(r, c.id) || undefined;
      if (!when) {
        skip(out.skipped, tr("Lines without a date"));
        continue;
      }
      // Euros (or another currency), or a row without an amount of an asset.
      const inMoney = cls === "fiat" || !hasAmount;
      // A coin, or a stock, ETF or metal by its asset class.
      const asset = (): Pick<TemplateRow, "symbol" | "assetType"> => ({
        symbol,
        assetType: ASSET_TYPE[cls] ?? coinAsset(symbol).assetType,
      });
      const feeRow = (notes: string) => {
        if (fee && Number(fee))
          out.rows.push({ ...when, type: "fee", ...coinAsset(feeAsset), quantity: fee, notes, id: id && `${id}:fee` });
      };
      if (type === "deposit" || type === "withdrawal") {
        const quantity = inMoney ? fiatAmount : amount;
        if (!quantity || !Number(quantity)) {
          skip(out.skipped, tr("Lines without an amount"));
          continue;
        }
        out.rows.push({ ...when, type, ...(inMoney ? coinAsset(fiat) : asset()), quantity, id });
        feeRow(inMoney ? tr("Deposit or withdrawal fee") : tr("Network fee"));
      } else if (type === "buy" || type === "sell") {
        const assetType = ASSET_TYPE[cls];
        if (!assetType) {
          leftOut++;
          if (cls === "commodity") skip(out.skipped, tr("Commodities (add them by hand)"));
          else skip(out.skipped, tr("Other products: {kind}", { kind: get(r, c.cls) || "—" }));
          continue;
        }
        if (!symbol || !hasAmount || !fiatAmount) {
          skip(out.skipped, tr("Lines without an amount"));
          continue;
        }
        // The market price only when it's in the currency paid; the total says what it cost.
        const priceCurrency = (get(r, c.priceCurrency) || fiat).toUpperCase();
        out.rows.push({
          ...when,
          type,
          symbol,
          assetType,
          quantity: amount,
          total: fiatAmount,
          currency: fiat,
          price: priceCurrency === fiat ? (num(get(r, c.price), ".") ?? undefined) : undefined,
          // A fee in the currency paid belongs to the trade; one in a coin (BEST) is its own line.
          fee: fee && Number(fee) && feeAsset === fiat ? fee : undefined,
          id,
        });
        if (feeAsset !== fiat) feeRow(tr("Trading fee"));
      } else if (
        // A plain transfer in is a reward only when nothing was paid for it.
        (type === "reward" || (type === "transfer" && !Number(fiatAmount ?? 0))) &&
        get(r, c.direction).toLowerCase() === "incoming" &&
        !inMoney
      ) {
        // BEST and staking rewards, and shares received: for nothing.
        if (!symbol) {
          skip(out.skipped, tr("Lines without an amount"));
          continue;
        }
        out.rows.push({ ...when, type: "reward", ...asset(), quantity: amount, notes: get(r, c.type), id });
      } else if (type.startsWith("transfer") && type !== "transfer")
        skip(out.skipped, tr("Moves within Bitpanda (staking)"));
      else skip(out.skipped, tr("Other kinds: {kind}", { kind: get(r, c.type) || "—" }));
    }
    if (leftOut)
      out.warnings.push(
        trn(
          leftOut,
          "{n} purchase or sale of a commodity or other product was left out, and its euros with it: add it by hand and correct the euro balance.",
          "{n} purchases or sales of commodities or other products were left out, and their euros with them: add them by hand and correct the euro balance.",
        ),
      );
    return out;
  },
};
