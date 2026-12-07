const { test, expect } = require("@playwright/test");
const path = require("node:path");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");

const learningFile = pathToFileURL(path.resolve("dist/demo-learning.html")).href;
const assessmentFile = pathToFileURL(path.resolve("dist/demo-assessment.html")).href;

async function openHtml(page, fileUrl) {
  await page.goto(fileUrl);
}

test.describe("Standalone learning HTML", () => {
  test("runs offline, supports navigation, reveal, quick check and theme toggle", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await openHtml(page, learningFile);

    await expect(page.locator("#product-title")).toHaveText("کاوش در الگوها");
    await expect(page.locator("#progress-label")).toHaveText("1 از 2");

    await page.getByRole("button", { name: "نمایش توضیح" }).click();
    await expect(page.locator(".reveal-content")).toBeVisible();

    await page.getByRole("button", { name: "ادامه" }).click();
    await expect(page.locator("#progress-label")).toHaveText("2 از 2");
    await expect(page.locator(".progress-track")).toHaveAttribute("aria-valuenow", "100");
    await page.locator('input[name="quick-q1"][value="0"]').check();
    await page.getByRole("button", { name: "بررسی پاسخ" }).click();
    await expect(page.getByRole("button", { name: "دوباره بررسی کن" })).toBeVisible();
    await expect(page.locator('input[name="quick-q1"][value="1"]')).toBeEnabled();
    await page.locator('input[name="quick-q1"][value="1"]').check();
    await page.getByRole("button", { name: "دوباره بررسی کن" }).click();
    await expect(page.locator(".feedback")).toContainText("درست است");
    await expect(page.locator(".diagram svg")).toBeVisible();
    await expect(page.locator(".timeline-row")).toHaveCount(2);
    await page.getByRole("button", { name: /رویداد دوم/ }).click();
    await expect(page.locator(".timeline-detail")).toContainText("توضیح نمونهٔ رویداد دوم");


    await page.getByRole("button", { name: "حالت تیره" }).click();
    await expect(page.locator("#app")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "حالت روشن" }).click();
    await expect(page.locator("#app")).toHaveAttribute("data-theme", "light");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await context.close();
  });

  test("supports keyboard skip navigation", async ({ browser }) => {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    await page.goto(learningFile);
    await page.locator(".skip-link").focus();
    await expect(page.getByRole("link", { name: "رفتن به محتوای اصلی" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();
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
    await openHtml(page, assessmentFile);

    await page.locator("#assessment-start").click();
    await expect(page.locator("#student-error")).toContainText("نام و نام خانوادگی");
    await page.locator("#student-name").fill("دانش‌آموز نمونه");
    await page.locator("#assessment-start").click();

    await page.locator('input[name="q1"][value="10"]').check();
    await page.locator('input[name="q2"][value="2"]').check();
    await page.locator('input[name="q3"]').fill("۲۰");
    await page.locator('input[name="q4"]').fill("١٥");
    await page.locator('input[name="q5"][value="true"]').check();
    await page.locator('input[name="q6"]').fill("دو");
    await page.getByRole("button", { name: "ثبت پاسخ‌ها و صدور کارنامه" }).click();

    await expect(page.locator("#report-panel")).toBeVisible();
    await expect(page.locator("#report-panel")).toBeFocused();
    await expect(page.locator("#report-content")).toContainText("دانش‌آموز نمونه");
    await expect(page.locator("#report-content")).toContainText("5 از 6");
    await expect(page.locator("#report-content")).toContainText("بررسی تک‌تک پاسخ‌ها");
    await expect(page.locator("#report-content")).toContainText("وضعیت مهارت‌ها");
    await expect(page.locator("#report-content")).toContainText("گام بعدی");
    await expect(page.locator("#report-content")).toContainText("پاسخ ثبت‌شده:");
    await page.emulateMedia({ media: "print" });
    await expect(page.locator("#report-content")).toBeVisible();
    await expect(page.locator("#report-actions")).toBeHidden();
    await context.close();
  });

  test("does not produce a report while required answers are missing", async ({ browser }) => {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    await page.goto(assessmentFile);
    await page.locator("#student-name").fill("آزمون ناقص");
    await page.locator("#assessment-start").click();
    await page.getByRole("button", { name: "ثبت پاسخ‌ها و صدور کارنامه" }).click();
    await expect(page.locator("#assessment-message")).toContainText("۶ سؤال");
    await expect(page.locator("#assessment-message")).toContainText("۱، ۲، ۳، ۴، ۵، ۶");
    await expect(page.locator("#assessment-questions fieldset").first()).toHaveClass(/missing-answer/);
    await expect(page.locator("#report-panel")).toBeHidden();
    await context.close();
  });
});

const phase6IndexFile = pathToFileURL(path.resolve("products/phase-06/index.html")).href;
const phase6ScienceFile = pathToFileURL(path.resolve("dist/phase-06/science-earth-pulse.html")).href;
const phase6SocialFile = pathToFileURL(path.resolve("dist/phase-06/social-islamic-science.html")).href;
const phase6AssessmentFiles = [
  "lessons/phase-06/science-session-1-assessment.json",
  "lessons/phase-06/science-session-2-assessment.json",
  "lessons/phase-06/social-session-1-assessment.json",
  "lessons/phase-06/social-session-2-assessment.json"
].map(file => ({
  url: pathToFileURL(path.resolve("dist/phase-06/" + path.basename(file).replace(".json", ".html"))).href,
  data: JSON.parse(fs.readFileSync(path.resolve(file), "utf8"))
}));

test.describe("Phase 6 standalone products", () => {
  test("landing page presents both subjects and all learning and assessment links", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(phase6IndexFile);
    await expect(page.getByRole("heading", { name: "هر درس، یک تجربهٔ یادگیری" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "زمین پویا" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "پیشرفت علوم و فنون در دورهٔ اسلامی" })).toBeVisible();
    await expect(page.locator(".resource")).toHaveCount(6);
    await expect(page.locator("body")).not.toContainText("بازبینی معلم");
    await context.close();
  });

  test("science lesson connects to the previous lesson and runs the fault simulation offline", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(phase6ScienceFile);
    await expect(page.locator("#product-title")).toHaveText("زمین پویا | زمین‌لرزه، امواج و آمادگی");
    await expect(page.locator("body")).not.toContainText("منبع:");
    await page.getByRole("button", { name: "پیوند با درس قبل | سفر به اعماق زمین" }).click();
    await expect(page.locator(".diagram-earth-layers svg")).toBeVisible();
    await page.getByRole("button", { name: "آزمایش مجازی | از نیرو تا موج" }).click();
    await expect(page.locator(".simulation-fault svg")).toBeVisible();
    for (let i = 0; i < 7; i++) await page.getByRole("button", { name: "افزایش نیرو" }).click();
    await expect(page.getByRole("button", { name: "رهاسازی ناگهانی" })).toBeEnabled();
    await page.getByRole("button", { name: "رهاسازی ناگهانی" }).click();
    await expect(page.locator(".wave-pulse")).toHaveCount(3);
    await expect(page.locator(".simulation-status")).toContainText("شکست و لغزش");
    await context.close();
  });

  test("social studies timeline is interactive without editorial source labels offline", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(phase6SocialFile);
    await expect(page.locator("#product-title")).toHaveText("پیشرفت علوم و فنون در دورهٔ اسلامی");
    await page.getByRole("button", { name: "خط زمان | رویدادها و زندگی دانشمندان" }).click();
    await expect(page.locator(".timeline-row")).toHaveCount(7);
    await page.getByRole("button", { name: /زندگی خیام/ }).click();
    await expect(page.locator(".timeline-detail")).toContainText("۴۲۹ تا ۴۵۰");
    await expect(page.locator(".timeline-detail")).not.toContainText("چاپی ۶۵");
    await expect(page.locator(".timeline-source")).toHaveCount(0);
    const finalRail = await page.locator(".timeline-row").last().locator(".timeline-rail").boundingBox();
    const finalBar = await page.locator(".timeline-row").last().locator(".timeline-bar").boundingBox();
    expect(finalBar.x + finalBar.width).toBeLessThanOrEqual(finalRail.x + finalRail.width + 1);
    await context.close();
  });



  test("incorrect science answer is marked red and shows the correct answer", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    const file = pathToFileURL(path.resolve("dist/phase-06/science-session-1-assessment.html")).href;
    await page.goto(file);
    await page.locator("#student-name").fill("آزمون بازخورد");
    await page.locator("#assessment-start").click();
    const data = JSON.parse(fs.readFileSync(path.resolve("lessons/phase-06/science-session-1-assessment.json"), "utf8"));
    for (const q of data.assessment.questions) {
      const value = q.id === "S1-Q04" ? "1" : String(q.answer);
      await page.locator('input[type="radio"][name="' + q.id + '"][value="' + value + '"]').check();
    }
    await page.getByRole("button", { name: "ثبت پاسخ‌ها و صدور کارنامه" }).click();
    await expect(page.locator(".question-feedback.is-incorrect")).toHaveCount(1);
    await expect(page.locator(".answer-wrong")).toContainText("پیش‌بینی آب‌وهوای روزانه");
    await expect(page.locator(".answer-key")).toContainText("شناخت ویژگی لایه‌های درونی زمین");
    await expect(page.locator(".feedback-bad")).toBeVisible();
    await context.close();
  });

  test("all four session assessments create local reports offline", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    for (const file of phase6AssessmentFiles) {
      await page.goto(file.url);
      await page.locator("#student-name").fill("دانش‌آموز آزمون فنی");
      await page.locator("#assessment-start").click();
      for (const question of file.data.assessment.questions) {
        await page.locator('input[type="radio"][name="' + question.id + '"][value="' + question.answer + '"]').check();
      }
      await page.getByRole("button", { name: "ثبت پاسخ‌ها و صدور کارنامه" }).click();
      await expect(page.locator("#report-panel")).toBeVisible();
      await expect(page.locator("#report-content")).toContainText("دانش‌آموز آزمون فنی");
      await expect(page.locator("#report-content")).not.toContainText("منبع:");
    }
    await context.close();
  });


  test("science learning activities allow prediction retries, classification correction and sequencing", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(phase6ScienceFile);

    await page.getByRole("button", { name: "آزمایش مجازی | از نیرو تا موج" }).click();
    const prediction = page.locator('[data-block-id="sci-simulation-prediction"]');
    await prediction.locator('input[value="1"]').check();
    await prediction.getByRole("button", { name: "بررسی پاسخ" }).click();
    await expect(prediction.locator(".activity-feedback")).toContainText("دوباره فکر کن");
    await expect(prediction.locator('input[value="0"]')).toBeEnabled();
    await prediction.locator('input[value="0"]').check();
    await prediction.getByRole("button", { name: "بررسی پاسخ" }).click();
    await expect(prediction.locator(".activity-feedback")).toContainText("پیش‌بینی درست است");

    await page.getByRole("button", { name: "پیامدهای زمین‌لرزه" }).click();
    const classify = page.locator('[data-block-id="sci-effects-classify-activity"]');
    const pairs = [
      ["آلودگی آب‌ها","اجتماعی"],["شیوع بیماری‌های واگیر","بهداشتی"],
      ["ریزش آوار","ساختمانی"],["شکستن سد","ساختمانی"],
      ["از دست دادن عزیزان","اجتماعی"],["بیکاری","اجتماعی"]
    ];
    for (const [item,category] of pairs) {
      await classify.getByRole("button", { name: new RegExp(item) }).click();
      await classify.getByRole("button", { name: category, exact: true }).click();
    }
    await classify.getByRole("button", { name: "بررسی پاسخ" }).click();
    await expect(classify.locator(".activity-item.is-incorrect")).toHaveCount(1);
    await classify.getByRole("button", { name: /آلودگی آب‌ها/ }).click();
    await classify.getByRole("button", { name: "بهداشتی", exact: true }).click();
    await classify.getByRole("button", { name: "بررسی پاسخ" }).click();
    await expect(classify.locator(".activity-item.is-correct")).toHaveCount(6);

    await page.getByRole("button", { name: "شکستگی مواد و امواج لرزه‌ای" }).click();
    const sequence = page.locator('[data-block-id="sci-waves-order-activity"]');
    await sequence.getByRole("button", { name: "بررسی پاسخ" }).click();
    await expect(sequence.locator(".activity-sequence-row.is-incorrect")).toHaveCount(4);
    await sequence.locator(".activity-sequence-row").filter({ hasText: "وارد شدن نیرو به بخش شکننده" }).getByRole("button", { name: "انتقال وارد شدن نیرو به بخش شکننده به بالا" }).click();
    await sequence.locator(".activity-sequence-row").filter({ hasText: "شکستن سنگ‌ها یا بخش‌هایی از سنگ‌کره" }).getByRole("button", { name: "انتقال شکستن سنگ‌ها یا بخش‌هایی از سنگ‌کره به بالا" }).click();
    await sequence.locator(".activity-sequence-row").filter({ hasText: "شکستن سنگ‌ها یا بخش‌هایی از سنگ‌کره" }).getByRole("button", { name: "انتقال شکستن سنگ‌ها یا بخش‌هایی از سنگ‌کره به بالا" }).click();
    await sequence.getByRole("button", { name: "بررسی پاسخ" }).click();
    await expect(sequence.locator(".activity-sequence-row.is-correct")).toHaveCount(4);
    await context.close();
  });

  test("social studies century activity contains seven historical dates", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(phase6SocialFile);
    await page.getByRole("button", { name: "خط زمان | رویدادها و زندگی دانشمندان" }).click();
    const activity = page.locator('[data-block-id="soc-century-classify-activity"]');
    await expect(activity.locator(".activity-item")).toHaveCount(7);
    await expect(activity.locator(".activity-category")).toHaveCount(7);
    await expect(activity).toContainText("سال ۱۳۲ هجری");
    await expect(activity).toContainText("سال ۶۱۶ هجری");
    await context.close();
  });

  test("social timeline fits a narrow mobile viewport", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 360, height: 800 } });
    const page = await context.newPage();
    await page.goto(phase6SocialFile);
    await page.getByRole("button", { name: "خط زمان | رویدادها و زندگی دانشمندان" }).click();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
    await context.close();
  });
});


