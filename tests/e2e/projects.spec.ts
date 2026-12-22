import { test, expect } from "@playwright/test";
import { projects, PLACEHOLDER, PRIVATE } from "../../config/site";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ir-booted", "1"));
});

const opener = (page: import("@playwright/test").Page, name: string) =>
  page.getByRole("button", { name: new RegExp(name) }).first();

test("shows every project from config", async ({ page }) => {
  await page.goto("/#projects");
  const cards = page.locator("#projects article");
  await expect(cards).toHaveCount(projects.length);
  for (const [i, p] of projects.entries()) await expect(cards.nth(i)).toContainText(p.name);
});

test("opens a project with honest links/features, then Escape restores focus", async ({ page }) => {
  const p = projects[0];
  await page.goto("/#projects");
  const btn = opener(page, p.name);
  await btn.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: p.name })).toBeVisible();

  if (p.github === PLACEHOLDER) await expect(dialog.getByRole("button", { name: /GitHub/ })).toHaveAttribute("aria-disabled", "true");
  else if (p.github === PRIVATE) await expect(dialog).toContainText("private repository");
  else await expect(dialog.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", p.github);

  if (p.demo === PLACEHOLDER) await expect(dialog.getByRole("button", { name: /Live demo/ })).toHaveAttribute("aria-disabled", "true");
  else await expect(dialog.getByRole("link", { name: /Live demo/ })).toHaveAttribute("href", p.demo);

  if (p.features === PLACEHOLDER) await expect(dialog).toContainText("placeholder: add real features");
  else await expect(dialog).toContainText(p.features[0]);

  expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(btn).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
});

test("switches projects with tabs and arrow keys", async ({ page }) => {
  await page.goto("/#projects");
  await opener(page, projects[0].name).click();
  const dialog = page.getByRole("dialog");
  const second = dialog.getByRole("tab", { name: projects[1].file });
  await second.click();
  await expect(dialog.getByRole("heading", { name: projects[1].name })).toBeVisible();
  await second.press("ArrowRight");
  await expect(dialog.getByRole("heading", { name: projects[2 % projects.length].name })).toBeVisible();
});

test("focus stays inside the open dialog", async ({ page }) => {
  await page.goto("/#projects");
  await opener(page, projects[projects.length - 1].name).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  }
});

test("dialog does not overflow horizontally", async ({ page }) => {
  await page.goto("/#projects");
  await opener(page, projects[1].name).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
});
