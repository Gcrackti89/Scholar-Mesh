import { expect, test } from "@playwright/test";

test("explore search filters only labelled demo opportunities", async ({
  page,
}) => {
  await page.goto("/explore");
  await expect(
    page.getByText("DEMO FIXTURES — fictional examples only", { exact: false }),
  ).toBeVisible();
  await page
    .getByRole("textbox", { name: "Search opportunities" })
    .fill("Opportunity 20");
  await expect(page.getByText(/Robotics Study Award/).first()).toBeVisible();
  await expect(page.locator(".results-toolbar b")).toHaveText("1");
});

test("profile can be saved locally and cleared", async ({ page }) => {
  await page.goto("/profile");
  await page.getByLabel("Target degree").selectOption("masters");
  await page.getByLabel("Academic field").fill("Artificial intelligence");
  await page.getByRole("button", { name: "Save locally" }).click();
  await expect(page.getByText("Profile saved on this device.")).toBeVisible();
  await page.getByRole("button", { name: "Clear profile" }).click();
  await expect(page.getByText("Local profile cleared.")).toBeVisible();
});

test("denying the peer consent preview does not contact the peer origin", async ({
  page,
}) => {
  let contacted = false;
  page.on("request", (request) => {
    if (new URL(request.url()).origin === "http://localhost:4174") {
      contacted = true;
    }
  });
  await page.goto("/network");
  await page.getByRole("button", { name: "Request peer demo" }).click();
  await expect(page.getByRole("dialog")).toContainText("provider_scholarships");
  await page.getByRole("button", { name: "Deny — do not contact" }).click();
  await expect(page.getByText("Denied — no peer request sent.")).toBeVisible();
  expect(contacted).toBe(false);
});

test("opportunity detail displays unknown values and placeholder evidence", async ({
  page,
}) => {
  await page.goto("/opportunity/demo-opportunity-01");
  await expect(page.getByText("Amounts unavailable")).toBeVisible();
  await expect(page.getByText(/DEMO FIXTURE ONLY/).first()).toBeVisible();
  await expect(
    page.getByText("Unknown", { exact: true }).first(),
  ).toBeVisible();
});

test("home workspace renders the actual local application", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Make your next/ }),
  ).toBeVisible();
  await page.screenshot({
    path: "docs/screenshots/main-site-home.png",
    fullPage: true,
  });
});

test("assistant boots the official runtime and exposes BYOK settings without a key", async ({
  page,
}) => {
  await page.goto("/assistant");
  await expect(page.locator("#assistant-status")).toContainText(
    "Browser runtime connected",
  );
  await expect(page.locator("#agent-app")).toBeVisible();
  await expect(page.locator("#ns-key")).toBeVisible();
  await expect(page.locator("#ns-key")).toHaveValue("");
});
