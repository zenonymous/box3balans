import { lazy, useEffect, useRef, useState, type FormEvent } from "react";
import { Navigate, Route, Routes } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ApiError,
  get,
  post,
  setUnauthorizedHandler,
  type AuthState,
  type LoginBody,
  type SetupBody,
  type SignedIn,
} from "./api";
import { Layout } from "./components/Layout";
import { switchSession } from "./queries";
import { Alert, Button, Field, Input, Spinner } from "./components/ui";
import { followLanguage, t } from "./i18n";

// Pages load on demand, so the first paint (and the login screen) skips the charting library.
const OverviewPage = lazy(() => import("./pages/Overview").then((m) => ({ default: m.OverviewPage })));
const HoldingsPage = lazy(() => import("./pages/Holdings").then((m) => ({ default: m.HoldingsPage })));
const TransactionsPage = lazy(() => import("./pages/Transactions").then((m) => ({ default: m.TransactionsPage })));
const ImportPage = lazy(() => import("./pages/Import").then((m) => ({ default: m.ImportPage })));
const ActivityPage = lazy(() => import("./pages/Activity").then((m) => ({ default: m.ActivityPage })));
const InventoryPage = lazy(() => import("./pages/Inventory").then((m) => ({ default: m.InventoryPage })));
const AttentionPage = lazy(() => import("./pages/Attention").then((m) => ({ default: m.AttentionPage })));
const MetalsPage = lazy(() => import("./pages/Metals").then((m) => ({ default: m.MetalsPage })));
const AccountsPage = lazy(() => import("./pages/Accounts").then((m) => ({ default: m.AccountsPage })));
const ConnectionsPage = lazy(() => import("./pages/Connections").then((m) => ({ default: m.ConnectionsPage })));
const WalletsPage = lazy(() => import("./pages/Wallets").then((m) => ({ default: m.WalletsPage })));
const PerformancePage = lazy(() => import("./pages/Performance").then((m) => ({ default: m.PerformancePage })));
const IncomePage = lazy(() => import("./pages/Income").then((m) => ({ default: m.IncomePage })));
const Box3Page = lazy(() => import("./pages/Box3").then((m) => ({ default: m.Box3Page })));
const AssetsPage = lazy(() => import("./pages/Assets").then((m) => ({ default: m.AssetsPage })));
const SettingsPage = lazy(() => import("./pages/Settings").then((m) => ({ default: m.SettingsPage })));
const HouseholdPage = lazy(() => import("./pages/Household").then((m) => ({ default: m.HouseholdPage })));
const StartPage = lazy(() => import("./pages/Start").then((m) => ({ default: m.StartPage })));
const TaxReturnPage = lazy(() => import("./pages/TaxReturn").then((m) => ({ default: m.TaxReturnPage })));
const DossierPage = lazy(() => import("./pages/Dossier").then((m) => ({ default: m.DossierPage })));
const NetworkPage = lazy(() => import("./pages/Network").then((m) => ({ default: m.NetworkPage })));

