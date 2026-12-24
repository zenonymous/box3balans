import type * as Contract from "@box3balans/contract";
import type { FastifyInstance, FastifyReply } from "fastify";
import { z } from "zod";
import {
  SESSION_COOKIE,
  changePassword,
  checkCredentials,
  createSession,
  createFirstUser,
  destroySession,
  endSessions,
  isSetupCode,
  ensureSetupCode,
} from "../auth/service.js";
import { getLanguage } from "../domain/settings.js";
import { HttpError, notInDemo } from "../lib/errors.js";
import { sends } from "../lib/sent.js";
import { tr } from "../i18n/index.js";
import {
  disableTwoFactor,
  enableTwoFactor,
  isTwoFactorEnabled,
  renewRecoveryCodes,
  startTwoFactor,
  twoFactorStatus,
} from "../auth/twoFactor.js";

const credentials = z.object({
  username: z
    .string()
    .trim()
    .min(1, { error: () => tr("Fill in a username") })
    .max(64, { error: () => tr("A username can have at most 64 characters") }),
  password: z.string().min(1).max(256),
});

const newPassword = z
  .string()
  .min(12, { error: () => tr("Password must be at least 12 characters") })
  .max(256);

const codeField = z.string().trim().min(1).max(20);

// What each route takes. A type test keeps each equal to the contract's type (test/contract.test.ts).
export const setupBody = credentials.extend({ password: newPassword, setupCode: z.string().trim().max(64).optional() });
export const loginBody = credentials.extend({ code: z.string().trim().max(20).optional() });
// Left out, the password is "", which identity.checkPassword refuses like any wrong one.
export const twoFactorEnableBody = z.object({ code: codeField, password: z.string().max(256).default("") });
export const twoFactorDisableBody = z.object({ code: codeField, password: z.string().max(256) });
export const recoveryCodesRenewBody = z.object({ code: codeField });
export const passwordChangeBody = z.object({ current: z.string(), next: newPassword });

