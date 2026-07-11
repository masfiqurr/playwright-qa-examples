import { test, expect } from "@playwright/test";

/**
 * API testing example using Playwright's built-in request context.
 * Pattern: call endpoint → assert status → validate response shape.
 */
test.describe("API checks — public JSON APIs", () => {
  test("GET returns 200 and expected fields", async ({ request }) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toMatchObject({
      userId: expect.any(Number),
      id: 1,
      title: expect.any(String),
      body: expect.any(String),
    });
  });

  test("POST creates a resource and returns 201", async ({ request }) => {
    const response = await request.post("https://jsonplaceholder.typicode.com/posts", {
      data: {
        title: "QA release note",
        body: "Smoke validation for create flow",
        userId: 1,
      },
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject({
      title: "QA release note",
      body: "Smoke validation for create flow",
      userId: 1,
      id: expect.any(Number),
    });
  });
});
