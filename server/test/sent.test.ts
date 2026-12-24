import { describe, expect, expectTypeOf, it } from "vitest";
import { D, type Decimal } from "../src/lib/decimal.js";
import { sends, type Json, type Missing } from "../src/lib/sent.js";

// These tests are mostly checked by `npm run typecheck`: each `@ts-expect-error` must be an error,
// or the typecheck fails. Running them only shows that `sends` hands its argument back unchanged.

/** A contract type, as JSON. */
interface Holding {
  day: string;
  valueEur: string;
  quantity: string;
  note?: string;
  lots: { day: string }[];
  byYear: Record<string, string>;
}

/** What a route builds for it, before JSON. */
interface HoldingAnswer {
  day: Date;
  valueEur: Decimal;
  quantity: string;
  note?: string;
  lots: { day: Date }[];
  byYear: Record<string, Decimal>;
  internalId: number;
}

const answer = (): HoldingAnswer => ({
  day: new Date("2026-01-01T00:00:00Z"),
  valueEur: D("12.50"),
  quantity: "3",
  lots: [{ day: new Date("2025-06-01T00:00:00Z") }],
  byYear: { "2025": D("10") },
  internalId: 7,
});

describe("what a route sends, checked against the contract", () => {
  it("makes a Date or a Decimal the string JSON sends, in arrays and records too", () => {
    expectTypeOf<Json<HoldingAnswer>>().toEqualTypeOf<{
      day: string;
      valueEur: string;
      quantity: string;
      note?: string;
      lots: { day: string }[];
      byYear: Record<string, string>;
      internalId: number;
    }>();
  });

  it("accepts an answer that fits once it is JSON, with fields of its own besides", () => {
    const sent = sends<Holding>()(answer());
    expectTypeOf(sent).toEqualTypeOf<HoldingAnswer>();
    expect(sent.internalId).toBe(7);
  });

  it("rejects an answer that lacks a required field", () => {
    const withoutQuantity: Omit<HoldingAnswer, "quantity"> = answer();
    // @ts-expect-error quantity is gone
    sends<Holding>()(withoutQuantity);
  });

  it("rejects a field of another type", () => {
    // @ts-expect-error quantity is a number, the contract says a string
    sends<Holding>()({ ...answer(), quantity: 3 });
  });

  it("takes a Date or a Decimal only where the contract has a string", () => {
    // @ts-expect-error count is a number in the contract; a Date becomes a string
    sends<{ count: number }>()({ count: new Date() });
    sends<{ count: number; day: string }>()({ count: 2, day: new Date() });
  });

  it("rejects a contract field the answer never has, even an optional one", () => {
    const withoutNote: Omit<HoldingAnswer, "note"> = answer();
    expectTypeOf<Missing<Holding, Json<typeof withoutNote>>>().toEqualTypeOf<"note">();
    // @ts-expect-error the contract has note; this answer can never send it
    sends<Holding>()(withoutNote);
  });

  it("looks inside arrays and records for missing fields", () => {
    expectTypeOf<Missing<{ lots: { day: string; id: string }[] }, { lots: { day: string }[] }>>().toEqualTypeOf<"id">();
    expectTypeOf<Missing<Record<string, { a: string }>, Record<string, object>>>().toEqualTypeOf<"a">();
    expectTypeOf<Missing<Holding, Json<HoldingAnswer>>>().toBeNever();
  });
});
