import { expect, test } from "@playwright/test";

const path = "/projects/kulkas-berisi";
const figmaEmbed = "https://embed.figma.com/**";

test.beforeEach(async ({ page }) => {
  // Preview tests must not increment the portfolio's public visit counter.
  await page.route("https://api.counterapi.dev/**", (route) => route.abort());
});

test("starts with the existing screenshot and does not contact Figma until launched", async ({
  page,
}) => {
  let embeds = 0;
  await page.route(figmaEmbed, async (route) => {
    embeds++;
    await route.fulfill({
      contentType: "text/html",
      body: "<title>Prototype fixture</title><p>Interactive prototype contents</p>",
    });
  });
  await page.goto(path);
  const preview = page.getByRole("region", { name: "Interactive Prototype" });
  const thumbnail = preview.getByRole("img", { name: /Kulkas Berisi landing page/ });
  const launch = preview.getByRole("button", { name: "Launch Interactive Preview" });
  await expect(thumbnail).toBeVisible();
  await expect(page.getByText("Not Deployed", { exact: true })).toBeVisible();
  await expect(preview.locator("iframe")).toHaveCount(0);
  expect(embeds).toBe(0);

  await launch.focus();
  await page.keyboard.press("Enter");
  const close = preview.getByRole("button", { name: "Close Preview" });
  await expect(close).toBeFocused();
  await expect(
    preview.frameLocator("iframe").getByText("Interactive prototype contents"),
  ).toBeVisible();
  expect(embeds).toBe(1);
  const iframe = preview.locator("iframe");
  await expect(iframe).toHaveAttribute("allowfullscreen", "");
  const embedUrl = new URL((await iframe.getAttribute("src"))!);
  expect(embedUrl.origin).toBe("https://embed.figma.com");
  expect(embedUrl.pathname).toContain("/proto/HoFAXlniuvF5wmyuoXhG3c");
  expect(embedUrl.searchParams.get("node-id")).toBe("14-259");
  expect(embedUrl.searchParams.get("page-id")).toBe("0:1");
  expect(embedUrl.searchParams.has("t")).toBe(false);
  await expect(preview.getByRole("link", { name: "Open in Figma" })).toHaveAttribute(
    "href",
    /^https:\/\/www\.figma\.com\/proto\//,
  );

  await close.click();
  await expect(preview.locator("iframe")).toHaveCount(0);
  await expect(thumbnail).toBeVisible();
  await expect(launch).toBeFocused();
});

test("shows loading, then returns to the screenshot when the embed stalls on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.clock.install();
  let release!: () => void;
  const hold = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(figmaEmbed, async (route) => {
    await hold;
    await route.abort().catch(() => {});
  });
  try {
    await page.goto(path);
    const preview = page.getByRole("region", { name: "Interactive Prototype" });
    await preview.getByRole("button", { name: "Launch Interactive Preview" }).click();
    await expect(preview.getByText("Loading preview…")).toBeVisible();
    await expect(preview.getByRole("link", { name: "Open in Figma" })).toBeVisible();
    expect(
      await preview.evaluate((element) => element.scrollWidth),
    ).toBeLessThanOrEqual(320);

    await page.clock.fastForward(20_000);
    await expect(preview.getByText(/timed out/i)).toBeVisible();
    await expect(preview.locator("iframe")).toHaveCount(0);
    await expect(
      preview.getByRole("img", { name: /Kulkas Berisi landing page/ }),
    ).toBeVisible();
    await expect(
      preview.getByRole("button", { name: "Launch Interactive Preview" }),
    ).toBeVisible();
  } finally {
    release();
  }
});

test("offers fullscreen and lets users return to the screenshot if an embed is inaccessible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.route(figmaEmbed, (route) =>
    route.fulfill({ status: 403, contentType: "text/html", body: "Request access" }),
  );
  await page.goto(path);
  const preview = page.getByRole("region", { name: "Interactive Prototype" });
  await preview.getByRole("button", { name: "Launch Interactive Preview" }).click();
  await expect(
    preview.frameLocator("iframe").getByText("Request access"),
  ).toBeVisible();
  await preview.getByRole("button", { name: "Fullscreen", exact: true }).click();
  await expect(preview.getByRole("button", { name: "Exit Fullscreen" })).toBeVisible();
  await preview.getByRole("button", { name: "Close Preview" }).click();
  await expect
    .poll(() => page.evaluate(() => document.fullscreenElement === null))
    .toBe(true);
  await expect(
    preview.getByRole("img", { name: /Kulkas Berisi landing page/ }),
  ).toBeVisible();
});

test("keeps projects with no preview configured as screenshot-only", async ({
  page,
}) => {
  await page.goto("/projects/ngopi-go");
  await expect(page.getByRole("heading", { level: 1, name: "NgopiGo" })).toBeVisible();
  await expect(page.locator("main article img").first()).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Launch Interactive Preview" }),
  ).toHaveCount(0);
  await expect(page.locator("main iframe")).toHaveCount(0);
});
