/** Signing in, creating the first account, and two-step verification (/api/auth). */

import type { Lang } from "./common.js";

/** The one user of this installation. */
export interface User {
  id: number;
  username: string;
}

/**
 * Who is signed in, and what the sign-in screen needs before anyone is (GET /api/auth/state, which
 * needs no session).
 */
export interface AuthState {
  /** No user yet: the first start, which creates the account. */
  needsSetup: boolean;
  /** Creating that account takes the setup code the app printed in its log. */
  needsSetupCode: boolean;
  /** Who is signed in; null if no one is. */
  user: User | null;
  /** The app's language, so the sign-in screen is in it too. */
  language: Lang;
  /** Demo mode: a made-up household with made-up prices, and every visitor is signed in as its user. */
  demo: boolean;
}

/**
 * Signed in, after creating the first account or signing in (POST /api/auth/setup and /login). The
 * session cookie comes with it.
 */
export interface SignedIn {
  user: User;
}

/** Whether two-step verification is on (GET /api/auth/2fa, and after turning it off). */
export interface TwoFactorStatus {
  enabled: boolean;
  recoveryCodesLeft: number;
}

/**
 * A new key for an authenticator app (POST /api/auth/2fa/setup). Two-step verification is on once a
 * code from the app confirms it.
 */
export interface TwoFactorSetup {
  /** The key, for typing in by hand. */
  secret: string;
  /** The otpauth:// link with the key: what the QR code holds. */
  uri: string;
  /** The QR code, as SVG. */
  qrSvg: string;
}

/**
 * New recovery codes, shown this once: each signs in once instead of a code from the app (POST
 * /api/auth/2fa/enable and /2fa/recovery-codes).
 */
export interface RecoveryCodes {
  recoveryCodes: string[];
}
