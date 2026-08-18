import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const evidenceDir =
  process.env.SKILLONOMIA_EVIDENCE_DIR ?? path.join(process.cwd(), "test-results", "evidence");
const viewports = [
  { name: "mobile-360", width: 360, height: 800 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1280", width: 1280, height: 720 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "desktop-1920", width: 1920, height: 1080 },
];

test.beforeAll(async () => {
  await mkdir(evidenceDir, { recursive: true });
});

test("captures review evidence for the three narrative states", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.screenshot({
    path: path.join(evidenceDir, "hero-1440.png"),
    animations: "disabled",
  });

  await page.evaluate(() => {
    const scene = document.querySelector<HTMLElement>("#capability");
    if (!scene) throw new Error("Narrative scene missing");
    const range = scene.offsetHeight - window.innerHeight;
    window.scrollTo({ top: scene.offsetTop + range * 0.93, behavior: "instant" });
  });
  await page.waitForTimeout(800);
  await page.screenshot({
    path: path.join(evidenceDir, "mechanism-1440.png"),
    animations: "disabled",
  });

  await page.locator("#owner-console").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({
    path: path.join(evidenceDir, "console-1440.png"),
    animations: "disabled",
  });
  await page.locator(".console-frame").screenshot({
    path: path.join(evidenceDir, "console-only-1440.png"),
    animations: "disabled",
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.screenshot({
    path: path.join(evidenceDir, "hero-mobile-390.png"),
    animations: "disabled",
  });
  await page.locator("#owner-console").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({
    path: path.join(evidenceDir, "console-mobile-390.png"),
    animations: "disabled",
  });
  await page.locator(".console-frame").screenshot({
    path: path.join(evidenceDir, "console-only-mobile-390.png"),
    animations: "disabled",
  });
});

for (const viewport of viewports) {
  test(`renders without horizontal overflow at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /what if everything your best agent learned could travel/i,
      }),
    ).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 1);

    await page.screenshot({
      path: path.join(evidenceDir, `${viewport.name}.png`),
      fullPage: true,
      animations: "disabled",
    });
  });
}

test("has no serious or critical automated accessibility violations", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();

  const blocking = results.violations.filter(
    (violation) => violation.impact === "critical" || violation.impact === "serious",
  );
  expect(blocking).toEqual([]);
});

test("uses the approved dark operational console palette", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const consoleRegion = page.locator("#owner-console");
  await expect(consoleRegion).toHaveAttribute("data-theme", "dark-operational");

  const palette = await consoleRegion.evaluate((element) => ({
    canvas: getComputedStyle(element).backgroundColor,
    text: getComputedStyle(element).color,
  }));

  expect(palette.canvas).toBe("rgb(8, 11, 16)");
  expect(palette.text).toBe("rgb(241, 239, 233)");
});

test("keeps the portable capability label clear of the header action", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const action = await page.locator(".header-action").boundingBox();
  const label = await page.locator(".svg-label-active").boundingBox();

  expect(action).not.toBeNull();
  expect(label).not.toBeNull();

  const overlaps =
    action!.x < label!.x + label!.width &&
    action!.x + action!.width > label!.x &&
    action!.y < label!.y + label!.height &&
    action!.y + action!.height > label!.y;

  expect(overlaps).toBe(false);
});

test("reveals the control-loop mechanism at mid-scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => {
    const scene = document.querySelector<HTMLElement>("#capability");
    if (!scene) throw new Error("Narrative scene missing");
    const range = scene.offsetHeight - window.innerHeight;
    window.scrollTo({ top: scene.offsetTop + range * 0.72, behavior: "instant" });
  });
  await page.waitForTimeout(800);

  const mechanismOpacity = await page
    .locator("[data-scene='mechanism']")
    .evaluate((element) => Number.parseFloat(getComputedStyle(element).opacity));
  const visionOpacity = await page
    .locator("[data-scene='vision']")
    .evaluate((element) => Number.parseFloat(getComputedStyle(element).opacity));

  expect(mechanismOpacity).toBeGreaterThan(0.75);
  expect(visionOpacity).toBeLessThan(0.25);
});

test("respects reduced motion and keeps the narrative readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByTestId("capability-lifecycle")).toBeVisible();
  await expect(page.locator("#capability")).not.toHaveAttribute("data-motion", "ready");
});

test("publishes release documentation and crawler discovery endpoints", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /view source on github/i })).toHaveAttribute(
    "href",
    "https://github.com/skillonomia/skillonomia",
  );
  await expect(page.getByRole("link", { name: /skillonomia v1\.0\.0 release/i })).toHaveAttribute(
    "href",
    "https://github.com/skillonomia/skillonomia/releases/tag/v1.0.0",
  );
  await expect(page.getByRole("link", { name: /read full documentation/i })).toHaveAttribute("href", "/docs/");

  await page.goto("/docs/");
  await expect(page.getByRole("heading", { level: 1, name: "Skillonomia v1.0.0" })).toBeVisible();
  await expect(page.getByText(/self-hosted software, not a hosted registry service/i)).toBeVisible();

  const llms = await page.goto("/llms.txt");
  expect(await llms?.text()).toContain("https://github.com/skillonomia/skillonomia/releases/tag/v1.0.0");
  const robots = await page.goto("/robots.txt");
  expect(await robots?.text()).toContain("https://skillonomia.ai/sitemap.xml");
  const sitemap = await page.goto("/sitemap.xml");
  expect(await sitemap?.text()).toContain("https://skillonomia.ai/docs/");
});

for (const viewport of [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "desktop-1440", width: 1440, height: 900 },
]) {
  test(`keeps documentation readable and accessible at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/docs/");
    await page.evaluate(() => document.fonts.ready);

    await expect(page.getByRole("heading", { level: 1, name: "Skillonomia v1.0.0" })).toBeVisible();
    await expect(page.locator("#supported-platforms")).toBeAttached();

    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth + 1);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const blocking = results.violations.filter(
      (violation) => violation.impact === "critical" || violation.impact === "serious",
    );
    expect(blocking).toEqual([]);
  });
}
