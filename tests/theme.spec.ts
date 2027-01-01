import { expect, test } from "@playwright/test";

const light = "rgb(255, 250, 248)";
const dark = "rgb(21, 18, 21)";
const red = "rgb(220, 38, 38)";

test("V2 follows the system until a visitor chooses and persists a theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/v2");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  const body = page.locator("body");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(body).toHaveCSS("background-color", dark);
  await expect(page.getByRole("link", { name: "Explore work" })).toHaveCSS("background-color", red);

  await page.emulateMedia({ colorScheme: "light" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(body).toHaveCSS("background-color", light);
  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(toggle).toBeFocused();
  await expect(body).toHaveCSS("background-color", dark);

  await page.getByRole("link", { name: "About me" }).click();
  await expect(page).toHaveURL(/\/v2\/about$/);
  await expect(body).toHaveCSS("background-color", dark);
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(body).toHaveCSS("background-color", dark);
  await page.getByRole("link", { name: "V1", exact: true }).click();
  await expect(body).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await page.getByRole("link", { name: "V2" }).click();
  await expect(body).toHaveCSS("background-color", dark);
});

test("the mobile theme control is reachable and switches without motion when requested", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 728 });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/v2/projects/fern-mortgage");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  await expect(toggle).toBeInViewport();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("body")).toHaveCSS("background-color", light);
  await expect(page.locator("html")).not.toHaveClass(/theme-reveal/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("body")).toHaveCSS("background-color", light);
});

test("GSAP drives a reversible theme reveal without leaving a snapshot behind", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
  await page.goto("/v2");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  await toggle.click();
  await page.waitForFunction(() => document.getAnimations().some((animation) =>
    animation.effect instanceof KeyframeEffect &&
    animation.effect.pseudoElement === "::view-transition-new(root)" &&
    typeof animation.currentTime === "number" && animation.currentTime > 0 && animation.currentTime < 1000,
  ));
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("body")).toHaveCSS("background-color", light);
  await expect(page.locator("html")).not.toHaveClass(/theme-reveal/);

  await toggle.click();
  await expect(page.locator("html")).toHaveClass(/theme-reveal/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("body")).toHaveCSS("background-color", dark);
  await expect(page.locator("html")).not.toHaveClass(/theme-reveal/);

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await toggle.click();
  await expect(page.locator("html")).toHaveClass(/theme-reveal/);
  await page.getByRole("link", { name: "About me" }).click();
  await expect(page).toHaveURL(/\/v2\/about$/);
  await expect(page.locator("html")).not.toHaveClass(/theme-reveal/);
  await expect(page.locator("body")).toHaveCSS("background-color", light);
});

test("theme switching still works without the View Transition API", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(document, "startViewTransition", { value: undefined }));
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/v2");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("body")).toHaveCSS("background-color", dark);
  const otherTab = await page.context().newPage();
  await otherTab.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await otherTab.goto("/v2");
  const otherToggle = otherTab.getByRole("button", { name: "Dark mode" });
  await expect(otherToggle).toHaveAttribute("aria-pressed", "true");
  await otherToggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("body")).toHaveCSS("background-color", light);

  await toggle.click();
  await expect(page.locator("body")).toHaveCSS("background-color", dark);
  await page.route("**/assets/*.js", (route) => route.abort());
  await page.reload();
  await expect(toggle).toBeDisabled();
  await expect(page.locator("body")).toHaveCSS("background-color", dark);
});
