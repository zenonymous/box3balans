/**
 * Checks, at compile time only, that what a route sends is what the contract says (ADR 0014). The
 * contract (@box3balans/contract) describes JSON; a route returns the domain's values, with Dates and
 * Decimals in them. So the route's answer is compared after JSON, the way Fastify sends it:
 *
 *     return sends<Contract.Box3Year>()(yearAnswer(…));
 *
 * fails `npm run typecheck`
 * - when the answer, as JSON, doesn't fit the contract's type: a field has another type, or a required
 *   one is gone; or
 * - when the contract's type has a field the answer doesn't have at all, optional ones included (the
 *   error names the field).
 * Fields only the answer has are fine: JSON sends them, and the web app doesn't read them. At runtime
 * `sends` returns its argument unchanged.
 */

/** What JSON makes of a value: a Date or a Decimal becomes the string its toJSON returns. */
export type Json<T> = T extends { toJSON(): infer R }
  ? R
  : T extends (infer U)[]
    ? Json<U>[]
    : T extends object
      ? { [K in keyof T]: Json<T[K]> }
      : T;

type AllKeys<T> = T extends unknown ? keyof T : never;
type At<T, K extends PropertyKey> = T extends unknown ? (K extends keyof T ? T[K] : never) : never;

/** The fields of the contract's C that S doesn't have, at any depth; never if none. */
export type Missing<C, S> = C extends readonly (infer CItem)[]
  ? Missing<CItem, S extends readonly (infer SItem)[] ? SItem : never>
  : C extends object
    ? {
        [K in keyof C]-?: K extends AllKeys<S>
          ? Missing<C[K], At<S, K>>
          : string extends K
            ? Missing<C[K], At<S, AllKeys<S>>> // a Record<string, …>: compare with each of S's values
            : K;
      }[keyof C]
    : never;

/**
 * What a route may return for the contract's C: the same shape, where a string may also be anything
 * whose toJSON gives that string (a Date, a Decimal). As a constraint it makes TypeScript name the
 * field that doesn't fit.
 */
export type Sendable<C> = C extends string
  ? C | { toJSON(): C }
  : C extends readonly (infer U)[]
    ? readonly Sendable<U>[]
    : C extends object
      ? { [K in keyof C]: Sendable<C[K]> }
      : C;

/** Nothing, if no field of C is missing from what S sends; else an error type naming the fields. */
type NoneMissing<C, S> = [Missing<C, Json<S>>] extends [never]
  ? unknown
  : { "the contract has fields this answer lacks": Missing<C, Json<S>> };

/** `sends<C>()(answer)`: the answer, checked against the contract's type C (see above). */
export const sends =
  <C>() =>
  <S extends Sendable<C>>(answer: S & NoneMissing<C, S>): S =>
    answer;
