import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const CHROME_CANDIDATES = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
];
import { existsSync } from "node:fs";
const exe = CHROME_CANDIDATES.find(existsSync);

const URL = process.argv[2] || "http://localhost:4322/";
const OUT = "C:/Users/leona/AppData/Local/Temp/prefab-shots";
mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({ executablePath: exe, headless: "new", args: ["--no-sandbox"] });

async function shoot(name, width, height) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 60000 });
  // force any scroll-reveal visible for the capture
  await page.addStyleTag({ content: ".reveal{opacity:1!important;transform:none!important}" });
  // trigger lazy images + observers by scrolling through
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 300));
  });
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  console.log(`saved ${OUT}/${name}.png`);
  await page.close();
}

await shoot("full-desktop", 1440, 900);
await shoot("full-mobile", 390, 800);
await browser.close();
