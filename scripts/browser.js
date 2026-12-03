// What the scripts that drive the demo in a browser share: finding a Chrome-like browser, starting
// it headless with a throwaway profile, and reporting the files they write.
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

/** The demo to open; BASE_URL points elsewhere, such as https://box3balans.nl/demo. */
export const BASE = process.env.BASE_URL ?? "http://localhost:8082";

const CANDIDATES = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** A new empty folder in the system's temporary folder; the caller removes it. */
export const tempDir = (name) => fs.mkdtempSync(path.join(process.env.TMPDIR ?? "/tmp", `box3balans-${name}-`));

/**
 * Starts the browser headless, with its profile in `profileDir`, so the browser's own profile is
 * never touched. Set CHROME_PATH if no browser is found.
 */
export function launchBrowser(profileDir) {
  const executablePath = process.env.CHROME_PATH ?? CANDIDATES.find((p) => fs.existsSync(p));
  if (!executablePath) throw new Error("No Chrome-like browser found; set CHROME_PATH");
  return puppeteer.launch({
    executablePath,
    headless: true,
    userDataDir: profileDir,
    args: ["--no-first-run", "--no-default-browser-check", "--disable-extensions", "--hide-scrollbars"],
  });
}

/** Prints a written file with its size. */
export const reportSaved = (file) =>
  console.log(`${path.relative(process.cwd(), file)}  ${Math.round(fs.statSync(file).size / 1024)} KB`);
