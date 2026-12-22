import { test, expect } from "@playwright/test";
import { site } from "../../config/site";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ir-booted", "1"));
});

test("editor finishes typing the developer object", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('[data-typing="done"]')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator("pre.sr-only")).toContainText("Python Full Stack Developer");
});

test("terminal answers predefined commands, rejects the rest, and clears", async ({ page }) => {
  await page.goto("/");
  const input = page.getByLabel("Terminal command");
  const log = page.getByRole("log");
  await input.fill("skills");
  await input.press("Enter");
  await expect(log).toContainText("Flask");
  await input.fill("rm -rf /");
  await input.press("Enter");
  await expect(log).toContainText("command not found");
  await input.fill("clear");
  await input.press("Enter");
  await expect(log).not.toContainText("Flask");
});

test("terminal supports history and tab completion", async ({ page }) => {
  await page.goto("/");
  const input = page.getByLabel("Terminal command");
  await input.fill("about");
  await input.press("Enter");
  await input.press("ArrowUp");
  await expect(input).toHaveValue("about");
  await input.fill("pro");
  await input.press("Tab");
  await expect(input).toHaveValue("projects");
});

test("resume button matches the config", async ({ page }) => {
  await page.goto("/");
  if (site.resumeUrl === "PLACEHOLDER") {
    await expect(page.getByRole("button", { name: "download_resume()" })).toHaveAttribute("aria-disabled", "true");
    await expect(page.getByText("placeholder: add a PDF")).toBeVisible();
  } else {
    const link = page.getByRole("link", { name: "download_resume()" });
    await expect(link).toHaveAttribute("href", site.resumeUrl);
    await expect(link).toHaveAttribute("download", "");
  }
});

test("the resume file actually exists at the configured path", async ({ request }) => {
  test.skip(site.resumeUrl === "PLACEHOLDER", "no resume configured");
  const res = await request.get(site.resumeUrl);
  expect(res.status(), `Put the PDF at public${site.resumeUrl}`).toBe(200);
  expect(res.headers()["content-type"]).toContain("pdf");
});

test("explore-projects CTA jumps to projects", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "./explore-projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
});

test("headline keeps its text and reacts to the mouse on desktop", async ({ page, isMobile }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(site.tagline);
  test.skip(isMobile, "mouse effect is desktop only");
  const letter = page.locator("h1 [data-word] span").first();
  await expect(letter).toBeAttached();
  const box = await letter.boundingBox();
  await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2, { steps: 5 });
  const weight = () => letter.evaluate((el) => parseFloat((el.style.fontVariationSettings.match(/[\d.]+$/) ?? ["0"])[0]));
  await expect.poll(weight, { timeout: 5000 }).toBeGreaterThan(550);
});
