import { test, expect, type Page } from "@playwright/test";

/**
 * Loads every route in the static export and asserts the page renders with
 * zero console errors - this catches runtime-only issues (deprecation
 * warnings, hydration mismatches, prop-forwarding bugs) that tsc/eslint/next
 * build can't see, since they only ever surface once a browser actually
 * hydrates the page.
 */
const routes = ["/", "/about"];

function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  page.on("pageerror", (error) => {
    errors.push(error.message);
  });

  return errors;
}

for (const route of routes) {
  test(`${route} has no console errors`, async ({ page }) => {
    const errors = collectConsoleErrors(page);

    await page.goto(route);
    await page.waitForLoadState("networkidle");

    expect(errors).toEqual([]);
  });
}

test("solves a hand entered on the home page", async ({ page }) => {
  await page.goto("/");

  const hand = ["8", "3", "8", "3"];
  for (let i = 0; i < hand.length; i++) {
    await page.getByLabel(`Number ${i + 1}`).fill(hand[i]);
  }

  await expect(page.getByText("1 solution")).toBeVisible();
  await expect(page.getByText("8 ÷ (3 − (8 ÷ 3))")).toBeVisible();

  await page.getByLabel("Number 4").fill("4");
  await expect(page.getByText("No solutions.")).toBeVisible();
});
