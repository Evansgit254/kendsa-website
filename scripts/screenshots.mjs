// Saves full-page screenshots for review, into the gitignored screenshots/
// folder. The site must already be running:
//
//   npm run build && npm run start -- --port 3100
//   node scripts/screenshots.mjs                  Home and Services, 390px and 1440px, both themes
//   node scripts/screenshots.mjs /about /contact  other pages
//
// Options, as environment variables:
//   BASE_URL  where the site is running   (default http://localhost:3100)
//   WIDTHS    comma-separated widths      (default 390,1440)
//   THEMES    light, dark or both         (default light,dark)

import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const baseURL = process.env.BASE_URL ?? "http://localhost:3100";
const widths = (process.env.WIDTHS ?? "390,1440").split(",").map(Number);
const themes = (process.env.THEMES ?? "light,dark").split(",");
const routes = process.argv.slice(2);
if (routes.length === 0) routes.push("/", "/services");

const outDir = fileURLToPath(new URL("../screenshots/", import.meta.url));
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
for (const theme of themes) {
  for (const width of widths) {
    const context = await browser.newContext({
      baseURL,
      viewport: { width, height: 900 },
      // The site follows the device setting on a first visit.
      colorScheme: theme,
    });
    const page = await context.newPage();
    for (const route of routes) {
      await page.goto(route, { waitUntil: "networkidle" });
      // Scroll to the foot and back, so images further down the page load.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState("networkidle");
      const name =
        route === "/"
          ? "home"
          : route.replace(/^\//, "").replace(/[^\w-]+/g, "-");
      const file = `${outDir}${name}-${width}-${theme}.png`;
      await page.screenshot({ path: file, fullPage: true });
      console.log(file);
    }
    await context.close();
  }
}
await browser.close();