export async function authRoutes(app: FastifyInstance) {
  const { db, config, secrets, setup } = app.deps;
  const identity = app.identity;
  const startSession = async (reply: FastifyReply, userId: number) => {
    const { token, expiresAt } = await createSession(db, userId, config.SESSION_DAYS);
    reply.setCookie(SESSION_COOKIE, token, {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: config.COOKIE_SECURE,
      expires: expiresAt,
    });
  };

  app.get("/state", async (req) => {
    // Should the user be gone again, a new code goes in the log (auth/service.ts).
    const needsSetup = await ensureSetupCode(db, setup, config.SETUP_CODE, app.log);
    return sends<Contract.AuthState>()({
      needsSetup,
      // The first user needs the setup code from the app's log (index.ts).
      needsSetupCode: needsSetup && !!setup.code,
      user: req.user,
      // Public, so the sign-in screen is in the right language too.
      language: await getLanguage(db),
      demo: config.DEMO,
    });
  });

  // First-run: creates the single user. Refused once a user exists.
  app.post("/setup", { config: { rateLimit: { max: 5, timeWindow: "1 minute" } } }, async (req, reply) => {
    const body = setupBody.parse(req.body);
    await ensureSetupCode(db, setup, config.SETUP_CODE, app.log);
    // Without the code from the log, someone else on the network can't claim a fresh install.
    if (setup.code && !isSetupCode(setup.code, body.setupCode))
      throw new HttpError(
        403,
        tr("That setup code isn't right. Box3balans prints it in its log when it starts (docker compose logs app)."),
      );
    const user = await createFirstUser(db, body.username, body.password);
    if (!user) throw new HttpError(409, tr("Already set up"));
    setup.code = null;
    await startSession(reply, user.id);
    return sends<Contract.SignedIn>()({ user });
  });

  app.post("/login", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req, reply) => {
    const body = loginBody.parse(req.body);
    const user = await checkCredentials(db, body.username, body.password);
    if (!user) throw new HttpError(401, tr("Invalid username or password"));
    // With a second factor, the password alone isn't enough: ask for the code.
    if (await isTwoFactorEnabled(db, user.id)) {
      if (!body.code)
        return reply.code(401).send({ error: tr("Enter the code from your authenticator app"), needsCode: true });
      if (!(await identity.verifyCode(user.id, body.code)))
        return reply.code(401).send({ error: tr("That code isn't right, or was already used"), needsCode: true });
    }
    await startSession(reply, user.id);
    return sends<Contract.SignedIn>()({ user });
  });

  // ---- Second factor (TOTP) ----
  app.get("/2fa", async (req) => sends<Contract.TwoFactorStatus>()(await twoFactorStatus(db, req.user!.id)));

  app.post("/2fa/setup", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req) => {
    if (config.DEMO) throw notInDemo();
    if (await isTwoFactorEnabled(db, req.user!.id)) throw new HttpError(409, tr("Two-step verification is already on"));
    return sends<Contract.TwoFactorSetup>()(await startTwoFactor(db, secrets, req.user!.id));
  });

  // Turning it on takes the password, so a left-open session can't put it on someone else's phone and
  // lock the owner out. Turning it on or off signs out every session, a copy of this browser's cookie
  // too (one of them may be why), and this browser gets a fresh one, as with a new password.
  app.post("/2fa/enable", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req, reply) => {
    if (config.DEMO) throw notInDemo();
    const { code, password } = twoFactorEnableBody.parse(req.body);
    await identity.checkPassword(req.user!.id, password);
    const recoveryCodes = await enableTwoFactor(db, secrets, req.user!.id, code);
    if (!recoveryCodes)
      throw new HttpError(400, tr("That code isn't right; check the time on your phone and try again"));
    await endSessions(db, req.user!.id);
    await startSession(reply, req.user!.id);
    return sends<Contract.RecoveryCodes>()({ recoveryCodes });
  });

  // Turning it off takes the password and a code, so a left-open session isn't enough.
  app.post("/2fa/disable", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req, reply) => {
    const { password, code } = twoFactorDisableBody.parse(req.body);
    // Already off: no code can be right (as before), and nothing to sign out for.
    if (!(await isTwoFactorEnabled(db, req.user!.id)))
      throw new HttpError(400, tr("That code isn't right, or was already used"));
    await identity.confirm(req.user!.id, password, code);
    await disableTwoFactor(db, req.user!.id);
    await endSessions(db, req.user!.id);
    await startSession(reply, req.user!.id);
    return sends<Contract.TwoFactorStatus>()(await twoFactorStatus(db, req.user!.id));
  });

  // New recovery codes take a code too, for the same reason.
  app.post("/2fa/recovery-codes", { config: { rateLimit: { max: 10, timeWindow: "5 minutes" } } }, async (req) => {
    const { code } = recoveryCodesRenewBody.parse(req.body);
    if (!(await identity.verifyCode(req.user!.id, code)))
      throw new HttpError(400, tr("That code isn't right, or was already used"));
    return sends<Contract.RecoveryCodes>()({ recoveryCodes: await renewRecoveryCodes(db, secrets, req.user!.id) });
  });

  app.post("/logout", async (req, reply) => {
    await destroySession(db, req.cookies[SESSION_COOKIE]);
    reply.clearCookie(SESSION_COOKIE, { path: "/" });
    return sends<Contract.Ok>()({ ok: true });
  });

  app.post("/password", { config: { rateLimit: { max: 5, timeWindow: "5 minutes" } } }, async (req, reply) => {
    if (config.DEMO) throw notInDemo();
    const body = passwordChangeBody.parse(req.body);
    const ok = await changePassword(db, req.user!.id, body.current, body.next);
    if (!ok) throw new HttpError(400, tr("Current password is incorrect"));
    await startSession(reply, req.user!.id);
    return sends<Contract.Ok>()({ ok: true });
  });
}
