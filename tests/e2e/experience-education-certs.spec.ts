import { test, expect } from "@playwright/test";
import { certifications, education, experience, PLACEHOLDER } from "../../config/site";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ir-booted", "1"));
});

test("experience shows the internship as a commit and expands its details", async ({ page }) => {
  const job = experience[0];
  await page.goto("/#experience");
  const s = page.locator("#experience");
  await expect(s).toContainText(job.role);
  await expect(s).toContainText(job.org);
  await expect(s).toContainText("HEAD");
  const btn = s.getByRole("button", { name: "responsibilities" });
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  if (job.responsibilities === PLACEHOLDER) await expect(s).toContainText("placeholder: add real internship responsibilities");
  else await expect(s).toContainText(job.responsibilities[0]);
});

test("education panel shows the real values", async ({ page }) => {
  await page.goto("/#education");
  const s = page.locator("#education");
  await expect(s).toContainText(education.college);
  await expect(s).toContainText('"cgpa"');
  await expect(s.getByLabel(education.cgpa)).toBeVisible();
  await expect(s).toContainText(education.cgpaNote);
});

test("cgpa is shown immediately under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#education");
  await expect(page.locator(`#education [aria-label='${education.cgpa}'] [aria-hidden='true']`)).toHaveText(education.cgpa, { timeout: 3_000 });
});

test("certificate cards expand and never invent details", async ({ page }) => {
  await page.goto("/#certifications");
  const cards = page.locator("#certifications article");
  await expect(cards).toHaveCount(certifications.length);
  await expect(cards.first()).toContainText(certifications[0].category);
  const btn = cards.first().getByRole("button", { name: "details" });
  await btn.click();
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(cards.first()).toContainText("issuer:");
});

test("no horizontal overflow across these sections", async ({ page }) => {
  for (const id of ["experience", "education", "certifications"]) {
    await page.goto(`/#${id}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
  }
});
