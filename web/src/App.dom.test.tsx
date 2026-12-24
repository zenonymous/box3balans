// @vitest-environment happy-dom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AuthGate } from "./App";
import type { AuthState, LoginBody, SignedIn } from "./api";
import { fakeDemoApi, reply } from "./test/api";
import demo from "./test/demo.fixture.json";

/** Creating the first account (with the setup code from the log) and signing in, with two-step verification. */
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function show(routes: Record<string, unknown>) {
  const api = fakeDemoApi(demo, routes);
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <MemoryRouter>
        <AuthGate />
      </MemoryRouter>
    </QueryClientProvider>,
  );
  return api;
}

const sent = (api: ReturnType<typeof show>, url: string) =>
  api.requests.filter((r) => r.method === "POST" && r.url === url).map((r) => r.body);
const fill = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const signedIn: SignedIn = { user: { id: 1, username: "sanne" } };
/** The first start: no user yet, and creating one takes the setup code from the log. */
const firstStart: AuthState = { needsSetup: true, needsSetupCode: true, user: null, language: "nl", demo: false };
/** There is a user, and no one is signed in. */
const signedOut: AuthState = { ...firstStart, needsSetup: false, needsSetupCode: false };

describe("first start and signing in", () => {
  // Vitest's default of five seconds per test is too short on a busy machine, with all tests running:
  // the wait for the overview at the end alone can take that long.
  it("creates the first account only with matching passwords and the setup code", { timeout: 20_000 }, async () => {
    const api = show({
      "GET /api/auth/state": firstStart,
      "POST /api/auth/setup": signedIn,
    });
    expect(await screen.findByRole("heading", { name: "Welkom: maak je account aan" })).toBeTruthy();
    // Where to find the setup code is read out with the field.
    const described = screen.getByLabelText("Setupcode").getAttribute("aria-describedby");
    expect(document.getElementById(described ?? "")?.textContent).toMatch(/^Box3balans zette hem bij het starten/);
    fill("Gebruikersnaam", "sanne");
    fill("Wachtwoord", "correct horse battery");
    fill("Herhaal wachtwoord", "correct horse batery");
    fill("Setupcode", "K7QX2-MPF9R");
    fireEvent.click(screen.getByRole("button", { name: "Account aanmaken" }));
    expect(await screen.findByText("De wachtwoorden zijn niet gelijk")).toBeTruthy();
    expect(sent(api, "/api/auth/setup")).toEqual([]);

    fill("Herhaal wachtwoord", "correct horse battery");
    fireEvent.click(screen.getByRole("button", { name: "Account aanmaken" }));
    await waitFor(() =>
      expect(sent(api, "/api/auth/setup")).toEqual([
        { username: "sanne", password: "correct horse battery", setupCode: "K7QX2-MPF9R" },
      ]),
    );
    // Signed in: the app opens on the overview. Its page loads lazily, and the first import of it in a
    // busy test run can take several seconds.
    expect(await screen.findByRole("heading", { level: 1, name: "Overzicht" }, { timeout: 15_000 })).toBeTruthy();
  });

  it("says what the server found wrong, without its field names, and announces it", async () => {
    let answer!: (r: Response) => void;
    show({
      "GET /api/auth/state": firstStart,
      "POST /api/auth/setup": reply<SignedIn>(() => new Promise<Response>((r) => (answer = r))),
    });
    await screen.findByLabelText("Gebruikersnaam");
    fill("Gebruikersnaam", "sanne");
    fill("Wachtwoord", "correct horse battery");
    fill("Herhaal wachtwoord", "correct horse battery");
    fill("Setupcode", "K7QX2-MPF9R");
    fireEvent.click(screen.getByRole("button", { name: "Account aanmaken" }));
    // While it waits, the button still says what it does.
    expect(await screen.findByRole("button", { name: "Account aanmaken…" })).toBeTruthy();
    answer(
      Response.json(
        {
          error: "Ongeldige invoer",
          issues: [{ path: ["username"], message: "Een gebruikersnaam heeft hoogstens 64 tekens" }],
        },
        { status: 400 },
      ),
    );
    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toMatch(/^\W*Een gebruikersnaam heeft hoogstens 64 tekens$/);
    // The field it's about is marked and gets the focus.
    const username = screen.getByLabelText("Gebruikersnaam");
    expect(username.getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(username);
  });

  it("asks for the authenticator code when the account has two-step verification", async () => {
    let attempts = 0;
    const api = show({
      "GET /api/auth/state": signedOut,
      "POST /api/auth/login": reply<SignedIn, LoginBody>((body) => {
        attempts++;
        return body.code ? signedIn : Response.json({ error: "Code nodig", needsCode: true }, { status: 401 });
      }),
    });
    await screen.findByLabelText("Gebruikersnaam");
    fill("Gebruikersnaam", "sanne");
    fill("Wachtwoord", "correct horse battery");
    fireEvent.click(screen.getByRole("button", { name: "Inloggen" }));
    const code = await screen.findByLabelText("Code uit je authenticator-app");
    // A recovery code has letters too: no number keypad on a phone.
    expect(code.getAttribute("inputmode")).not.toBe("numeric");
    fireEvent.change(code, { target: { value: "123456" } });
    fireEvent.click(screen.getByRole("button", { name: "Inloggen" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Overzicht" })).toBeTruthy();
    expect(attempts).toBe(2);
    expect(sent(api, "/api/auth/login")[1]).toEqual({
      username: "sanne",
      password: "correct horse battery",
      code: "123456",
    });
  });

  it("goes back to the sign-in screen when the session has ended", async () => {
    // Signed in (the demo household), until a request finds the session gone.
    show({ "GET /api/version": () => Response.json({ error: "Niet ingelogd" }, { status: 401 }) });
    expect(await screen.findByRole("heading", { level: 1, name: "Inloggen" })).toBeTruthy();
    expect(screen.getByLabelText("Gebruikersnaam")).toBeTruthy();
  });
});
