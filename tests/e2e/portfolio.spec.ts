import {
  test as base,
  expect,
  type Page,
  type Locator,
} from "@playwright/test";
import { PROJECTS } from "../../content/projects";
import { CHAPTERS } from "../../lib/motion-config";

const test = base.extend<{ checked: Page }>({
  checked: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error" || /hydration failed/i.test(m.text()))
          errors.push(m.text());
      });
      await use(page);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

async function reachable(link: Locator) {
  await expect(link).toBeInViewport({ ratio: 0.99 });
  await expect
    .poll(() =>
      link.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.top >= 66 &&
          el.contains(
            document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
          )
        );
      }),
    )
    .toBe(true);
  await link.click({ trial: true });
}
async function fit(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    ),
  ).toBeLessThanOrEqual(0);
}
async function start(page: Page, url = "/") {
  await page.goto(url);
  await expect(page.locator("html")).toHaveAttribute(
    "data-motion",
    /standard|reduced/,
  );
  await page.evaluate(() => document.fonts.ready.then(() => true));
}
async function chapter(page: Page, id: string, offset = 0) {
  await page
    .locator("#" + id)
    .evaluate(
      (s, dy) => scrollTo(0, s.getBoundingClientRect().top + scrollY + dy),
      offset,
    );
}
async function snap(page: Page, name: string) {
  if (!process.env.CAPTURE) return;
  await page.waitForTimeout(580);
  await page.screenshot({
    path:
      "build/final/" +
      (page.viewportSize()!.width < 600 ? "mobile/" : "laptop/") +
      name +
      ".png",
    scale: "css",
  });
}

test("identity, forward and reverse navigation and footer", async ({
  page,
  isMobile,
}) => {
  await start(page);
  await expect(page.locator("h1")).toContainText("Arnav Bhat");
  for (const c of CHAPTERS)
    await expect(page.locator("main>#" + c.id)).toHaveCount(1);
  await expect(page.locator("nextjs-portal")).toHaveCount(0);
  await fit(page);
  for (const a of await page.locator("#origin .actions a").all())
    await reachable(a);
  if (!isMobile) await expect(page.locator("canvas")).toHaveCount(1);
  await snap(page, "01-origin");
  for (const [label, id] of [
    ["About", "engineer"],
    ["Work", "work"],
    ["Journey", "journey"],
    ["Contact", "future"],
    ["Home", "origin"],
  ]) {
    if (isMobile)
      await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page
      .locator("header nav:visible")
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(
      page.locator("#" + id + " :is(h1,h2)").first(),
    ).toBeInViewport();
    if (!isMobile)
      await expect(page.locator(".chapter-readout")).toContainText(
        CHAPTERS.find((c) => c.id === id)!.code,
      );
    if (["engineer", "journey", "future"].includes(id))
      await snap(page, CHAPTERS.find((c) => c.id === id)!.code + "-" + id);
    if (id === "journey") {
      const partner = page.locator("#journey [data-milestone]").last();
      await partner.evaluate((el) => el.scrollIntoView({ block: "start" }));
      await expect(partner).toContainText("June 2026 intake");
      await snap(page, "07b-partner-credentials");
    }
    if (id === "future") {
      for (const link of await page.locator("#future a[target=_blank]").all())
        await link.click({ trial: true });
    }
  }
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page.locator("#works-heading")).toBeInViewport();
  for (const c of [...CHAPTERS].reverse()) {
    await chapter(page, c.id);
    await expect(page.locator("#" + c.id)).toBeInViewport();
  }
  await page.locator("footer").getByText("Back to top").click();
  await expect(page.locator("h1")).toBeInViewport();
});

