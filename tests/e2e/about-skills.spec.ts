import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ir-booted", "1"));
});

test("whoami panel types and prints its rows when scrolled into view", async ({ page }) => {
  await page.goto("/#about");
  await expect(page.locator("[data-whoami]")).toHaveAttribute("data-whoami", "done", { timeout: 10_000 });
  await expect(page.locator("#about dl")).toContainText("Loyola College, Chennai");
});

test("whoami completes immediately under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#about");
  await expect(page.locator("[data-whoami]")).toHaveAttribute("data-whoami", "done", { timeout: 3_000 });
});

test("journey lists the real milestones", async ({ page }) => {
  await page.goto("/#about");
  const j = page.locator("#about ol");
  await expect(j).toContainText("8Queens Software Technology Pvt. Ltd.");
  await expect(j.locator("li")).toHaveCount(4);
});

test("skills show all six groups, with no proficiency percentages", async ({ page }) => {
  await page.goto("/#skills");
  const s = page.locator("#skills");
  await expect(s.locator("article")).toHaveCount(6);
  await expect(s.getByText("FAISS")).toBeVisible();
  await expect(s).not.toContainText("%");
});

test("skills section has no horizontal overflow", async ({ page }) => {
  await page.goto("/#skills");
  const over = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(over).toBe(false);
});

test("about intro is written in the past tense", async ({ page }) => {
  await page.goto("/#about");
  await expect(page.locator("#about")).toContainText("I studied");
  await expect(page.locator("#about")).not.toContainText("I study ");
});
