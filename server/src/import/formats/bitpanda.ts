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
      cls: column(h, "asset class"),
      fee: column(h, "fee"),
      feeAsset: column(h, "fee asset"),
    };
    // "-" is an empty cell.
    const get = (r: string[], i: number) => {
      const v = cell(r, i);
      return v === "-" ? "" : v;
    };
    let commodities = 0;
    for (const r of table.slice(1)) {
      if (r.filter((x) => x.trim()).length < 2) continue;
      const when = dateAndTime(get(r, c.at));
      const type = norm(get(r, c.type));
      const cls = norm(get(r, c.cls));
      const fiat = (get(r, c.fiat) || "EUR").toUpperCase();
      const fiatAmount = abs(num(get(r, c.fiatAmount), "."));
      const amount = abs(num(get(r, c.amount), "."));
      const symbol = get(r, c.asset).toUpperCase();
      const fee = abs(num(get(r, c.fee), "."));
      const feeAsset = (get(r, c.feeAsset) || fiat).toUpperCase();
      const id = get(r, c.id) || undefined;
      if (!when) {
        skip(out.skipped, tr("Lines without a date"));
        continue;
      }
      const isFiat = cls === "fiat" || !amount || !Number(amount);
      const feeRow = (notes: string) => {
        if (fee && Number(fee))
          out.rows.push({ ...when, type: "fee", ...coinAsset(feeAsset), quantity: fee, notes, id: id && `${id}:fee` });
      };
      if (type === "deposit" || type === "withdrawal") {
        const quantity = isFiat ? fiatAmount : amount;
        if (!quantity || !Number(quantity)) {
          skip(out.skipped, tr("Lines without an amount"));
          continue;
        }
        out.rows.push({ ...when, type, ...coinAsset(isFiat ? fiat : symbol), quantity, id });
        feeRow(isFiat ? tr("Deposit or withdrawal fee") : tr("Network fee"));
      } else if (type === "buy" || type === "sell") {
        const assetType = ASSET_TYPE[cls];
        if (!assetType) {
          commodities++;
          skip(out.skipped, tr("Commodities (add them by hand)"));
          continue;
        }
        if (!symbol || !amount || !Number(amount) || !fiatAmount) {
          skip(out.skipped, tr("Lines without an amount"));
          continue;
        }
        out.rows.push({
          ...when,
          type,
          symbol,
          assetType,
          quantity: amount,
          total: fiatAmount,
          currency: fiat,
          price: num(get(r, c.price), ".") ?? undefined,
          id,
        });
        feeRow(tr("Trading fee"));
      } else if ((type === "reward" || type === "transfer") && cell(r, c.direction).toLowerCase() === "incoming") {
        // BEST and staking rewards: received for nothing.
        if (!symbol || !amount || !Number(amount)) {
          skip(out.skipped, tr("Lines without an amount"));
          continue;
        }
        out.rows.push({ ...when, type: "reward", ...coinAsset(symbol), quantity: amount, notes: get(r, c.type), id });
      } else if (type.startsWith("transfer")) skip(out.skipped, tr("Moves within Bitpanda (staking)"));
      else skip(out.skipped, tr("Other kinds: {kind}", { kind: get(r, c.type) || "—" }));
    }
    if (commodities)
      out.warnings.push(
        trn(
          commodities,
          "{n} purchase or sale of a commodity was left out, and its euros with it: add the commodity by hand and correct the euro balance.",
          "{n} purchases or sales of commodities were left out, and their euros with them: add the commodities by hand and correct the euro balance.",
        ),
      );
    return out;
  },
};
