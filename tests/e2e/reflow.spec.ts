import { test, expect } from "@playwright/test";
import { PROJECTS } from "../../content/projects";

test.use({ isMobile: false });

const sizes = [
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1536, 864],
  [1920, 1080],
  [2560, 1440],
  [1024, 688],
  [1366, 640],
  [768, 1024],
  [390, 844],
  [360, 800],
  [320, 640],
];
test("normal zoom and short-height gallery, chapters and project reflow", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto("/");
  await page.getByLabel("Graphics quality and motion preferences").click();
  await page.getByRole("button", { name: "lite", exact: true }).click();
  await page.keyboard.press("Escape");
  for (const [width, height] of sizes) {
    await test.step(width + "x" + height, async () => {
      await page.setViewportSize({ width, height });
      const sticky = width >= 1024 && height >= 688;
      await expect(page.locator("#work article[inert]")).toHaveCount(
        sticky ? 2 : 0,
      );
      await expect(page.locator(".work-stage")).toHaveCSS(
        "position",
        sticky ? "sticky" : "static",
      );
      await page.locator("#flagship").evaluate((el) => el.scrollIntoView());
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
        )
        .toBe(0);
      for (const tab of await page.locator("#flagship [role=tab]").all()) {
        if (sticky) await expect(tab).toBeInViewport({ ratio: 1 });
        await tab.click({ trial: true });
      }
      await page.locator("#work").evaluate((el) => el.scrollIntoView());
      for (const [i, card] of (
        await page.locator("#work article").all()
      ).entries()) {
        if (sticky) {
          await page.locator("[data-project]").nth(i).click();
          await expect(card).not.toHaveAttribute("inert", "");
          await expect
            .poll(() =>
              card.evaluate((el) =>
                Math.abs(
                  el.getBoundingClientRect().left -
                    el.closest(".work-window")!.getBoundingClientRect().left,
                ),
              ),
            )
            .toBeLessThan(1);
        }
        for (const a of await card.locator("a").all()) {
          if (sticky) {
            await expect(a).toBeInViewport({ ratio: 1 });
            expect((await a.boundingBox())!.y).toBeGreaterThan(66);
          }
          await a.click({ trial: true });
        }
      }
    });
  }
  for (const project of PROJECTS) {
    await page.goto("/projects/" + project.slug);
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      await expect
        .poll(
          () =>
            page.evaluate(
              () => document.documentElement.scrollWidth - innerWidth,
            ),
          { message: project.slug + " " + width },
        )
        .toBe(0);
    }
  }
});
test("WebGL unavailable and an unavailable capture leave navigation intact", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().startsWith("Failed to load resource"))
      errors.push(m.text());
  });
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type.startsWith("webgl")
          ? null
          : Reflect.apply(get, this, [type, ...args]);
      },
    });
  });
  await page.route("**/projects/kip/overview.webp", (r) => r.abort());
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Arnav Bhat." }),
  ).toBeVisible();
  await page.locator("#flagship").evaluate((el) => el.scrollIntoView());
  await expect(page.locator(".image-error")).toBeVisible();
  await page
    .locator("#flagship")
    .getByRole("tab", { name: "Knowledge Chat" })
    .click();
  await expect(page.locator(".assembled img")).toBeVisible();
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page.locator("#works-heading")).toBeInViewport();
  await expect(page.getByTestId("intelligence-core-fallback")).toBeVisible();
  await page.getByLabel("Graphics quality and motion preferences").click();
  await expect(page.getByText("Graphics · Static fallback")).toBeVisible();
  expect(errors).toEqual([]);
});
test("delayed JavaScript still exposes identity and portfolio links", async ({
  page,
}) => {
  let release!: () => void;
  const delay = new Promise<void>((r) => {
    release = r;
  });
  await page.route("**/*.js", async (r) => {
    await delay;
    await r.continue();
  });
  await page.goto("/", { waitUntil: "commit" });
  try {
    await expect(page.locator("h1")).toContainText("Arnav Bhat");
    await expect(page.locator("#work article a.primary")).toHaveCount(3);
    await expect(page.locator("#journey")).toContainText("Thakur");
  } finally {
    release();
  }
  await expect(page.locator("html")).toHaveAttribute("data-motion", "standard");
});
test("reloading a fragment uses the hydrated chapter positions", async ({
  page,
}) => {
  await page.goto("/");
  for (const id of [
    "work",
    "journey",
    "future",
    "flagship",
    "architecture",
    "network",
  ]) {
    await page.goto("/#" + id);
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute(
      "data-motion",
      "standard",
    );
    await expect(page.locator("#" + id + " h2").first()).toBeInViewport();
    await expect(page.locator("header .chapter-readout")).toContainText(
      {
        work: "Work",
        journey: "Journey",
        future: "Contact",
        flagship: "KIP",
        architecture: "Approach",
        network: "Network",
      }[id]!,
    );
  }
});

test("a lost context leaves a working fallback and a usable gallery", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByTestId("intelligence-core-fallback")).toBeHidden();
  const canvas = page.locator("canvas");
  await canvas.evaluate((c: HTMLCanvasElement) => {
    const ext = c.getContext("webgl2")?.getExtension("WEBGL_lose_context");
    if (ext) ext.loseContext();
    else c.dispatchEvent(new Event("webglcontextlost", { cancelable: true }));
  });
  await expect(canvas).toHaveCount(0);
  await expect(page.getByTestId("intelligence-core-fallback")).toBeVisible();
  await page.getByRole("link", { name: "Explore my work" }).click();
  await page.getByLabel("Next project").click();
  await page
    .locator("#work article")
    .nth(1)
    .getByRole("link", { name: "Case study" })
    .click();
  await expect(page.locator("main:visible h1")).toHaveText(PROJECTS[1].title);
  expect(errors).toEqual([]);
});
