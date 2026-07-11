import { test, expect } from "@playwright/test";

/**
 * Form / interaction example.
 * Pattern: fill fields → submit → assert resulting state.
 */
test.describe("Form interaction — Todo filters", () => {
  test("filters active and completed todos", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/");

    const input = page.getByPlaceholder("What needs to be done?");
    await input.fill("Write bug report");
    await input.press("Enter");
    await input.fill("Run regression suite");
    await input.press("Enter");

    const firstItem = page.getByTestId("todo-item").filter({ hasText: "Write bug report" });
    await firstItem.getByRole("checkbox").check();

    await page.getByRole("link", { name: "Active" }).click();
    await expect(page.getByTestId("todo-item")).toHaveCount(1);
    await expect(page.getByTestId("todo-item")).toContainText("Run regression suite");

    await page.getByRole("link", { name: "Completed" }).click();
    await expect(page.getByTestId("todo-item")).toHaveCount(1);
    await expect(page.getByTestId("todo-item")).toContainText("Write bug report");
  });
});
