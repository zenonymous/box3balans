// A short recording of the demo (made-up data): the overview, box 3 with the tegenbewijs comparison,
// and the results. Writes a GIF for the README and an MP4 for the landing page.
//
//   npm run demo-video                      docs/images/demo.gif
//   npm run demo-video -- site <folder>     also <folder>/img/demo.mp4 and demo-poster.webp
//
// Needs ffmpeg and a Chrome-like browser (CHROME_PATH). Take released recordings from the online
// demo (BASE_URL=https://box3balans.nl/demo), so they show the version number instead of "dev".
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const BASE = process.env.BASE_URL ?? "http://localhost:8082";
const [mode, siteDir] = process.argv.slice(2);
if (mode === "site" && !siteDir) throw new Error("Usage: demo-video.js site <folder with the landing page>");
const WIDTH = 1280;
const HEIGHT = 800;

const CANDIDATES = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
];
const browserPath = process.env.CHROME_PATH ?? CANDIDATES.find((p) => fs.existsSync(p));
if (!browserPath) throw new Error("No Chrome-like browser found; set CHROME_PATH");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR ?? "/tmp", "box3balans-video-"));
const framesDir = path.join(tmp, "frames");
fs.mkdirSync(framesDir);

const browser = await puppeteer.launch({
  executablePath: browserPath,
  headless: true,
  // A throwaway profile, so the browser's own profile is never touched.
  userDataDir: path.join(tmp, "profile"),
  args: ["--no-first-run", "--no-default-browser-check", "--disable-extensions", "--hide-scrollbars"],
});

/** Grabs frames as fast as the browser gives them, with the time each one was taken. */
function recorder(page) {
  const frames = [];
  let on = true;
  const done = (async () => {
    while (on) {
      const file = path.join(framesDir, `${String(frames.length).padStart(5, "0")}.jpg`);
      await page.screenshot({ path: file, type: "jpeg", quality: 90 });
      frames.push({ file, at: Date.now() });
    }
  })();
  return {
    stop: async () => {
      on = false;
      await done;
      return frames;
    },
  };
}

// A drawn cursor: headless screenshots don't show the real one.
const CURSOR = `
  if (!document.getElementById("demo-cursor")) {
    const c = document.createElement("div");
    c.id = "demo-cursor";
    c.innerHTML = '<svg width="22" height="28" viewBox="0 0 22 28"><path d="M2 2v21l5.5-5 3.6 8 3.4-1.5-3.6-7.8H18z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: "fixed", left: "${WIDTH * 0.62}px", top: "${HEIGHT * 0.55}px", zIndex: 2147483647,
      pointerEvents: "none", transition: "left .9s ease-in-out, top .9s ease-in-out, transform .12s" });
    document.documentElement.appendChild(c);
  }`;

/** Moves the drawn cursor to the element and clicks it. */
async function clickOn(page, selector, text) {
  const box = await page.evaluate(
    (selector, text) => {
      const el = [...document.querySelectorAll(selector)].find(
        (e) => e.offsetParent !== null && (!text || e.textContent?.trim().endsWith(text)),
      );
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const c = document.getElementById("demo-cursor");
      c.style.left = `${r.left + Math.min(r.width / 2, 40)}px`;
      c.style.top = `${r.top + r.height / 2}px`;
      return { x: r.left + Math.min(r.width / 2, 40), y: r.top + r.height / 2 };
    },
    selector,
    text,
  );
  if (!box) throw new Error(`Not found: ${selector} ${text ?? ""}`);
  await sleep(1100);
  await page.evaluate(() => (document.getElementById("demo-cursor").style.transform = "scale(.85)"));
  await sleep(150);
  await page.evaluate(() => (document.getElementById("demo-cursor").style.transform = ""));
  await page.mouse.click(box.x, box.y);
}

/** Scrolls smoothly so the heading with this text is near the top, and waits until it's there. */
async function scrollToHeading(page, text) {
  await page.evaluate((text) => {
    const h = [...document.querySelectorAll("h1,h2,h3")].find((e) => e.textContent?.includes(text));
    if (!h) throw new Error(`No heading: ${text}`);
    window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - 24, behavior: "smooth" });
  }, text);
  await sleep(1400);
}

let frames;
try {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
  await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle0", timeout: 30_000 });
  await sleep(1500); // chart animations
  // The landing page shows the first frame until the video plays.
  if (mode === "site")
    await page.screenshot({ path: path.resolve(siteDir, "img/demo-poster.webp"), type: "webp", quality: 80 });
  await page.evaluate(CURSOR);

  const rec = recorder(page);
  await sleep(2500);
  await page.evaluate(() => window.scrollTo({ top: 420, behavior: "smooth" }));
  await sleep(2200);
  await clickOn(page, "nav a", "Box 3");
  await sleep(2200);
  await scrollToHeading(page, "Berekening");
  await sleep(2200);
  await scrollToHeading(page, "Werkelijk rendement");
  await sleep(2800);
  await clickOn(page, "nav a", "Resultaat");
  await sleep(3200);
  frames = await rec.stop();
} finally {
  await browser.close();
}

// Each frame shown until the next one was taken; ffmpeg's concat list carries those durations.
const list = path.join(tmp, "frames.txt");
fs.writeFileSync(
  list,
  frames
    .map((f, i) => `file '${f.file}'\nduration ${(((frames[i + 1]?.at ?? f.at + 100) - f.at) / 1000).toFixed(3)}`)
    .join("\n") + `\nfile '${frames.at(-1).file}'\n`,
);
const ffmpeg = (...args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: "inherit" });
const save = (file) =>
  console.log(`${path.relative(process.cwd(), file)}  ${Math.round(fs.statSync(file).size / 1024)} KB`);
const input = ["-f", "concat", "-safe", "0", "-i", list];

// README: 800 px wide at 12 frames a second, one palette for the whole clip.
const gif = path.resolve(import.meta.dirname, "../docs/images/demo.gif");
ffmpeg(
  ...input,
  "-vf",
  "fps=12,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle",
  gif,
);
save(gif);

if (mode === "site") {
  const img = path.resolve(siteDir, "img");
  const mp4 = path.join(img, "demo.mp4");
  ffmpeg(
    ...input,
    "-vf",
    "fps=30,format=yuv420p",
    "-c:v",
    "libx264",
    "-crf",
    "26",
    "-preset",
    "slow",
    "-movflags",
    "+faststart",
    "-an",
    mp4,
  );
  save(mp4);
  save(path.join(img, "demo-poster.webp"));
}
fs.rmSync(tmp, { recursive: true, force: true });