const sessionArchive = pathToFileURL(path.resolve("products/virtual-classes/index.html")).href;
const session02Index = pathToFileURL(path.resolve("products/virtual-session-02/index.html")).href;
const session02Social = pathToFileURL(path.resolve("products/virtual-session-02/social-studies.html")).href;
const session02Persian = pathToFileURL(path.resolve("products/virtual-session-02/persian.html")).href;
const session02Math = pathToFileURL(path.resolve("products/virtual-session-02/mathematics.html")).href;

test.describe("Virtual session 02 products", () => {
  test("archive keeps the first session and links the second session", async ({ browser }) => {
    const context = await browser.newContext({ offline: true, viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(sessionArchive);
    await expect(page.getByRole("heading", { name: "دروس تعاملی کلاس‌های مجازی" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "دروس تعاملی جلسهٔ اول مجازی" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "دروس تعاملی جلسهٔ دوم مجازی (امروز)" })).toBeVisible();
    await expect(page.locator('a[href="../phase-06/social-islamic-science.html"]')).toHaveCount(1);
    await expect(page.locator('a[href="../virtual-session-02/social-studies.html"]')).toHaveCount(1);
    await context.close();
  });

  test("session 02 index links all three lessons and assessments", async ({ browser }) => {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    await page.goto(session02Index);
    await expect(page.locator("a[href$='social-studies.html']")).toHaveCount(1);
    await expect(page.locator("a[href$='persian.html']")).toHaveCount(1);
    await expect(page.locator("a[href$='mathematics.html']")).toHaveCount(1);
    await expect(page.locator("a[href$='social-assessment.html']")).toHaveCount(1);
    await expect(page.locator("a[href$='persian-assessment.html']")).toHaveCount(1);
    await expect(page.locator("a[href$='mathematics-assessment.html']")).toHaveCount(1);
    await context.close();
  });

  test("social lesson uses the previous lesson as a bridge and teaches the six textbook factors", async ({ browser }) => {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    await page.goto(session02Social);
    await expect(page.locator("h1")).toContainText("چه عواملی موجب گسترش علوم و فنون");
    await expect(page.locator("body")).toContainText("جزری");
    await page.getByRole("button", { name: /نیازهای جوامع/ }).click();
    await expect(page.locator(".page.active")).toContainText("اسطرلاب");
    await page.getByRole("button", { name: /ترجمه/ }).click();
    await expect(page.locator(".page.active")).toContainText("زبان عربی");
    await page.getByRole("button", { name: /تجارت و کاغذسازی/ }).click();
    await expect(page.locator(".page.active")).toContainText("چینی‌ها");
    await context.close();
  });

  test("Persian lesson preserves the textbook verse", async ({ browser }) => {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    await page.goto(session02Persian);
    await expect(page.locator("body")).toContainText("چو کسب علم کردی، در عمل کوش");
    await expect(page.locator("body")).toContainText("که علم بی‌عمل، زهری است بی‌نوش");
    await expect(page.locator("body")).toContainText("هفت رسید");
    await context.close();
  });

  test("mathematics lesson includes the core fraction models and page 42 review", async ({ browser }) => {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    await page.goto(session02Math);
    await expect(page.locator("body")).toContainText("۳/۵ × ۱/۳");
    await page.getByRole("button", { name: /معکوس و مقایسه/ }).click();
    await expect(page.locator(".page.active")).toContainText("۱ ÷ ۱/۵ = ۵");
    await page.getByRole("button", { name: /ضرب و تقسیم/ }).click();
    await expect(page.locator(".page.active")).toContainText("۲/۳ ÷ ۴/۵");
    await page.getByRole("button", { name: /مسئله و هندسه/ }).click();
    await expect(page.locator(".page.active")).toContainText("امید ۱/۵ عیدی");
    await expect(page.locator(".page.active")).toContainText("مجموع کسرهای هر سطر");
    await page.getByRole("button", { name: /تمرین پایانی/ }).click();
    await expect(page.locator(".page.active")).toContainText("مخزن ۱۷۱ لیتری");
    await expect(page.locator(".page.active")).toContainText("۲۰ کیلومتر");
    await context.close();
  });

  for (const [subject, file, firstQuestion] of [
    ["social", "social-assessment.html", "s1"],
    ["persian", "persian-assessment.html", "p1"],
    ["math", "mathematics-assessment.html", "m1"]
  ]) {
    test(subject + " assessment produces a local report and marks wrong answers red", async ({ browser }) => {
      const context = await browser.newContext({ offline: true });
      const page = await context.newPage();
      await page.goto(pathToFileURL(path.resolve("products/virtual-session-02/" + file)).href);
      await page.locator("#student").fill("دانش‌آموز آزمون");
      const answers = {
        social: [1, 1, 0, 0, 0, 0, 0, 0],
        persian: [1, 0, 0, 0, 0, 0, 0, 0],
        math: [1, 0, 0, 0, 0, 0, 0, 0]
      }[subject];
      const prefix = subject === "social" ? "s" : subject === "persian" ? "p" : "m";
      for (let i = 0; i < answers.length; i++) {
        await page.locator('input[name="' + prefix + (i + 1) + '"][value="' + answers[i] + '"]').check();
      }
      await page.locator("#form button[type='submit']").click();
      await expect(page.locator("#report")).toBeVisible();
      await expect(page.locator("#studentName")).toContainText("دانش‌آموز آزمون");
      await expect(page.locator(".q.wrong").first()).toBeVisible();
      await expect(page.locator(".q.right").first()).toBeVisible();
      await context.close();
    });
  }
});