/** Signs in (or sets up the first account) before showing the app. */
export function AuthGate() {
  const qc = useQueryClient();
  const auth = useQuery({ queryKey: ["auth"], queryFn: () => get<AuthState>("/api/auth/state"), staleTime: Infinity });

  // The language is a server setting; this browser follows it (reloading once if it changed).
  useEffect(() => followLanguage(auth.data?.language), [auth.data?.language]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      // The session has ended: no one is signed in, and the rest of what the server said still holds.
      qc.setQueryData<AuthState>(["auth"], (s) => s && { ...s, user: null });
    });
  }, [qc]);

  if (auth.isLoading) return <Spinner />;
  if (auth.error)
    return <p className="p-6 text-loss">{t("Cannot reach the server: {error}", { error: auth.error.message })}</p>;
  if (!auth.data?.user)
    return <Login setup={auth.data?.needsSetup ?? false} needsCode={auth.data?.needsSetupCode ?? false} />;

  return (
    <Routes>
      <Route element={<Layout user={auth.data.user} demo={auth.data.demo} />}>
        <Route index element={<OverviewPage />} />
        <Route path="holdings" element={<HoldingsPage />} />
        <Route path="performance" element={<PerformancePage />} />
        <Route path="income" element={<IncomePage />} />
        <Route path="box3" element={<Box3Page />} />
        <Route path="box3/aangifte" element={<TaxReturnPage />} />
        <Route path="box3/:year/dossier" element={<DossierPage />} />
        <Route path="transactions" element={<TransactionsPage />} />
        <Route path="transactions/import" element={<ImportPage />} />
        <Route path="metals" element={<MetalsPage />} />
        <Route path="metals/inventory" element={<InventoryPage />} />
        <Route path="accounts" element={<AccountsPage />} />
        <Route path="household" element={<HouseholdPage />} />
        <Route path="start" element={<StartPage />} />
        <Route path="connections" element={<ConnectionsPage />} />
        <Route path="wallets" element={<WalletsPage />} />
        <Route path="assets" element={<AssetsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="activity" element={<ActivityPage />} />
        <Route path="attention" element={<AttentionPage />} />
        <Route path="network" element={<NetworkPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export function Login({ setup, needsCode: needsSetupCode }: { setup: boolean; needsCode: boolean }) {
  const qc = useQueryClient();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  // The one-time code a fresh install prints in its log.
  const [setupCode, setSetupCode] = useState("");
  // Asked for after the password when two-step verification is on.
  const [code, setCode] = useState("");
  const [needsCode, setNeedsCode] = useState(false);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);
  // The field an error is about: marked invalid, and it gets the focus.
  type FieldName = "username" | "password" | "confirm" | "setupCode" | "code";
  const [invalid, setInvalid] = useState<FieldName | null>(null);
  const fields = {
    username: useRef<HTMLInputElement>(null),
    password: useRef<HTMLInputElement>(null),
    confirm: useRef<HTMLInputElement>(null),
    setupCode: useRef<HTMLInputElement>(null),
    code: useRef<HTMLInputElement>(null),
  };
  const fail = (message: string, field: FieldName | null) => {
    setError(message);
    setInvalid(field);
    if (field) fields[field].current?.focus();
  };
  // From the server's answer: a field it names, a wrong setup code, or a wrong password.
  const fieldOf = (err: unknown): FieldName | null => {
    if (!(err instanceof ApiError)) return null;
    const named = err.issues?.[0]?.path[0];
    if (named === "username" || named === "password" || named === "setupCode") return named;
    if (setup && err.status === 403) return "setupCode";
    if (!setup && err.status === 401) return "password";
    return null;
  };

  const action = setup
    ? { idle: t("Create account"), busy: t("Creating account…") }
    : { idle: t("Sign in"), busy: t("Signing in…") };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(undefined);
    setInvalid(null);
    if (setup && password !== confirm) return fail(t("Passwords do not match"), "confirm");
    setBusy(true);
    try {
      // A field left undefined isn't sent: JSON leaves it out.
      const { user } = setup
        ? await post<SignedIn, SetupBody>("/api/auth/setup", {
            username,
            password,
            setupCode: needsSetupCode ? setupCode : undefined,
          })
        : await post<SignedIn, LoginBody>("/api/auth/login", {
            username,
            password,
            code: needsCode ? code : undefined,
          });
      switchSession(qc, user);
    } catch (err) {
      if (err instanceof ApiError && err.data?.needsCode) {
        // The first time it's a question, not an error.
        if (needsCode) fail(err.message, "code");
        setNeedsCode(true);
        setCode("");
        return;
      }
      fail((err as Error).message, fieldOf(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <form onSubmit={submit} aria-busy={busy} className="w-full max-w-sm rounded-xl border border-line bg-surface p-6">
        <div className="mb-6 flex flex-col items-center text-center">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" className="size-14" />
          <div className="mt-3 text-xl font-semibold tracking-tight">Box3balans</div>
          <div className="text-sm text-muted">{t("Your box 3, in balance")}</div>
        </div>
        <h1 className="text-lg font-semibold">{setup ? t("Welcome: create your account") : t("Sign in")}</h1>
        <p className="mt-1 text-sm text-ink-2">
          {setup
            ? t("Box3balans has a single user. Choose a strong password (12 or more characters).")
            : t("Your investments and box 3, on your own server.")}
        </p>
        <div className="mt-5 flex flex-col gap-3">
          <Field label={t("Username")}>
            {(id) => (
              <Input
                id={id}
                autoComplete="username"
                ref={fields.username}
                aria-invalid={invalid === "username" || undefined}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
              />
            )}
          </Field>
          <Field label={t("Password")}>
            {(id) => (
              <Input
                id={id}
                type="password"
                autoComplete={setup ? "new-password" : "current-password"}
                ref={fields.password}
                aria-invalid={invalid === "password" || undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={setup ? 12 : 1}
              />
            )}
          </Field>
          {setup && (
            <Field label={t("Confirm password")}>
              {(id) => (
                <Input
                  id={id}
                  type="password"
                  autoComplete="new-password"
                  ref={fields.confirm}
                  aria-invalid={invalid === "confirm" || undefined}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  required
                />
              )}
            </Field>
          )}
          {setup && needsSetupCode && (
            <Field
              label={t("Setup code")}
              hint={t(
                "Box3balans printed it in its log when it started: docker compose logs app, or the log of the container on your NAS.",
              )}
            >
              {(id) => (
                <Input
                  id={id}
                  autoComplete="off"
                  spellCheck={false}
                  ref={fields.setupCode}
                  aria-invalid={invalid === "setupCode" || undefined}
                  value={setupCode}
                  onChange={(e) => setSetupCode(e.target.value)}
                  required
                />
              )}
            </Field>
          )}
          {needsCode && (
            <Field
              label={t("Code from your authenticator app")}
              hint={t("Or one of your recovery codes, if you don't have your phone.")}
            >
              {(id) => (
                <Input
                  id={id}
                  autoComplete="one-time-code"
                  ref={fields.code}
                  aria-invalid={invalid === "code" || undefined}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                  autoFocus
                />
              )}
            </Field>
          )}
          {error && <Alert tone="danger">{error}</Alert>}
          <Button type="submit" variant="primary" busy={busy}>
            {busy ? action.busy : action.idle}
          </Button>
        </div>
      </form>
    </main>
  );
}
