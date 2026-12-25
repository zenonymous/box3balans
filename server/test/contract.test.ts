import type * as Contract from "@box3balans/contract";
import { describe, expectTypeOf, it } from "vitest";
import type { z } from "zod";
import type * as schema from "../src/db/schema.js";
import type { Category } from "../src/domain/box3.js";
import type { TxType } from "../src/domain/ledger.js";
import type { AssetClassKey } from "../src/domain/portfolio.js";
import type { Language } from "../src/domain/settings.js";
import type { YearField } from "../src/import/yearStatement.js";
import type * as Auth from "../src/routes/auth.js";
import type * as Household from "../src/routes/household.js";

// The contract's types against the server's own (ADR 0014). Checked by `npm run typecheck`: running
// these tests only shows that they compile. Each comparison goes both ways, so a word added on one
// side and not the other fails.

/** The values of a database enum. */
type EnumOf<E extends { enumValues: readonly string[] }> = E["enumValues"][number];

describe("the words the whole API shares", () => {
  it("are the database's own lists", () => {
    expectTypeOf<Contract.AssetClass>().toEqualTypeOf<EnumOf<typeof schema.assetClass>>();
    expectTypeOf<Contract.AccountKind>().toEqualTypeOf<EnumOf<typeof schema.accountKind>>();
    expectTypeOf<Contract.AccountOwner>().toEqualTypeOf<EnumOf<typeof schema.accountOwner>>();
    expectTypeOf<Contract.Custody>().toEqualTypeOf<EnumOf<typeof schema.childCustody>>();
    expectTypeOf<Contract.TxType>().toEqualTypeOf<EnumOf<typeof schema.txType>>();
    expectTypeOf<Contract.MetalName>().toEqualTypeOf<EnumOf<typeof schema.metal>>();
    expectTypeOf<Contract.ProviderId>().toEqualTypeOf<EnumOf<typeof schema.integrationProvider>>();
  });

  it("are the domain's own words, under the API's names", () => {
    expectTypeOf<Contract.AssetClass>().toEqualTypeOf<AssetClassKey>();
    expectTypeOf<Contract.TxType>().toEqualTypeOf<TxType>();
    expectTypeOf<Contract.YearField>().toEqualTypeOf<YearField>();
    expectTypeOf<Contract.Box3Category>().toEqualTypeOf<Category>();
    expectTypeOf<Contract.Lang>().toEqualTypeOf<Language>();
  });
});

// What the web app sends: each route's zod schema, as it takes a body (before defaults fill in), is
// the contract's type for it.
describe("what the requests carry", () => {
  it("signing in and two-step verification", () => {
    expectTypeOf<z.input<typeof Auth.setupBody>>().toEqualTypeOf<Contract.SetupBody>();
    expectTypeOf<z.input<typeof Auth.loginBody>>().toEqualTypeOf<Contract.LoginBody>();
    expectTypeOf<z.input<typeof Auth.twoFactorEnableBody>>().toEqualTypeOf<Contract.TwoFactorEnableBody>();
    expectTypeOf<z.input<typeof Auth.twoFactorDisableBody>>().toEqualTypeOf<Contract.TwoFactorDisableBody>();
    expectTypeOf<z.input<typeof Auth.recoveryCodesRenewBody>>().toEqualTypeOf<Contract.RecoveryCodesRenewBody>();
    expectTypeOf<z.input<typeof Auth.passwordChangeBody>>().toEqualTypeOf<Contract.PasswordChangeBody>();
  });

  it("the household", () => {
    expectTypeOf<z.input<typeof Household.personCreateBody>>().toEqualTypeOf<Contract.PersonCreateBody>();
    expectTypeOf<z.input<typeof Household.personUpdateBody>>().toEqualTypeOf<Contract.PersonUpdateBody>();
  });
});
