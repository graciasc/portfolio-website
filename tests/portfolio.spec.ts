import { expect, test } from "@playwright/test";

const projects = [
  ["Fern Mortgage", "fern-mortgage", "https://fern-mortgage.fly.dev/"],
  ["Rediscover Sports", "rediscover-sports", "https://rediscoversports.com/"],
  ["Utah Quality Heating & Cooling", "utah-quality-heating-cooling", "https://uqhc.fly.dev/v2"],
] as const;

test("the original header opens V2 and V1 returns to the original", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "I’ll Help You Build Your Dream" })).toBeVisible();
  await page.getByRole("banner").getByRole("link", { name: "V2" }).click();
  await expect(page).toHaveURL(/\/v2$/);
  await expect(page.getByRole("heading", { name: "Gracias Claude." })).toBeVisible();
  await page.getByRole("link", { name: "V1", exact: true }).click();
  await expect(page.getByRole("heading", { name: "I’ll Help You Build Your Dream" })).toBeVisible();
});

test("the gallery leads to three illustrated, shareable project pages", async ({ page }) => {
  await page.goto("/v2");
  await page.getByRole("link", { name: "Explore work" }).click();
  await expect(page).toHaveURL(/\/v2#work$/);

  for (const [name, slug, liveUrl] of projects) {
    const card = page.getByRole("article", { name });
    const picture = card.getByRole("img");
    await picture.scrollIntoViewIfNeeded();
    await expect.poll(() => picture.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    await expect(card.locator('a[target="_blank"]')).toHaveAttribute("href", liveUrl);
    await card.getByRole("link", { name: `Project details: ${name}` }).click();
    await expect(page).toHaveURL(new RegExp(`/v2/projects/${slug}$`));
    await expect(page.getByRole("heading", { name: `${name}.`, level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "What it does" })).toBeVisible();
    await page.getByRole("link", { name: "Selected work" }).click();
    await expect(page).toHaveURL(/\/v2#work$/);
    await expect(page.getByRole("heading", { name: "Selected work." })).toBeInViewport();
  }
});

test("browser Back returns focus to the project link that opened the detail", async ({ page }) => {
  await page.goto("/v2#work");
  const origin = page.getByRole("link", { name: "Project details: Utah Quality Heating & Cooling" });
  await origin.click();
  await expect(page.getByRole("heading", { name: "Utah Quality Heating & Cooling.", level: 1 })).toBeVisible();
  await page.goBack();
  await expect(origin).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Visit site: Utah Quality Heating & Cooling (new tab)" })).toBeFocused();
});

test("the V2 header link remains reachable with a 32px default font at 320px", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 728 });
  const cdp = await context.newCDPSession(page);
  await cdp.send("Page.setFontSizes", { fontSizes: { standard: 32, fixed: 32 } });
  await page.goto("/");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe("32px");
  const v2 = page.getByRole("banner").getByRole("link", { name: "V2" });
  await expect(v2).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await v2.click();
  await expect(page.getByRole("heading", { name: "Gracias Claude." })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("a direct project link has metadata and copies its exact address", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const response = await page.goto("/v2/projects/utah-quality-heating-cooling");
  expect(response?.status()).toBe(200);
  const html = await response!.text();
  expect(html).toContain('property="og:image" content="https://portfolio-website-9-paiq.fly.dev/images/projects/uqhc.webp"');
  await page.getByRole("button", { name: "Copy link" }).click();
  await expect(page.getByRole("status")).toHaveText("Link copied.");
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
});

test("legacy and V2 URLs work directly and unknown URLs return HTTP 404", async ({ request, page }) => {
  for (const [path, title] of [["/about", "Hello World!"], ["/resume", "Resume"], ["/v2/about", "Hello, I’m Gracias."], ["/v2/resume", "Resume."]]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: title, level: 1, exact: true })).toBeVisible();
  }
  const resume = await request.get("/images/graciasc.pdf");
  expect(resume.headers()["content-type"]).toContain("application/pdf");
  const oldHome = await request.get("/home", { maxRedirects: 0 });
  expect(oldHome.status()).toBe(308);
  expect(oldHome.headers().location).toBe("/");
  for (const path of ["/not-a-page", "/v2/not-a-page", "/v2/projects/not-a-project"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found." })).toBeVisible();
  }
  await page.goto("/v%32/about");
  await expect(page.getByRole("banner").getByRole("link", { name: "Gracias Claude — Portfolio V2 home" })).toBeVisible();
  expect((await page.goto("/v%32/missing"))?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/v2");
  const health = await request.get("/healthz");
  expect(health.status()).toBe(200);
  expect(await health.text()).toBe("ok\n");
});

test("mobile V2 navigation traps focus, closes on Escape, and fits a 320px viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 728 });
  await page.goto("/");
  await page.getByRole("link", { name: "V2" }).click();
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await expect(page.getByRole("heading", { name: "Gracias Claude." })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await trigger.click();
  const menu = page.getByRole("dialog", { name: "Navigation" });
  await expect(menu).toBeVisible();
  for (let index = 0; index < 7; index++) {
    await page.keyboard.press("Tab");
    await expect.poll(() => menu.evaluate((node) => node.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "Work" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("region", { name: "Selected work." })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Project details: Fern Mortgage" })).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/v2\/about$/);
  await expect(menu).toBeHidden();
  await page.getByRole("link", { name: "See the work" }).click();
  await expect(page).toHaveURL(/\/v2#work$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await trigger.click();
  await expect(menu).toBeVisible();
  await page.setViewportSize({ width: 1000, height: 728 });
  await expect(menu).toBeHidden();
  await expect(page.getByRole("link", { name: "Gracias Claude — Portfolio V2 home" })).toBeFocused();
});

test("reduced motion removes the running animation without hiding content", async ({ page }) => {
  await page.goto("/v2");
  await page.getByRole("link", { name: "Explore work" }).click();
  const progress = page.locator("[data-scroll-progress]");
  await expect.poll(() => progress.evaluate((node) => node.getBoundingClientRect().width)).toBeGreaterThan(20);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => progress.evaluate((node) => node.getBoundingClientRect().width)).toBe(0);
  await expect(page.getByRole("heading", { name: "Gracias Claude." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Project details: Fern Mortgage" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Gracias Claude." })).toBeVisible();
  expect(await progress.evaluate((node) => node.getBoundingClientRect().width)).toBe(0);
});
