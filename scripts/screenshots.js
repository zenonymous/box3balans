// Screenshots from the demo (made-up data), in light and dark.
//
//   npm run demo            (in another terminal; needs `npm run build -w web` first)
//   npm run screenshots                     README: WebP files in docs/images/
//   npm run screenshots -- site <folder>    landing page: <folder>/img/ (a checkout of gh-pages)
//
// Needs Chrome, Chromium, Brave or Edge; set CHROME_PATH if it isn't found. BASE_URL points
// elsewhere (default http://localhost:8082). Take released screenshots from the online demo
// (BASE_URL=https://box3balans.nl/demo), so they show the version number instead of "dev".
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const BASE = process.env.BASE_URL ?? "http://localhost:8082";
const [mode, siteDir] = process.argv.slice(2);
if (mode === "site" && !siteDir) throw new Error("Usage: screenshots.js site <folder with the landing page>");
const OUT = mode === "site" ? path.resolve(siteDir, "img") : path.resolve(import.meta.dirname, "../docs/images");
// Each page: its path, the height of the view, and optionally a heading to scroll to the top.
const SHOTS = [
  { name: "overzicht", path: "/", height: 840 },
  { name: "box3", path: "/box3?year=2025", height: 1040, scrollTo: "Berekening 2025" },
  { name: "aangifte", path: "/box3/aangifte?year=2025", height: 840 },
  { name: "edelmetaal", path: "/metals", height: 910 },
];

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
const browserPath = process.env.CHROME_PATH ?? CANDIDATES.find((p) => fs.existsSync(p));
if (!browserPath) throw new Error("No Chrome-like browser found; set CHROME_PATH");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

fs.mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  // A throwaway profile, so the browser's own profile is never touched.
  userDataDir: fs.mkdtempSync(path.join(process.env.TMPDIR ?? "/tmp", "box3balans-shots-")),
  args: ["--no-first-run", "--no-default-browser-check", "--disable-extensions", "--hide-scrollbars"],
});
const settle = async () => {
  await sleep(1500); // chart animations
};
const save = (file) =>
  console.log(`${path.relative(process.cwd(), file)}  ${Math.round(fs.statSync(file).size / 1024)} KB`);

/** The README's pages, light and dark. */
async function readme(page) {
  for (const theme of ["light", "dark"]) {
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
    for (const s of SHOTS) {
      // 1280 px wide at 1.25×: 1600 px images, sharp at the README's width on high-density screens.
      await page.setViewport({ width: 1280, height: s.height, deviceScaleFactor: 1.25 });
      await page.goto(BASE + s.path, { waitUntil: "networkidle0", timeout: 30_000 });
      await settle();
      if (s.scrollTo) {
        await page.evaluate((text) => {
          const title = [...document.querySelectorAll("h1,h2,h3,[class*=font-semibold]")].find((e) =>
            e.textContent?.includes(text),
          );
          title?.closest("section,div")?.scrollIntoView({ block: "start" });
          window.scrollBy(0, -16);
        }, s.scrollTo);
        await sleep(500);
      }
      const file = path.join(OUT, `${s.name}-${theme}.webp`);
      await page.screenshot({ path: file, type: "webp", quality: 80 });
      save(file);
    }
  }
}

/**
 * The landing page's images: the overview at desktop size (1600 × 1050) and at phone width
 * (780 × 1440), light and dark, and the link preview (og.jpg, 1200 × 630) built from the light one.
 */
async function site(page) {
  for (const theme of ["light", "dark"]) {
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
    await page.setViewport({ width: 1280, height: 840, deviceScaleFactor: 1.25 });
    await page.goto(BASE + "/", { waitUntil: "networkidle0", timeout: 30_000 });
    await settle();
    const desktop = path.join(OUT, `overzicht-${theme}.webp`);
    await page.screenshot({ path: desktop, type: "webp", quality: 80 });
    save(desktop);
    await page.setViewport({ width: 390, height: 720, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await page.goto(BASE + "/", { waitUntil: "networkidle0", timeout: 30_000 });
    await settle();
    const phone = path.join(OUT, `overzicht-mobiel-${theme}.webp`);
    await page.screenshot({ path: phone, type: "webp", quality: 80 });
    save(phone);
  }

  // The link preview: name and tagline on the left, the light overview cut off on the right.
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
  await page.setViewport({ width: 1280, height: 840, deviceScaleFactor: 1 });
  await page.goto(BASE + "/", { waitUntil: "networkidle0", timeout: 30_000 });
  await settle();
  const shot = Buffer.from(await page.screenshot({ type: "png" })).toString("base64");
  const icon = fs.readFileSync(path.resolve(siteDir, "favicon.svg")).toString("base64");
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1, isMobile: false, hasTouch: false });
  await page.setContent(`<!doctype html><html><body style="margin:0;width:1200px;height:630px;overflow:hidden;
    background:#f7f7f5;font-family:-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f1f1f">
    <div style="position:absolute;left:72px;top:92px;width:520px">
      <img src="data:image/svg+xml;base64,${icon}" width="89" height="89" style="border-radius:20px">
      <div style="font-size:64px;font-weight:700;margin-top:22px;letter-spacing:-1px">Box3balans</div>
      <div style="font-size:31px;font-weight:600;color:#4a4a4a;margin-top:26px;line-height:1.3">
        Je box 3 en je beleggingen zelf bijhouden</div>
    </div>
    <div style="position:absolute;left:72px;bottom:56px;font-size:21px;color:#5c5c5c">
      Gratis en open source · <b style="color:#1f6fc5">box3balans.nl</b></div>
    <img src="data:image/png;base64,${shot}" style="position:absolute;left:643px;top:98px;width:820px;
      border-radius:12px;border:1px solid #e2e2dc;box-shadow:0 10px 40px rgba(0,0,0,.12)">
  </body></html>`);
  await sleep(300);
  const og = path.join(OUT, "og.jpg");
  await page.screenshot({ path: og, type: "jpeg", quality: 85 });
  save(og);
}

try {
  const page = await browser.newPage();
  await (mode === "site" ? site(page) : readme(page));
} finally {
  await browser.close();
}