test("real assembly, six modules, keyboard tabs, dialog, reverse and resize", async ({
  page,
  isMobile,
}) => {
  await start(page);
  const root = page.locator("#flagship");
  await chapter(page, "flagship", -200);
  await snap(page, "03a-assembly");
  await chapter(page, "flagship", 0);
  await snap(page, "03b-align");
  if (!isMobile) {
    const assembled = root.locator(".assembled");
    await expect(assembled).toHaveCSS("opacity", "0");
    await chapter(page, "flagship", 440);
    await expect(assembled).toHaveCSS("opacity", "1");
    await snap(page, "03c-assembled");
    await chapter(page, "flagship", 0);
    await expect(assembled).toHaveCSS("opacity", "0");
    await page.setViewportSize({ width: 1280, height: 720 });
    await chapter(page, "flagship", 400);
    await expect(assembled).toHaveCSS("opacity", "1");
    await page.setViewportSize({ width: 1366, height: 768 });
    await chapter(page, "flagship", 440);
  }
  const tabs = root.getByRole("tab");
  await expect(tabs).toHaveCount(6);
  for (const [i, s] of PROJECTS[0].screenshots.entries()) {
    const t = tabs.nth(i);
    if (!isMobile) await reachable(t);
    const y = await page.evaluate(() => scrollY);
    await t.click();
    await expect(t).toHaveAttribute("aria-selected", "true");
    await expect(root.locator(".caption")).toHaveText(s.caption);
    await expect(root.locator(".assembled img")).toHaveAttribute(
      "src",
      new RegExp(s.src + "$"),
    );
    if (!isMobile) expect(await page.evaluate(() => scrollY)).toBe(y);
    if (i === 1) await snap(page, "03d-chat");
  }
  await page.keyboard.press("Home");
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  const zoom = root.locator(".assembly");
  await zoom.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByLabel("Actual size").click();
  await page.keyboard.press("Escape");
  await expect(zoom).toBeFocused();
});

test("engineering approach has distinct diagrams and examples", async ({
  page,
}) => {
  await start(page, "/#architecture");
  const root = page.locator("#architecture");
  const buttons = root.locator(".principles button");
  await expect(buttons).toHaveCount(4);
  const diagrams = new Set(),
    titles = new Set(),
    hrefs = new Set();
  for (const [i, b] of (await buttons.all()).entries()) {
    await b.click();
    await expect(b).toHaveAttribute("aria-pressed", "true");
    diagrams.add(await root.locator(".principle-example > svg").innerHTML());
    titles.add(await root.locator("h3").innerText());
    hrefs.add(await root.locator("a").getAttribute("href"));
    await snap(page, "04-" + i);
  }
  expect([diagrams.size, titles.size, hrefs.size]).toEqual([4, 4, 3]);
});

test("gallery, project actions, history and native scrolling stay synchronized", async ({
  page,
  isMobile,
}) => {
  test.setTimeout(65000);
  await start(page);
  await page.getByRole("link", { name: "Explore my work" }).click();
  const work = page.locator("#work"),
    cards = work.locator("article"),
    indicators = work.locator("[data-project]");
  await expect(cards.locator("h3")).toHaveText(PROJECTS.map((p) => p.title));
  const check = async (i: number) => {
    const card = cards.nth(i);
    if (!isMobile) {
      await expect(indicators.nth(i)).toHaveAttribute("aria-pressed", "true");
      await expect(work.locator("article[inert]")).toHaveCount(2);
      await expect
        .poll(() =>
          card.evaluate((el) =>
            Math.abs(
              el.getBoundingClientRect().x -
                el.closest(".work-window")!.getBoundingClientRect().x,
            ),
          ),
        )
        .toBeLessThan(1);
      await expect(card.locator("h3")).toBeInViewport({ ratio: 1 });
    } else
      await card
        .locator(".actions")
        .evaluate((e) => e.scrollIntoView({ block: "center" }));
    const actions = card.locator(".actions a");
    expect(
      await actions.evaluateAll((els) =>
        els.map((a) => a.getAttribute("href")),
      ),
    ).toEqual(
      [
        "/projects/" + PROJECTS[i].slug,
        PROJECTS[i].repositoryUrl,
        PROJECTS[i].liveUrl,
      ].filter(Boolean),
    );
    for (const a of await actions.all()) await reachable(a);
    await fit(page);
  };
  if (!isMobile) {
    await check(0);
    await work.getByLabel("Next project").click();
    await check(1);
    await work.getByLabel("Previous project").click();
    await check(0);
    await indicators.first().press("End");
    await check(2);
    await page.mouse.wheel(0, -370);
    await check(1);
    await page.mouse.wheel(0, -400);
    await check(0);
    await page.mouse.wheel(0, 430);
    await check(1);
    await page.mouse.wheel(0, 410);
    await check(2);
  }
  for (const [i, p] of PROJECTS.entries()) {
    if (!isMobile) await indicators.nth(i).click();
    await check(i);
    if (isMobile) await cards.nth(i).evaluate((el) => el.scrollIntoView());
    await snap(page, "05-" + p.slug);
    await cards.nth(i).getByRole("link", { name: "Case study" }).click();
    await expect(page.locator("main:visible h1")).toHaveText(p.title);
    await expect(page.locator("main:visible h1")).toBeInViewport();
    await page.goBack();
    await expect(work).toBeVisible();
    await check(i);
  }
  await page.goForward();
  await expect(page.locator("main:visible h1")).toHaveText("DeskPilot");
  await page
    .locator(".study-nav:visible")
    .getByRole("link", { name: "All work" })
    .click();
  await expect(page.locator("#works-heading")).toBeInViewport();
  await expect(page.locator("canvas:visible")).toHaveCount(isMobile ? 0 : 1);
});

