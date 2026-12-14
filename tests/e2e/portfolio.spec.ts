import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR =
  "C:/Users/arun/.gemini/antigravity/brain/5f664cfe-e967-4a0c-92ff-6c2aad9baa5b/scratch/qa-screenshots";

test.describe("Intelligence in Motion — Functional & Visual Verification", () => {
  test("homepage renders all eight chapters cleanly without runtime errors or overflow", async ({
    page,
    isMobile,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(2600);

    // Immediate identity within hero
    await expect(page.locator("h1")).toContainText("Building intelligent systems.");
    await expect(page.getByText("Arnav Bhat").first()).toBeVisible();

    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toContain("ArnavLegends");

    // Verify authoritative links
    const githubLink = page.locator('a[href="https://github.com/Arnav-Bhat"]').first();
    const linkedinLink = page
      .locator('a[href="https://www.linkedin.com/in/arnav-bhat-ai/"]')
      .first();
    await expect(githubLink).toBeVisible();
    await expect(linkedinLink).toBeVisible();

    // Verify all 8 chapters exist
    const chapters = [
      "#origin",
      "#engineer",
      "#flagship",
      "#architecture",
      "#work",
      "#network",
      "#journey",
      "#future",
    ];
    for (const id of chapters) {
      await expect(page.locator(id)).toBeAttached();
    }

    // No horizontal overflow
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });
    expect(overflow).toBe(false);

    // Capture Hero initial state
    await page.screenshot({
      path: `${SCREENSHOT_DIR}/${isMobile ? "mobile" : "desktop"}-01-origin.png`,
    });

    // Capture midway hero core disassembly on desktop
    if (!isMobile) {
      await page.evaluate(() => window.scrollTo(0, 320));
      await page.waitForTimeout(350);
      await page.screenshot({
        path: `${SCREENSHOT_DIR}/desktop-01b-origin-mid.png`,
      });
    }

    // Scroll through chapters & verify reverse scrolling works without crash
    for (const [label, selector] of [
      ["02-engineer", "#engineer"],
      ["03-flagship", "#flagship"],
      ["04-architecture", "#architecture"],
      ["05-work", "#work"],
      ["06-network", "#network"],
      ["07-journey", "#journey"],
      ["08-future", "#future"],
    ] as const) {
      await page.locator(selector).scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await page.screenshot({
        path: `${SCREENSHOT_DIR}/${isMobile ? "mobile" : "desktop"}-${label}.png`,
      });

      // Capture early / mid / assembled states of Flagship KIP pin on desktop
      if (!isMobile && label === "03-flagship") {
        const flagshipTop = await page.evaluate(() => window.scrollY);
        await page.evaluate((y) => window.scrollTo(0, y + 180), flagshipTop);
        await page.waitForTimeout(300);
        await page.screenshot({
          path: `${SCREENSHOT_DIR}/desktop-03a-flagship-early.png`,
        });
        await page.evaluate((y) => window.scrollTo(0, y + 620), flagshipTop);
        await page.waitForTimeout(300);
        await page.screenshot({
          path: `${SCREENSHOT_DIR}/desktop-03b-flagship-mid.png`,
        });
        await page.evaluate((y) => window.scrollTo(0, y + 1280), flagshipTop);
        await page.waitForTimeout(400);
        await page.screenshot({
          path: `${SCREENSHOT_DIR}/desktop-03c-flagship-assembled.png`,
        });
      }
    }

    // Reverse scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await expect(page.locator("h1")).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors.filter((e) => !e.includes("WebGL"))).toEqual([]);
  });

  test("interactive modules, quality switcher, and case-study navigation work seamlessly", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(2600);

    // Switch KIP screenshot tab
    await page.locator("#flagship").scrollIntoViewIfNeeded();
    await page.getByRole("tab", { name: "Knowledge Chat" }).click();
    await expect(
      page.getByText(/Knowledge Chat showing scoped follow-up routing/i)
    ).toBeVisible();

    // Switch Architecture layer
    await page.locator("#architecture").scrollIntoViewIfNeeded();
    await page
      .getByRole("button", { name: /Durable Ingestion & Source Versioning/i })
      .click();
    await expect(
      page.getByText(/Replacement keeps the prior searchable generation live/i)
    ).toBeVisible();

    // DeskPilot Demo/Live toggle
    await page.locator("#work").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Live Mode" }).click();
    await expect(
      page.getByText(/Authorized Gmail \(max 30 messages/i)
    ).toBeVisible();

    // Intelligence Network node selection
    await page.locator("#network").scrollIntoViewIfNeeded();
    await page
      .locator("#network")
      .getByRole("button", { name: "SHAP Explainability" })
      .last()
      .click();
    await expect(
      page.locator("#network").getByText(/Global feature importance and summary beeswarm/i)
    ).toBeVisible();

    // Test Quality Tier & Motion Preferences control
    await page
      .getByRole("button", { name: /Graphics quality and motion preferences/i })
      .click();
    await page.getByRole("button", { name: "lite", exact: true }).click();
    await expect(page.getByTestId("intelligence-core-fallback")).toBeVisible();
    await page.keyboard.press("Escape");

    // Navigate to KIP case study & test sibling route + back/forward
    if (isMobile) {
      await page.getByRole("button", { name: "Open navigation menu" }).click();
      await page
        .locator("#mobile-nav-drawer")
        .getByRole("link", { name: /KIP v2\.0\.0/i })
        .click();
    } else {
      await page.getByRole("link", { name: "Case Studies" }).click();
    }
    await expect(page).toHaveURL(/\/projects\/knowledge-intelligence-platform/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Knowledge Intelligence Platform" })
    ).toBeVisible();

    // Direct sibling navigation without going back home
    await page.getByRole("link", { name: "Housing Intelligence" }).first().click();
    await expect(page).toHaveURL(/\/projects\/housing-intelligence-platform/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Housing Intelligence Platform" })
    ).toBeVisible();

    // Verify genuine Housing image loads
    await expect
      .poll(
        async () =>
          page.evaluate(() => {
            const imgs = Array.from(document.querySelectorAll("img"));
            const visibleImg = imgs.find(
              (i) => i.getBoundingClientRect().width > 0 && i.src.includes("housing")
            );
            return visibleImg ? visibleImg.complete && visibleImg.naturalWidth > 0 : false;
          }),
        { timeout: 8000 }
      )
      .toBe(true);

    // DeskPilot case study
    await page.getByRole("link", { name: "DeskPilot" }).first().click();
    await expect(page).toHaveURL(/\/projects\/deskpilot/);
    await expect(
      page.getByText(/Explanatory Workflow Diagram/i).first()
    ).toBeVisible();

    // Browser back navigation
    await page.goBack();
    await expect(page).toHaveURL(/\/projects\/housing-intelligence-platform/);
  });

  test("respects prefers-reduced-motion from initial load", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(2600);

    await expect(page.getByTestId("intelligence-core-fallback")).toBeVisible();
    await expect(page.locator("h1")).toBeVisible();
  });
});
