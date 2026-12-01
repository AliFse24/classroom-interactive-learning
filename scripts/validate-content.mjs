import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/validate-content.mjs <content.json>");
  process.exit(2);
}

let data;
try {
  data = JSON.parse(fs.readFileSync(file, "utf8"));
} catch (error) {
  console.error("JSON نامعتبر است:", error.message);
  process.exit(1);
}

if (!data || typeof data !== "object" || Array.isArray(data)) {
  console.error("ریشهٔ داده باید یک شیء JSON باشد.");
  process.exit(1);
}

const errors = [];
const requireValue = (condition, message) => { if (!condition) errors.push(message); };
const ids = new Set();
const unique = (id, label = "شناسه") => {
  requireValue(typeof id === "string" && id.trim().length > 0, label + " خالی یا نامعتبر است.");
  if (typeof id === "string" && id.trim()) {
    requireValue(!ids.has(id), "شناسهٔ تکراری: " + id);
    ids.add(id);
  }
};


requireValue(data.schemaVersion === "1.0", "schemaVersion باید 1.0 باشد.");
requireValue(Boolean(data.id && data.title && data.subject), "شناسه، عنوان و درس الزامی است.");
requireValue(["learning", "assessment"].includes(data.productType), "productType نامعتبر است.");
requireValue(data.language === "fa" && data.direction === "rtl", "زبان/جهت باید fa/rtl باشد.");
requireValue(["light", "dark"].includes(data.theme?.appearance || "light"), "حالت ظاهری باید light یا dark باشد.");

const objectiveIds = new Set();
requireValue(Array.isArray(data.objectives), "فهرست اهداف باید آرایه باشد.");
(Array.isArray(data.objectives) ? data.objectives : []).forEach((objective) => {
  unique(objective.id, "شناسهٔ هدف");
  objectiveIds.add(objective.id);
  requireValue(Boolean(objective.statement), "شرح هدف یادگیری خالی است: " + objective.id);
});