test("constellation separates pointer preview, focus, clear, filters and shared selection", async ({
  page,
  isMobile,
}) => {
  await start(page, "/#network");
  const root = page.locator("#network");
  const lower = (name: string) =>
    root.locator(".clusters").getByRole("button", { name, exact: true });
  const node = (name: string) => root.locator('g[aria-label^="' + name + '"]');
  const title = root.locator(".inspector h3");
  const edges = root.locator('line[stroke="#67E8F9"]');
  await chapter(page, "network", isMobile ? 0 : 70);
  await snap(page, "06a-map");
  if (!isMobile) {
    await node("FastAPI").hover();
    await expect(edges).toHaveCount(3);
    await page.mouse.move(5, 90);
    await expect(edges).toHaveCount(0);
    await node("FastAPI").click();
    await expect(lower("FastAPI")).toHaveAttribute("aria-pressed", "true");
    await expect(node("FastAPI")).toHaveCSS("outline-style", "none");
    await snap(page, "06b-selected");
    await node("RAG").click();
    await expect(title).toHaveText("RAG & Evidence");
    await node("RAG").click();
    await expect(edges).toHaveCount(0);
    await node("RAG").press("Tab");
    await expect(root.locator("g:focus-visible .focus-ring")).toHaveCSS(
      "stroke",
      "rgb(255, 255, 255)",
    );
    await page.keyboard.press("Space");
    await page.keyboard.press("Escape");
    await expect(edges).toHaveCount(0);
    await snap(page, "06c-cleared");
  }
  for (const name of ["FastAPI", "RAG & Evidence"]) {
    await lower(name).click();
    await expect(title).toHaveText(name);
    await expect(node(name)).toHaveAttribute("aria-pressed", "true");
    await lower(name).click();
    await expect(lower(name)).toHaveAttribute("aria-pressed", "false");
  }
  await lower("FastAPI").click();
  await root.getByRole("button", { name: "Applied AI", exact: true }).click();
  await expect(node("FastAPI")).toHaveAttribute("aria-pressed", "false");
  await lower("RAG & Evidence").click();
  await root.getByRole("button", { name: "Clear selection" }).click();
  await expect(edges).toHaveCount(0);
});

