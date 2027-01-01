import { expect, test } from "@playwright/test";

const projects = [
  ["Fern Mortgage", "fern-mortgage", "fern-mortgage.fly.dev", "https://fern-mortgage.fly.dev/"],
  ["Rediscover Sports", "rediscover-sports", "rediscoversports.com", "https://rediscoversports.com/"],
  ["Utah Quality Heating & Cooling", "utah-quality-heating-cooling", "uqhc.fly.dev/v2", "https://uqhc.fly.dev/v2"],
] as const;

test("the original header opens V2 and V1 returns to the original", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "I'll Help You Build Your Dream" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Coming Soon!" })).toHaveCount(2);
  const banner = page.getByRole("banner");
  await expect(banner.getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/images/graciasc.pdf");
  await expect(banner.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/graciasc");
  await banner.getByRole("link", { name: "V2" }).click();
  await expect(page).toHaveURL(/\/v2$/);
  await expect(page.getByRole("heading", { name: "Software for real life." })).toBeVisible();
  await page.getByRole("link", { name: "V1", exact: true }).click();
  await expect(page.getByRole("heading", { name: "I'll Help You Build Your Dream" })).toBeVisible();
});

test("V1 keeps the original mobile menu, portrait, and resume PDF", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page).toHaveTitle("Gracias's Portfolio");
  await expect(page.getByRole("link", { name: "V2" })).toBeInViewport();
  await expect(page.getByRole("link", { name: "About" })).toBeHidden();
  const hero = page.getByRole("heading", { name: "I'll Help You Build Your Dream" });
  const initialY = (await hero.boundingBox())!.y;
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  expect((await hero.boundingBox())!.y - initialY).toBe(48);
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Resume" }).click()]);
  expect(download.suggestedFilename()).toBe("graciasc.pdf");
  await expect(toggle).toBeFocused();
  await expect(page).toHaveURL(/\/$/);
  await toggle.click();
  await page.getByRole("link", { name: "About" }).click();
  const heading = page.getByRole("heading", { name: "Hello World!" });
  const portrait = page.getByRole("img", { name: "Gracias Claude" });
  await expect(heading).toBeVisible();
  await expect(portrait).toBeVisible();
  const picture = (await portrait.boundingBox())!;
  expect((await heading.boundingBox())!.y - picture.y - picture.height).toBeCloseTo(-12, 0);
  await expect(page.getByRole("list", { name: "Tools I’ve worked with" }).getByRole("listitem")).toHaveCount(9);
  await expect(page.getByRole("link", { name: "About" })).toBeHidden();
});

