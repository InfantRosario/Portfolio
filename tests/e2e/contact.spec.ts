import { test, expect } from "@playwright/test";
import { links } from "../../config/site";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("ir-booted", "1"));
});

async function fill(page: import("@playwright/test").Page) {
  await page.getByLabel("name", { exact: true }).fill("Test Visitor");
  await page.getByLabel("email", { exact: true }).fill("visitor@example.com");
  await page.getByLabel("message", { exact: true }).fill("Hello, this is a test message.");
}

test("shows real contact details", async ({ page }) => {
  await page.goto("/#contact");
  const s = page.locator("#contact");
  await expect(s).toContainText("connect --with infant");
  await expect(s.getByRole("link", { name: links.email })).toHaveAttribute("href", `mailto:${links.email}`);
  await expect(s.getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", links.linkedin);
  await expect(s.getByRole("link", { name: /github/i }).first()).toHaveAttribute("href", links.github);
});

test("copy email button copies the address", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#contact");
  await page.getByRole("button", { name: /copy/ }).click();
  await expect(page.getByRole("status").filter({ hasText: "copied" })).toBeAttached();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(links.email);
});

test("validates before sending and does not call the API", async ({ page }) => {
  let called = false;
  await page.route("**/api/contact", (r) => { called = true; return r.fulfill({ json: { ok: true } }); });
  await page.goto("/#contact");
  await page.getByRole("button", { name: "send_message()" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByText(/at least 10 characters/)).toBeVisible();
  expect(called).toBe(false);
});

test("success message appears only after the server confirms", async ({ page }) => {
  await page.route("**/api/contact", (r) => r.fulfill({ json: { ok: true } }));
  await page.goto("/#contact");
  await fill(page);
  await page.getByRole("button", { name: "send_message()" }).click();
  await expect(page.getByRole("heading", { name: "Message sent." })).toBeVisible();
});

test("never claims success when email delivery is not configured", async ({ page }) => {
  await page.route("**/api/contact", (r) => r.fulfill({ status: 503, json: { ok: false, error: "not_configured" } }));
  await page.goto("/#contact");
  await fill(page);
  await page.getByRole("button", { name: "send_message()" }).click();
  await expect(page.getByText(/isn't set up on this site yet/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Message sent." })).toHaveCount(0);
  await expect(page.getByRole("link", { name: links.email }).last()).toHaveAttribute("href", /^mailto:/);
});

test("API rejects invalid input, cross-site posts, and silently drops honeypot spam", async ({ request }) => {
  const bad = await request.post("/api/contact", { data: { name: "A", email: "nope", message: "short" } });
  expect(bad.status()).toBe(400);
  const cross = await request.post("/api/contact", {
    data: { name: "Test", email: "a@b.co", message: "long enough message" },
    headers: { Origin: "https://evil.example" },
  });
  expect(cross.status()).toBe(403);
  const bot = await request.post("/api/contact", { data: { website: "http://spam.example" } });
  expect(bot.status()).toBe(200); // pretends success, sends nothing
});