if (data.productType === "learning") {
  requireValue(Array.isArray(data.pages) && data.pages.length > 0, "صفحه‌ای تعریف نشده است.");
  (Array.isArray(data.pages) ? data.pages : []).forEach((page) => {
    unique(page.id, "شناسهٔ صفحه");
    requireValue(Boolean(page.title), "عنوان صفحه خالی است: " + page.id);
    requireValue(Array.isArray(page.blocks), "فهرست بلوک‌های صفحه معتبر نیست: " + page.id);
    (Array.isArray(page.blocks) ? page.blocks : []).forEach((block) => {
      unique(block.id, "شناسهٔ بلوک");
      requireValue(["paragraph", "heading", "callout", "list", "steps", "reveal", "quickCheck", "diagram", "timeline", "simulation", "activity"].includes(block.type), "نوع بلوک نامعتبر: " + block.type);
      if (["paragraph", "heading", "callout"].includes(block.type)) requireValue(typeof block.text === "string", "متن بلوک خالی/نامعتبر است: " + block.id);
      if (["list", "steps"].includes(block.type)) requireValue(Array.isArray(block.items) && block.items.length > 0, "فهرست آیتم‌ها خالی/نامعتبر است: " + block.id);
      if (block.type === "reveal") requireValue(typeof block.content === "string" && block.content.length > 0, "محتوای بخش نمایان‌شونده خالی است: " + block.id);
      if (block.type === "diagram") {
        requireValue(["earthquake-sequence", "egg-model", "earth-layers", "fault-cross-section", "impact-categories", "safety-stages", "waterwheel", "knowledge-fields", "astronomy-observation"].includes(block.variant), "گونهٔ نمودار پشتیبانی نمی‌شود: " + block.id);
        requireValue(typeof block.alt === "string" && block.alt.trim().length > 0, "متن جایگزین نمودار الزامی است: " + block.id);
        if (block.caption !== undefined) requireValue(typeof block.caption === "string", "زیرنویس نمودار نامعتبر است: " + block.id);
      }
      if (block.type === "simulation") {
        requireValue(block.variant === "fault-release", "گونهٔ شبیه‌سازی پشتیبانی نمی‌شود: " + block.id);
        requireValue(typeof block.intro === "string" && block.intro.trim().length > 0, "مقدمهٔ شبیه‌سازی الزامی است: " + block.id);
        requireValue(typeof block.alt === "string" && block.alt.trim().length > 0, "متن جایگزین شبیه‌سازی الزامی است: " + block.id);
        requireValue(typeof block.caveat === "string" && block.caveat.trim().length > 0, "محدودیت مدل شبیه‌سازی باید مشخص شود: " + block.id);
      }
      if (block.type === "timeline") {
        requireValue(Array.isArray(block.items) && block.items.length >= 2, "رویدادهای خط زمان ناقص است: " + block.id);
        (Array.isArray(block.items) ? block.items : []).forEach((item) => {
          unique(item.id, "شناسهٔ رویداد");
          requireValue(typeof item.label === "string" && item.label.trim().length > 0, "عنوان رویداد خالی است: " + block.id);
          requireValue(typeof item.timeLabel === "string" && item.timeLabel.trim().length > 0, "برچسب زمان خالی است: " + block.id);
          requireValue(typeof item.detail === "string" && item.detail.trim().length > 0, "توضیح رویداد خالی است: " + block.id);
          requireValue(typeof item.sourceLabel === "string" && item.sourceLabel.trim().length > 0, "منبع رویداد ثبت نشده است: " + block.id);
          requireValue(Number.isFinite(Number(item.startYear)) && Number.isFinite(Number(item.endYear)) && Number(item.endYear) >= Number(item.startYear), "بازهٔ زمانی نامعتبر است: " + block.id);
        });
      }

      if (block.type === "activity") {
        requireValue(["predict", "classify", "sequence"].includes(block.mode), "گونهٔ فعالیت پشتیبانی نمی‌شود: " + block.id);
        if (block.mode === "predict") {
          requireValue(Array.isArray(block.options) && block.options.length >= 2, "گزینه‌های پیش‌بینی ناقص است: " + block.id);
          requireValue(Number.isInteger(block.answerIndex) && block.answerIndex >= 0 && block.answerIndex < (block.options || []).length, "پاسخ پیش‌بینی نامعتبر است: " + block.id);
        }
        if (block.mode === "classify") {
          requireValue(Array.isArray(block.categories) && block.categories.length >= 2, "دسته‌های فعالیت ناقص است: " + block.id);
          requireValue(Array.isArray(block.items) && block.items.length >= 2, "کارت‌های فعالیت ناقص است: " + block.id);
          const categoryIds = new Set((block.categories || []).map(x => x.id));
          const itemIds = new Set();
          (block.items || []).forEach(item => {
            requireValue(typeof item.id === "string" && item.id.trim().length > 0 && !itemIds.has(item.id), "شناسهٔ کارت نامعتبر/تکراری است: " + block.id);
            itemIds.add(item.id);
            requireValue(typeof item.text === "string" && item.text.trim().length > 0, "متن کارت خالی است: " + block.id);
            requireValue(categoryIds.has(item.categoryId), "کارت به دستهٔ تعریف‌نشده ارجاع می‌دهد: " + block.id);
          });
          (block.categories || []).forEach(c => requireValue(typeof c.title === "string" && c.title.trim().length > 0, "عنوان دسته خالی است: " + block.id));
        }
        if (block.mode === "sequence") {
          requireValue(Array.isArray(block.items) && block.items.length >= 2, "مراحل فعالیت ناقص است: " + block.id);
          requireValue(Array.isArray(block.correctOrder) && block.correctOrder.length === (block.items || []).length, "ترتیب معیار ناقص است: " + block.id);
          const itemIds = (block.items || []).map(x => x.id);
          requireValue(new Set(itemIds).size === itemIds.length && block.correctOrder.every(id => itemIds.includes(id)) && new Set(block.correctOrder).size === itemIds.length, "ترتیب معیار باید همهٔ مراحل را دقیقاً یک‌بار داشته باشد: " + block.id);
        }
      }
      if (block.type === "quickCheck") {
        requireValue(Array.isArray(block.options) && block.options.length >= 2, "گزینه‌های پرسش کوتاه ناقص است: " + block.id);
        requireValue(Number.isInteger(block.answerIndex) && block.answerIndex >= 0 && block.answerIndex < (block.options || []).length, "پاسخ درست پرسش کوتاه خارج از محدوده است: " + block.id);
        (block.options || []).forEach((option) => requireValue(typeof option.text === "string" && option.text.length > 0, "متن گزینه خالی است: " + block.id));
      }
    });
  });
}