test("project routes, layers, image galleries, workflow and sequential links", async ({
  page,
}) => {
  test.setTimeout(65000);
  for (const [i, p] of PROJECTS.entries()) {
    await start(page, "/projects/" + p.slug);
    await page.reload();
    await expect(page.locator("h1")).toHaveText(p.title);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      new RegExp("/projects/" + p.slug + "$"),
    );
    await fit(page);
    await snap(page, "case-" + i + "-hero");
    if (!i) {
      const layers = page.locator(".architecture-map button");
      await expect(layers).toHaveCount(7);
      const messages = new Set();
      for (const l of await layers.all()) {
        await l.click();
        messages.add(await page.locator(".flow-pair").innerText());
      }
      expect(messages.size).toBe(7);
      await chapter(page, "system", -68);
      await snap(page, "case-0-architecture");
    }
    if (i === 1) {
      await chapter(page, "pipeline", -68);
      await snap(page, "case-1-pipeline");
    }
    if (i === 2) {
      await page.getByRole("button", { name: "Live mode" }).click();
      await expect(page.locator(".workflow")).toContainText("Primary calendar");
      await chapter(page, "workflow", -68);
      await snap(page, "case-2-live");
      await page.getByRole("button", { name: "Demo mode" }).click();
      await expect(page.locator(".workflow")).toContainText(
        "Simulated calendar",
      );
      await snap(page, "case-2-demo");
    }
    for (const [j, shot] of p.screenshots.entries()) {
      await page.getByRole("tab", { name: shot.label }).click();
      const image = page.locator(".assembled img");
      await expect(image).toHaveAttribute("src", new RegExp(shot.src + "$"));
      await expect
        .poll(() =>
          image.evaluate((el: HTMLImageElement) => [
            el.naturalWidth,
            el.naturalHeight,
          ]),
        )
        .toEqual([shot.width, shot.height]);
      await fit(page);
      if (j === 0) {
        await page
          .locator(".assembly")
          .evaluate((el) => el.scrollIntoView({ block: "center" }));
        if (i === 1 && page.viewportSize()!.width > 800)
          await chapter(page, "gallery", -68);
        await snap(page, "case-" + i + "-gallery");
        await page.locator(".assembly").click();
        await expect(page.getByRole("dialog")).toBeVisible();
        await page.getByLabel("Close image").click();
        await expect(page.locator(".assembly")).toBeFocused();
      }
    }
    if (i < 2) {
      await page.locator(".adjacent").getByText("Next project").click();
      await expect(page.locator("main:visible h1")).toHaveText(
        PROJECTS[i + 1].title,
      );
      await expect(page.locator("main:visible h1")).toBeInViewport();
      await page
        .locator("main:visible .adjacent")
        .getByText("Previous project")
        .click();
      await expect(page.locator("main:visible h1")).toHaveText(p.title);
    }
  }
});

test("reduced motion keeps all projects in flow and settings keyboard accessible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await start(page);
  await expect(page.getByTestId("intelligence-core-fallback")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("link", { name: "Explore my work" }).click();
  await snap(page, "reduced");
  await expect(page.locator(".work-controls")).toBeHidden();
  for (const link of await page.locator("#work article a").all()) {
    await link.evaluate((e) => e.scrollIntoView({ block: "center" }));
    await reachable(link);
  }
  await page.locator("#flagship [role=tab]").last().click();
  await expect(page.locator(".assembled img")).toHaveAttribute(
    "src",
    /settings/,
  );
  const settings = page.getByLabel("Graphics quality and motion preferences");
  await settings.click();
  await page.getByRole("button", { name: "lite", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(settings).toBeFocused();
});
test("reselecting the current chapter link after scrolling away restores its position", async ({
  page,
  isMobile,
}) => {
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    await page.emulateMedia({ reducedMotion });
    await start(page);
    const chooseWork = async () => {
      if (isMobile)
        await page
          .getByRole("button", { name: "Open navigation menu" })
          .click();
      await page
        .locator("header nav:visible")
        .getByRole("link", { name: "Work", exact: true })
        .click();
      await expect(page.locator("#work")).toBeFocused();
      await expect(page.locator("#works-heading")).toBeInViewport();
    };
    await chooseWork();
    await chapter(page, "future");
    await expect(page.locator("#future-heading")).toBeInViewport();
    await expect(page).toHaveURL(/#work$/);
    await chooseWork();
    await chapter(page, "journey");
    await page.reload();
    await expect(page.locator("#works-heading")).toBeInViewport();
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
  }
});

test("skip and in-page links move the keyboard reading position", async ({
  page,
  isMobile,
}) => {
  await start(page);
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Explore my work" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#work")).toBeFocused();
  await expect(page.locator("#works-heading")).toBeInViewport();
  await page.keyboard.press("Tab");
  await expect(
    page.locator(
      isMobile
        ? "#work article:first-child a.primary"
        : ".work-controls button:first-child",
    ),
  ).toBeFocused();
  if (isMobile)
    await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page
    .locator("header nav:visible")
    .getByRole("link", { name: "Contact", exact: true })
    .press("Enter");
  await expect(page.locator("#future")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.locator("#future").getByRole("link", { name: "GitHub" }),
  ).toBeFocused();
});
