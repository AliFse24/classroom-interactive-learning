const { test, expect } = require("@playwright/test");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const learningFile = pathToFileURL(path.resolve("dist/demo-learning.html")).href;
const assessmentFile = pathToFileURL(path.resolve("dist/demo-assessment.html")).href;

test.describe("Standalone learning HTML", () => {
  test("runs offline, supports navigation, reveal, quick check and theme toggle", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto(learningFile);

    await expect(page.locator("#product-title")).toHaveText("کاوش در الگوها");
    await expect(page.locator("#progress-label")).toHaveText("1 از 2");

    await page.getByRole("button", { name: "نمایش توضیح" }).click();
    await expect(page.locator(".reveal-content")).toBeVisible();

    await page.getByRole("button", { name: "ادامه" }).click();
    await expect(page.locator("#progress-label")).toHaveText("2 از 2");
    await page.locator('input[name="quick-q1"][value="1"]').check();
    await page.getByRole("button", { name: "بررسی پاسخ" }).click();
    await expect(page.locator(".feedback")).toContainText("درست است");

    await page.getByRole("button", { name: "حالت تیره" }).click();
    await expect(page.locator("#app")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "حالت روشن" }).click();
    await expect(page.locator("#app")).toHaveAttribute("data-theme", "light");
    await context.close();
  });

  test("fits a narrow mobile viewport without horizontal overflow", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 360, height: 800 } });
    const page = await context.newPage();
    await page.goto(learningFile);
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
    await context.close();
  });
});

test.describe("Standalone assessment HTML", () => {
  test("validates identity, grades Persian numerals and creates a diagnostic report offline", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(assessmentFile);

    await page.locator("#assessment-start").click();
    await expect(page.locator("#student-error")).toContainText("نام دانش‌آموز");
    await page.locator("#student-name").fill("دانش‌آموز نمونه");
    await page.locator("#assessment-start").click();

    await page.locator('input[name="q1"][value="10"]').check();
    await page.locator('input[name="q2"][value="2"]').check();
    await page.locator('input[name="q3"]').fill("۲۰");
    await page.locator('input[name="q4"]').fill("۱۴");
    await page.getByRole("button", { name: "ثبت پاسخ‌ها و ساخت کارنامه" }).click();

    await expect(page.locator("#report-panel")).toBeVisible();
    await expect(page.locator("#report-content")).toContainText("دانش‌آموز نمونه");
    await expect(page.locator("#report-content")).toContainText("پاسخ درست: 2 از 4");
    await expect(page.locator("#report-content")).toContainText("بازخورد پاسخ‌ها");
    await expect(page.locator("#report-content")).toContainText("ممکن است");
    await context.close();
  });

  test("does not produce a report while required answers are missing", async ({ browser }) => {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    await page.goto(assessmentFile);
    await page.locator("#student-name").fill("آزمون ناقص");
    await page.locator("#assessment-start").click();
    await page.getByRole("button", { name: "ثبت پاسخ‌ها و ساخت کارنامه" }).click();
    await expect(page.locator("#assessment-message")).toContainText("4 سؤال");
    await expect(page.locator("#report-panel")).toBeHidden();
    await context.close();
  });
});
