import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/audit-output.mjs <output.html>");
  process.exit(2);
}
const html = fs.readFileSync(file, "utf8");
const checks = [
  [/<script[^>]+src=/i, "اسکریپت خارجی"],
  [/<link[^>]+href=/i, "stylesheet خارجی"],
  [/<(?:img|iframe)[^>]+src=["']https?:/i, "رسانهٔ خارجی"],
  [/@import\s+url\s*\(/i, "CSS import خارجی"],
  [/url\(\s*["']?https?:/i, "دارایی خارجی در CSS"],
  [/\bfetch\s*\(/i, "درخواست fetch"],
  [/\bXMLHttpRequest\b/i, "XMLHttpRequest"],
  [/\bWebSocket\b/i, "WebSocket"],
  [/\beval\s*\(/i, "eval"],
  [/new\s+Function\s*\(/i, "new Function"],
  [/\son[a-z]+\s*=/i, "event handler درون‌خطی"]
];
const errors = checks.filter(([pattern]) => pattern.test(html)).map(([, message]) => message);
if (!/<html[^>]+lang=["']fa["']/i.test(html)) errors.push("زبان سند fa تعریف نشده است.");
if (!/<html[^>]+dir=["']rtl["']/i.test(html)) errors.push("جهت سند rtl تعریف نشده است.");
if (!/<meta[^>]+name=["']viewport["']/i.test(html)) errors.push("meta viewport وجود ندارد.");
if (!html.includes('id="lesson-data"')) errors.push("دادهٔ درون‌خطی یافت نشد.");
if (!html.includes("DOMContentLoaded")) errors.push("راه‌انداز هسته یافت نشد.");
if (html.includes("/*CSS*/") || html.includes("/*DATA*/") || html.includes("/*JS*/")) errors.push("جای‌نگهدار build باقی مانده است.");

if (errors.length) {
  console.error("ممیزی ناموفق:", errors.join("، "));
  process.exit(1);
}
console.log("ممیزی ایستای خروجی گذشت؛ این نتیجه جایگزین آزمون مرورگر، file:// و بررسی انسانی نیست.");
