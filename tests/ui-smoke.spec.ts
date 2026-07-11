import { test, expect } from "@playwright/test";

/**
 * UI smoke example against Playwright's public demo todo app.
 * Pattern: navigate → assert key UI → perform a critical user action.
 */
test.describe("UI smoke — Todo demo app", () => {
  test("loads the app and shows the main heading", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/");

    await expect(page).toHaveTitle(/TodoMVC/i);
    await expect(page.getByRole("heading", { name: "todos" })).toBeVisible();
    await expect(page.getByPlaceholder("What needs to be done?")).toBeVisible();
  });

  test("adds a todo item and marks it completed", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/");

    const input = page.getByPlaceholder("What needs to be done?");
    await input.fill("Review release checklist");
    await input.press("Enter");

    const item = page.getByTestId("todo-item").filter({
      hasText: "Review release checklist",
    });
    await expect(item).toBeVisible();

    await item.getByRole("checkbox").check();
    await expect(item).toHaveClass(/completed/);
  });
});
