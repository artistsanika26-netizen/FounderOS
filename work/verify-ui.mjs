import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("C:/Users/artis/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/.pnpm/playwright@1.60.0/node_modules/playwright");

const baseUrl = "http://localhost:3000";
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });

const checks = [];

async function checkPage(url, viewport, screenshotName) {
  await page.setViewportSize(viewport);
  await page.goto(url, { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join("work", screenshotName), fullPage: true });
  const title = await page.locator("h1").first().textContent();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  checks.push({ url, viewport, title, overflow });
}

await checkPage(baseUrl, { width: 1440, height: 1100 }, "landing-desktop.png");

const canvasSignal = await page.evaluate(() => {
  const canvas = document.querySelector("canvas");
  if (!canvas) return { present: false, alpha: 0 };
  const context = canvas.getContext("2d");
  if (!context) return { present: true, alpha: 0 };
  const image = context.getImageData(Math.floor(canvas.width / 2), Math.floor(canvas.height / 2), 1, 1).data;
  return { present: true, alpha: image[3] };
});

await checkPage(`${baseUrl}/idea`, { width: 390, height: 844 }, "idea-mobile.png");
await page.getByLabel("Describe your startup idea").fill("AI-powered attendance system for colleges.");
await page.getByRole("button", { name: /Generate Startup Plan/i }).click();
await page.waitForURL("**/analyst");
await page.screenshot({ path: path.join("work", "analyst-after-submit-mobile.png"), fullPage: true });

await checkPage(`${baseUrl}/dashboard`, { width: 1280, height: 900 }, "dashboard-desktop.png");

await browser.close();

console.log(JSON.stringify({ checks, canvasSignal }, null, 2));
