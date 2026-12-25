/** The household for box 3: you, your fiscal partner and your children (/api/household). */

import type { Custody } from "./common.js";

/** Someone in the household (GET /api/household lists them in the order they were added). */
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
