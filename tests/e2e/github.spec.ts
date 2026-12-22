import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ir-booted", "1"));
  // The file tree is fetched from the browser, so it can be mocked deterministically.
  await page.route("https://api.github.com/repos/**/contents", (route) =>
    route.fulfill({
      json: [
        { name: "README.md", type: "file", html_url: "https://github.com/x/y/blob/main/README.md" },
        { name: "src", type: "dir", html_url: "https://github.com/x/y/tree/main/src" },
      ],
    }),
  );
});

test("lists repositories and loads the selected repo's files", async ({ page }) => {
  await page.goto("/#github");
  const s = page.locator("#github");
  const repos = s.getByRole("list", { name: "Repositories" }).getByRole("button");
  expect(await repos.count()).toBeGreaterThan(0);
  await expect(repos.first()).toHaveAttribute("aria-current", "true");
  await expect(s.getByRole("link", { name: /README\.md/ })).toBeVisible();
  await expect(s.getByRole("link", { name: /src/ })).toBeVisible();
  await expect(s).toContainText("contribution graph not shown");
});

test("shows an honest message when the file list cannot load", async ({ page }) => {
  await page.route("https://api.github.com/repos/**/contents", (route) => route.fulfill({ status: 403, json: { message: "rate limit" } }));
  await page.goto("/#github");
  await expect(page.locator("#github")).toContainText("Couldn't load the file list");
});
