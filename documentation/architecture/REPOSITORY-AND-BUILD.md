# ساختار مخزن و فرایند تولید HTML مستقل
نسخه ۱.۰ | مرحلهٔ سوم | ۱۴۰۵/۰۹/۱۰

## ۱. تصمیم اصلی
کد منبع برای نگهداری ماژولار است، اما فایل تحویلی هر محصول فقط یک HTML مستقل خواهد بود. این تفکیک اجازه می‌دهد توسعه و آزمون منظم باشد، بی‌آنکه دانش‌آموز چند فایل دریافت کند.

## ۲. ساختار پیشنهادی مخزن
```text
/
├── README.md
├── core/
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── base.css
│   │   ├── components.css
│   │   └── themes.css
│   ├── scripts/
│   │   ├── app-shell.js
│   │   ├── content-renderer.js
│   │   ├── navigation.js
│   │   ├── interaction-registry.js
│   │   ├── assessment-engine.js
│   │   ├── report-builder.js
│   │   └── accessibility.js
│   └── templates/
│       ├── learning.html
│       └── assessment.html
├── lessons/
│   ├── science/
│   │   └── earthquake/
│   │       ├── content.json
│   │       ├── assets/
│   │       └── README.md
│   └── social-studies/
│       └── history-intro/
│           ├── content.json
│           ├── assets/
│           └── README.md
├── fonts/
│   ├── vazirmatn/
│   ├── b-nazanin/
│   └── stix-two-math/
├── scripts/
│   ├── validate-content.mjs
│   ├── build-html.mjs
│   └── audit-output.mjs
├── tests/
│   ├── unit/
│   ├── fixtures/
│   └── browser/
├── dist/
│   └── (generated HTML files)
└── documentation/
    ├── architecture/
    ├── decisions/
    ├── reports/
    └── standards/
```

این ساختار مقصد معماری است، نه گزارش وضعیت فعلی فایل‌های مخزن. پوشه‌ها هنگام پیاده‌سازی و با توجه به نیاز واقعی ایجاد می‌شوند.

## ۳. فرایند Build
۱. دریافت content.json و فایل‌های منبع همان درس.
۲. اعتبارسنجی schema، شناسه‌ها، ارجاعات، انواع بلوک‌ها، interactionKeyها و منابع.
۳. انتخاب قالب learning یا assessment و توکن‌های پوسته.
۴. درج محتوای داده در قالب به شکل دادهٔ غیرقابل اجرا و امن.
۵. ادغام CSS و JavaScript لازم درون سند.
۶. تعبیهٔ فونت و رسانهٔ ضروری در HTML؛ تبدیل SVGهای تأییدشده به inline SVG و دارایی‌های باینری لازم به data URI.
۷. تولید HTML نهایی با عنوان، metadata و نسخهٔ build.
۸. اجرای audit-output برای کشف وابستگی‌های خارجی، مسیرهای شکسته، ارجاعات باقیمانده و کدهای ممنوع.
۹. اجرای آزمون دستی در مرورگر با بازکردن مستقیم فایل.

## ۴. ابزار ساخت
در نسخهٔ اول، اسکریپت‌های build با قابلیت‌های استاندارد Node.js و بدون وابستگی اجرایی مرورگر طراحی می‌شوند. اگر در ادامه ابزار یا کتابخانه‌ای اضافه شد، باید دلیل، نسخه، مجوز و اثر آن بر خروجی تک‌فایل ثبت شود. Node.js فقط برای توسعه و ساخت لازم است؛ دانش‌آموز برای اجرای HTML به Node یا نصب نرم‌افزار نیاز ندارد.

## ۵. فونت‌ها
فایل‌های واقعی Vazirmatn، B Nazanin و STIX Two Math باید در مخزن منابع محلی یا مسیر مدیریت‌شدهٔ مجاز قرار گیرند. مجوز دقیق هر نسخه قبل از commit بررسی و ثبت می‌شود. Build فقط وزن‌ها و زیرمجموعه‌های لازم را embed می‌کند. حجم خروجی و نمایش در Firefox/Chrome/Edge و موبایل سنجیده می‌شود. تا زمان دریافت فایل واقعی، نام فونت در استاندارد به معنی تأیید مجوز یا آزمون نیست.

## ۶. نام‌گذاری خروجی
الگوی پیشنهادی:
- `science-grade6-earthquake-learning.html`
- `social-studies-grade6-history-intro-learning.html`
- `science-grade6-earthquake-assessment.html`

نام فایل لاتین و پایدار باشد؛ عنوان فارسی در خود صفحه و metadata نمایش داده شود.

## ۷. انتشار
GitHub Pages نسخهٔ وب همان HTML مستقل را میزبانی می‌کند. نسخهٔ محلی نیز همان فایل است و نباید نسخهٔ متفاوتی با وابستگی اضافه تولید شود. پوشهٔ dist فقط خروجی‌های بازبینی‌شده را در بر می‌گیرد؛ فایل‌های موقت و نسخه‌های آزمایشی عمومی نمی‌شوند.

## ۸. معیار پذیرش
فایل نهایی بدون پوشهٔ همراه باز شود؛ در حالت قطع اینترنت تمام محتوای ضروری در دسترس باشد؛ Network درخواست ضروری نداشته باشد؛ نام و نسخهٔ درس قابل شناسایی باشد؛ و سورس توسعه برای نگهداری باقی بماند.
