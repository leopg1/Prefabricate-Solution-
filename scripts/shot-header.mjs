import puppeteer from "puppeteer-core";
import { existsSync } from "node:fs";
const exe = ["C:/Program Files/Google/Chrome/Application/chrome.exe"].find(existsSync);
const URL = process.argv[2] || "http://localhost:4321/";
const OUT = "C:/Users/leona/AppData/Local/Temp/prefab-shots";
const b = await puppeteer.launch({ executablePath: exe, headless: "new" });

for (const [w, tag] of [[1440, "d"], [390, "m"]]) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: 760, deviceScaleFactor: 1 });
  await p.goto(URL, { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1100)); // let entrance animations finish
  await p.screenshot({ path: `${OUT}/hdr-top-${tag}.png` });
  await p.evaluate(() => window.scrollTo(0, 700));
  await new Promise((r) => setTimeout(r, 700));
  await p.screenshot({ path: `${OUT}/hdr-stuck-${tag}.png` });
  console.log("done", tag);
  await p.close();
}
await b.close();
