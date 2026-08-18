import { chromium } from "@playwright/test";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
await page.goto("http://127.0.0.1:3118/", { waitUntil: "networkidle" });
await page.evaluate(async () => {
  await document.fonts.ready;
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
});
await page.locator(".console-frame").screenshot({
  path: "/Users/askhatsoltanov/output_to_user/skillonomia/site-v1/console-final-1440.png",
  animations: "disabled",
});

await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://127.0.0.1:3118/", { waitUntil: "networkidle" });
await page.evaluate(async () => {
  await document.fonts.ready;
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  const skipLink = document.querySelector(".skip-link");
  if (skipLink instanceof HTMLElement) skipLink.style.display = "none";
});
await page.locator(".console-frame").screenshot({
  path: "/Users/askhatsoltanov/output_to_user/skillonomia/site-v1/console-final-mobile-390.png",
  animations: "disabled",
});

await browser.close();
