import puppeteer from "puppeteer-core";
import { existsSync } from "node:fs";
const exe = ["C:/Program Files/Google/Chrome/Application/chrome.exe"].find(existsSync);
const URL = process.argv[2] || "http://localhost:4321/";
const width = Number(process.argv[3] || 390);

const browser = await puppeteer.launch({ executablePath: exe, headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width, height: 800, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: "networkidle0" });

const info = await page.evaluate((vw) => {
  const docW = document.documentElement.scrollWidth;
  const offenders = [];
  document.querySelectorAll("*").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 || r.width > vw + 1) {
      offenders.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.getAttribute("class") || "").slice(0, 70),
        right: Math.round(r.right),
        width: Math.round(r.width),
      });
    }
  });
  // keep the widest 12
  offenders.sort((a, b) => b.right - a.right);
  return { vw, docW, count: offenders.length, top: offenders.slice(0, 12) };
}, width);

console.log("viewport:", info.vw, "documentScrollWidth:", info.docW);
console.log("offenders:", info.count);
for (const o of info.top) console.log(`  <${o.tag}> right=${o.right} w=${o.width}  ${o.cls}`);
await browser.close();
