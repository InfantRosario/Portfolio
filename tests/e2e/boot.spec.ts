import { test, expect } from "@playwright/test";

test("boot screen plays on first visit and any key skips it", async ({ page }) => {
  await page.goto("/");
  const boot = page.getByRole("status", { name: /starting workspace/i });
  await expect(boot).toBeVisible();
  await page.keyboard.press("Space");
  await expect(boot).toBeHidden();
});

test("boot screen is skipped under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("status", { name: /starting workspace/i })).toBeHidden();
});
