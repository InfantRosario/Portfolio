import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ir-booted", "1"));
});

test("navigation scrolls to the section (tabs on desktop, menu on mobile)", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: /projects/i }).click();
  } else {
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: /projects/i }).click();
  }
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeInViewport();
  if (!isMobile) await expect(page.locator('nav[aria-label="Primary"] a[aria-current="true"]')).toContainText("projects/");
});

test("no horizontal page overflow", async ({ page }) => {
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
});
