import { test, expect, type Page } from "@playwright/test";
import { site } from "../../config/site";

// BootScreen marks the page once React has mounted, so this waits for hydration before key presses.
const hydrated = (page: Page) => page.waitForFunction(() => document.documentElement.dataset.booted === "1");

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ir-booted", "1"));
});

test("skip link is the first tab stop and targets main", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute("href", "#main");
});

test("back-to-top appears after scrolling and returns to the top", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Back to top" })).toHaveCount(0);
  await page.evaluate(() => window.scrollTo(0, 3000));
  const btn = page.getByRole("button", { name: "Back to top" });
  await expect(btn).toBeVisible();
  await btn.click();
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBeLessThan(5);
});

test("mobile menu opens, lists every tab, and Escape closes it and restores focus", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const nav = page.getByRole("navigation", { name: "Mobile" });
  await expect(nav.getByRole("link")).toHaveCount(6);
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("custom cursor follows a mouse on desktop only", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop only");
  await page.goto("/");
  await page.mouse.move(300, 300);
  await expect(page.locator("[data-cursor]")).toBeAttached();
});

test("unknown routes show the terminal 404 with a way home", async ({ page }) => {
  const res = await page.goto("/definitely-missing");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("No such file or directory")).toBeVisible();
  await page.getByRole("link", { name: "cd ~" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("Konami code opens the easter egg and Escape closes it", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  for (const k of ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]) {
    await page.keyboard.press(k);
  }
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("ACCESS GRANTED");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("typing arrow keys inside the contact form does not trigger the easter egg", async ({ page }) => {
  await page.goto("/#contact");
  await hydrated(page);
  const msg = page.getByLabel("message", { exact: true });
  await msg.focus();
  for (const k of ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]) await msg.press(k);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("profile card shows the name first, then reveals the photo on hover or tap", async ({ page, isMobile }) => {
  test.skip(site.profileImage === "PLACEHOLDER", "no profile photo configured");
  await page.goto("/#about");
  const card = page.locator(".pixelated-image-card");
  await expect(card).toBeVisible();
  await expect(card.locator(".pixelated-image-card__default")).toContainText(site.nickname);
  await expect(card.locator(".pixelated-image-card__default")).toBeVisible();
  if (isMobile) await card.tap(); else await card.hover();
  await expect(card.locator(".pixelated-image-card__active")).toBeVisible({ timeout: 5000 });
  await expect(card.locator(".pixelated-image-card__default")).toBeHidden();
});

test("SEO endpoints respond", async ({ request }) => {
  const sm = await request.get("/sitemap.xml");
  expect(sm.status()).toBe(200);
  expect(await sm.text()).toContain("<urlset");
  const rb = await request.get("/robots.txt");
  expect(await rb.text()).toContain("Sitemap:");
  const og = await request.get("/opengraph-image");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/png");
});

test("page exposes canonical metadata and structured data", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  const ld = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(ld ?? "{}")["@type"]).toBe("Person");
  await expect(page.locator("h1")).toHaveCount(1);
});