test("the gallery leads to three illustrated, shareable project pages", async ({ page, context }) => {
  await page.goto("/v2");
  await page.getByRole("link", { name: "Explore work" }).click();
  await expect(page).toHaveURL(/\/v2#work$/);

  for (const [name, slug, address, liveUrl] of projects) {
    const card = page.getByRole("article", { name });
    const previewName = `${address} — Open ${name} (new tab)`;
    const preview = card.getByRole("link", { name: previewName, exact: true });
    const picture = preview.getByRole("img");
    await picture.scrollIntoViewIfNeeded();
    await expect.poll(() => picture.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1200);
    await expect(preview).toHaveAttribute("href", liveUrl);
    await context.route(liveUrl, (route) => route.fulfill({ status: 200, body: "External project" }));
    const [site] = await Promise.all([page.waitForEvent("popup"), picture.click()]);
    await expect(site).toHaveURL(liveUrl);
    await site.close();
    await card.getByRole("link", { name: `Project details: ${name}` }).click();
    await expect(page).toHaveURL(new RegExp(`/v2/projects/${slug}$`));
    await expect(page.getByRole("heading", { name: `${name}.`, level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "What it does" })).toBeVisible();
    await expect(page.getByRole("link", { name: previewName, exact: true })).toHaveAttribute("href", liveUrl);
    await page.getByRole("link", { name: "Selected work" }).click();
    await expect(page).toHaveURL(/\/v2#work$/);
    await expect(page.getByRole("heading", { name: "Selected work." })).toBeInViewport();
  }
});

test("the workbench and gallery reflow from desktop to tablet and phone", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1365, height: 900 });
  await page.goto("/v2");
  const hero = page.getByRole("heading", { name: "Software for real life.", level: 1 });
  const workbench = page.getByRole("figure", { name: /The workbench/ });
  const toolkit = page.getByRole("region", { name: "My toolkit" });
  const gallery = page.getByRole("region", { name: "Selected work." });
  const cards = gallery.getByRole("article");

  await expect(workbench.getByText("workbench.ts", { exact: true })).toBeInViewport();
  await expect(toolkit.getByRole("listitem").filter({ hasText: "TypeScript" })).toBeVisible();
  expect((await workbench.boundingBox())!.x).toBeGreaterThan((await hero.boundingBox())!.x);
  await expect.poll(() => cards.evaluateAll((items) => new Set(items.map((item) => Math.round(item.getBoundingClientRect().x))).size)).toBe(3);

  await page.setViewportSize({ width: 900, height: 900 });
  await expect.poll(() => cards.evaluateAll((items) => new Set(items.map((item) => Math.round(item.getBoundingClientRect().x))).size)).toBe(2);

  await page.setViewportSize({ width: 320, height: 728 });
  await expect.poll(() => cards.evaluateAll((items) => new Set(items.map((item) => Math.round(item.getBoundingClientRect().x))).size)).toBe(1);
  expect((await workbench.boundingBox())!.y).toBeGreaterThan((await hero.boundingBox())!.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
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
  await expect(page.getByRole("heading", { name: "Software for real life." })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Work" }).click();
  const heading = page.getByRole("heading", { name: "Selected work." });
  await expect(heading).toBeInViewport();
  const headerBounds = await page.getByRole("banner").boundingBox();
  expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(headerBounds!.y + headerBounds!.height);
});

test("enlarged text keeps the editor footer and backward keyboard focus visible", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 728 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const cdp = await context.newCDPSession(page);
  await cdp.send("Page.setFontSizes", { fontSizes: { standard: 32, fixed: 32 } });
  await page.goto("/v2");
  await page.evaluate(async () => { await document.fonts.ready; });

  const editor = page.locator(".workbench-editor");
  const encoding = (await editor.getByText("UTF-8", { exact: true }).boundingBox())!;
  const editorBounds = (await editor.boundingBox())!;
  const stamp = (await page.getByText("BUILT IN UTAH", { exact: false }).boundingBox())!;
  expect(encoding.x + encoding.width).toBeLessThanOrEqual(editorBounds.x + editorBounds.width);
  expect(stamp.y).toBeGreaterThanOrEqual(editorBounds.y + editorBounds.height);

  for (const [nextPreview, previousAction] of [
    ["rediscoversports.com — Open Rediscover Sports (new tab)", "Open demo: Fern Mortgage (new tab)"],
    ["uqhc.fly.dev/v2 — Open Utah Quality Heating & Cooling (new tab)", "Open app: Rediscover Sports (new tab)"],
  ]) {
    await page.getByRole("link", { name: nextPreview }).focus();
    await page.keyboard.press("Shift+Tab");
    const action = page.getByRole("link", { name: previousAction });
    await expect(action).toBeFocused();
    await expect(action).toBeInViewport();
    const header = (await page.getByRole("banner").boundingBox())!;
    expect((await action.boundingBox())!.y).toBeGreaterThanOrEqual(header.y + header.height);
  }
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
  for (const [path, title] of [["/about", "Hello World!"], ["/resume", "Resume page"], ["/v2/about", "Hello, I’m Gracias."], ["/v2/resume", "Resume."]]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: title, level: 1, exact: true })).toBeVisible();
  }
  const fern = await request.get("/v2/projects/fern-mortgage");
  const fernHtml = await fern.text();
  expect(fernHtml).toContain('property="og:image" content="https://portfolio-website-9-paiq.fly.dev/images/projects/fern.webp"');
  expect(fernHtml).toContain('property="og:image:alt" content="Fern Mortgage in dark mode');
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
  await expect(page.getByRole("heading", { name: "Software for real life." })).toBeVisible();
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
  await expect(page.getByRole("link", { name: "fern-mortgage.fly.dev — Open Fern Mortgage (new tab)" })).toBeFocused();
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
  await expect(page.getByRole("heading", { name: "Software for real life." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Project details: Fern Mortgage" })).toBeVisible();
  await expect(page.getByRole("figure", { name: /The workbench/ }).getByText("workbench.ts", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Software for real life." })).toBeVisible();
  expect(await progress.evaluate((node) => node.getBoundingClientRect().width)).toBe(0);
});

test("the editor tilt follows changes to reduced motion while the pointer stays over it", async ({ page }) => {
  await page.setViewportSize({ width: 1365, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/v2");
  await expect(page.getByRole("button", { name: "Dark mode" })).toBeEnabled();
  const workbench = page.getByRole("figure", { name: /The workbench/ });
  const editor = workbench.locator("[data-workbench-tilt]");
  const bounds = (await editor.boundingBox())!;
  await page.mouse.move(bounds.x + bounds.width * 0.84, bounds.y + bounds.height * 0.25);
  await expect.poll(() => editor.evaluate((node) => getComputedStyle(node).transform)).toMatch(/^matrix3d\(/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(editor).toHaveCSS("transform", "none");
  const inside = { x: bounds.x + bounds.width * 0.15, y: bounds.y + bounds.height * 0.75 };
  await page.mouse.move(inside.x, inside.y);
  await expect(editor).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(async () => {
    await page.mouse.move(inside.x + 2, inside.y);
    return editor.evaluate((node) => getComputedStyle(node).transform);
  }).toMatch(/^matrix3d\(/);
  await page.mouse.move(0, 0);
  await expect(editor).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
});