if (data.productType === "assessment") {
  const assessment = data.assessment;
  requireValue(Boolean(assessment && Array.isArray(assessment.questions) && assessment.questions.length > 0), "سؤال ارزشیابی تعریف نشده است.");
  requireValue(Boolean(assessment && Array.isArray(assessment.skills) && assessment.skills.length > 0), "مهارت ارزشیابی تعریف نشده است.");
  const rules = assessment?.rules || {};
  if (rules.minEvidence !== undefined) requireValue(Number.isInteger(rules.minEvidence) && rules.minEvidence >= 1, "حداقل شواهد مهارت نامعتبر است.");
  if (rules.masteryRatio !== undefined) requireValue(Number.isFinite(rules.masteryRatio) && rules.masteryRatio >= 0 && rules.masteryRatio <= 1, "آستانهٔ تسلط نامعتبر است.");
  if (rules.developingRatio !== undefined) requireValue(Number.isFinite(rules.developingRatio) && rules.developingRatio >= 0 && rules.developingRatio <= 1, "آستانهٔ در حال پیشرفت نامعتبر است.");
  if (rules.masteryRatio !== undefined && rules.developingRatio !== undefined) requireValue(rules.developingRatio <= rules.masteryRatio, "آستانهٔ پیشرفت نباید از آستانهٔ تسلط بیشتر باشد.");
  const skillIds = new Set();
  (Array.isArray(assessment?.skills) ? assessment.skills : []).forEach((skill) => {
    unique(skill.id, "شناسهٔ مهارت");
    skillIds.add(skill.id);
    requireValue(Boolean(skill.title), "عنوان مهارت خالی است: " + skill.id);
    if (skill.nextStep !== undefined) requireValue(typeof skill.nextStep === "string" && skill.nextStep.trim().length > 0, "گام بعدی مهارت نامعتبر است: " + skill.id);
  });
  (Array.isArray(assessment?.questions) ? assessment.questions : []).forEach((question) => {
    unique(question.id, "شناسهٔ سؤال");
    requireValue(Boolean(question.prompt && question.skillId), "متن یا مهارت سؤال خالی است: " + question.id);
    requireValue(Array.isArray(question.objectiveIds) && question.objectiveIds.length > 0, "سؤال باید دست‌کم به یک هدف متصل باشد: " + question.id);
    requireValue(typeof question.sourceRef === "string" && question.sourceRef.trim().length > 0, "منبع سؤال ثبت نشده است: " + question.id);
    requireValue(["easy", "medium", "hard"].includes(question.difficulty), "سطح دشواری سؤال نامعتبر است: " + question.id);
    requireValue(question.evidenceWeight === undefined || (Number.isFinite(Number(question.evidenceWeight)) && Number(question.evidenceWeight) > 0), "وزن شواهد سؤال نامعتبر است: " + question.id);
    requireValue(skillIds.has(question.skillId), "سؤال به مهارت تعریف‌نشده ارجاع می‌دهد: " + question.id);
    requireValue(["singleChoice", "trueFalse", "numeric", "shortText"].includes(question.type), "نوع سؤال پشتیبانی نمی‌شود: " + question.id);
    requireValue(question.answer !== undefined || question.type === "shortText", "کلید سؤال وجود ندارد: " + question.id);
    requireValue(typeof question.feedbackCorrect === "string" && question.feedbackCorrect.length > 0, "بازخورد پاسخ درست ناقص است: " + question.id);
    requireValue(typeof question.feedbackIncorrect === "string" && question.feedbackIncorrect.length > 0, "بازخورد پاسخ نادرست ناقص است: " + question.id);
    if (question.type === "singleChoice" || question.type === "trueFalse") {
      requireValue(Array.isArray(question.options) && question.options.length >= 2, "گزینه‌های سؤال ناقص است: " + question.id);
      const values = (question.options || []).map((option) => String(option.value));
      requireValue(values.includes(String(question.answer)), "پاسخ صحیح در گزینه‌ها وجود ندارد: " + question.id);
    }
    if (question.type === "numeric") {
      requireValue(Number.isFinite(Number(question.answer)), "پاسخ عددی نامعتبر است: " + question.id);
      requireValue(question.tolerance === undefined || (Number.isFinite(Number(question.tolerance)) && Number(question.tolerance) >= 0), "دامنهٔ پذیرش عددی نامعتبر است: " + question.id);
    }
    if (question.type === "shortText") requireValue(Array.isArray(question.acceptedAnswers) && question.acceptedAnswers.length > 0, "پاسخ‌های پذیرفته‌شدهٔ سؤال تشریحی کوتاه تعریف نشده‌اند: " + question.id);
    if (question.objectiveIds !== undefined) requireValue(Array.isArray(question.objectiveIds), "فهرست اهداف سؤال باید آرایه باشد: " + question.id);
    (Array.isArray(question.objectiveIds) ? question.objectiveIds : []).forEach((id) => requireValue(objectiveIds.has(id), "سؤال به هدف تعریف‌نشده ارجاع می‌دهد: " + question.id + " → " + id));
  });
}

if (errors.length) {
  console.error("اعتبارسنجی ناموفق:");
  errors.forEach((error) => console.error(" - " + error));
  process.exit(1);
}
console.log("محتوا معتبر است:", data.id);
