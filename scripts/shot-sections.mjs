import puppeteer from "puppeteer-core";
import { mkdirSync, existsSync } from "node:fs";

const exe = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].find(existsSync);

const URL = process.argv[2] || "http://localhost:4322/";
const width = Number(process.argv[3] || 1440);
const tag = process.argv[4] || "d";
const OUT = "C:/Users/leona/AppData/Local/Temp/prefab-shots";
mkdirSync(OUT, { recursive: true });

const sections = ["#top", "#despre", "#produse", "#garduri", "#pavaj", "#monumente", "#transport", "#de-ce-noi", "#galerie", "#incredere", "#contact"];

const browser = await puppeteer.launch({ executablePath: exe, headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width, height: 1000, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: "networkidle0", timeout: 60000 });
await page.addStyleTag({ content: ".reveal{opacity:1!important;transform:none!important}" });
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
    window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80));
  }
  window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 200));
});

for (const sel of sections) {
  const el = await page.$(sel);
  if (!el) { console.log("missing", sel); continue; }
  const name = `${tag}-${sel.replace("#", "")}`;
  await el.screenshot({ path: `${OUT}/${name}.png` });
  console.log("saved", name);
}
await browser.close();
