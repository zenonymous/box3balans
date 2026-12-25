/** The household for box 3: you, your fiscal partner and your children (/api/household). */

import type { Custody } from "./common.js";

/**
 * Someone in the household: GET /api/household lists them in the order they were added, and POST
 * /api/household and PUT /api/household/:id send the one added or changed.
 */
export interface Person {
  id: number;
  name: string;
  /** You, your fiscal partner, or a child. There is one of you and at most one partner. */
  role: "self" | "partner" | "child";
  /** Date of birth (YYYY-MM-DD), for a child: their assets count for their parents until they turn 18. */
  birthDate: string | null;
  /** Who has custody of a child. */
  custody: Custody;
}

// What the requests carry. The server checks each with zod; a type test keeps the schema and the type
// here equal (server/test/contract.test.ts).

/** Adding someone to the household (POST /api/household). A second you or partner is refused. */
export interface PersonCreateBody {
  name: string;
  role: Person["role"];
  /** Kept only for a child. */
  birthDate?: string | null;
  /** Left out: together. */
  custody?: Custody;
}

/** Changing someone in the household (PUT /api/household/:id): the fields given change. The role stays. */
export interface PersonUpdateBody {
  name?: string;
  birthDate?: string | null;
  custody?: Custody;
}
