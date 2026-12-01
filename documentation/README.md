# مستندات کلاس‌یار
این پوشه مرجع ثبت تصمیم‌ها، ساختار، استانداردها و گزارش پیشرفت پروژه است.

## استانداردهای مصوب مرحلهٔ دوم
- [سیستم طراحی رابط](standards/DESIGN-SYSTEM.md)
- [استانداردهای فنی](standards/TECHNICAL-STANDARDS.md)
- [استانداردهای طراحی آموزشی](standards/PEDAGOGICAL-STANDARDS.md)
- [استانداردهای ارزشیابی و کارنامه](standards/ASSESSMENT-AND-REPORT-STANDARDS.md)
- [کیفیت، دسترس‌پذیری و انتشار](standards/QUALITY-ACCESSIBILITY-AND-RELEASE.md)
- [گزارش مرحلهٔ دوم](reports/PHASE-02-STANDARDS-DRAFT.md)
- [تصمیم معماری ۰۰۲](decisions/ADR-002-DESIGN-SYSTEM-BOUNDARIES.md)

## اسناد معماری مرحلهٔ سوم
- [معماری کلان هسته](architecture/CORE-ARCHITECTURE.md)
- [قرارداد داده و محتوا](architecture/CONTENT-DATA-CONTRACTS.md)
- [ساختار مخزن و فرایند Build](architecture/REPOSITORY-AND-BUILD.md)
- [معماری ارزشیابی و کارنامه](architecture/ASSESSMENT-ENGINE.md)
- [راهبرد آزمون](architecture/TEST-STRATEGY.md)
- [تصمیم معماری ۰۰۳](decisions/ADR-003-SINGLE-FILE-HTML-DELIVERY.md)
- [گزارش مرحلهٔ سوم](reports/PHASE-03-CORE-ARCHITECTURE.md)

## پیاده‌سازی و آزمون هسته
- [گزارش مرحلهٔ چهارم: پیاده‌سازی اولیه](reports/PHASE-04-IMPLEMENTATION.md)
- [گزارش مرحلهٔ پنجم: آزمون و تثبیت نسخهٔ ۰.۱.۱](reports/PHASE-05-TEST-AND-STABILIZATION.md)
- [کد هسته](../core/)
- [اسکریپت‌های اعتبارسنجی، ساخت و ممیزی](../scripts/)
- [نمونه‌های ساختگی آموزش و ارزشیابی](../lessons/demo/)
- [آزمون‌های Playwright](../tests/)
- [گردش‌کار بررسی خودکار](../.github/workflows/core-validation.yml)

## محصولات و مستندات تولید محتوای مرحلهٔ ششم
- [فهرست محصولات HTML فاز ششم](../products/phase-06/index.html)
- [داده‌های آموزشی و ارزشیابی فاز ششم](../lessons/phase-06/)
- [برنامهٔ اجرایی تولید محتوا](reports/PHASE-06-CONTENT-PRODUCTION-PLAN.md)

## منابع محتوایی مرحلهٔ ششم
- [ثبت منابع، شناسایی صفحات و محدودهٔ دو درس](sources/PHASE-06-SOURCE-REGISTER.md)
- [برنامهٔ اجرایی تولید محتوای واقعی فاز ششم](reports/PHASE-06-CONTENT-PRODUCTION-PLAN.md)

## قاعدهٔ ثبت
برای هر مرحله گزارش مستقل شامل هدف، محدوده، منابع، اقدامات، یافته‌ها، تصمیم‌ها، فایل‌های ایجاد/تغییرکرده، آزمون‌ها، محدودیت‌ها و معیار پایان ثبت می‌شود. هر تغییر مهم در CHANGELOG نیز درج می‌شود. تصمیم‌های پایدار در decisions نگهداری می‌شوند.

## وضعیت
مراحل اول تا سوم از نظر ممیزی، استانداردها و مستندسازی معماری تکمیل شده‌اند. هستهٔ ۰.۱.۱ پیاده‌سازی شده و اعتبارسنجی، ساخت و ممیزی HTML مستقل همراه با پنج سناریوی مرورگر در Chromium و پنج سناریو در Firefox با موفقیت انجام شده‌اند. بازبینی انسانی کامل، آزمون دستگاه واقعی، screen reader، Edge و Safari/iOS هنوز باز هستند. تولید دو آموزش و چهار ارزشیابی مستقل در مرحلهٔ ششم آغاز شده؛ خروجی‌های اولیه ساخته شده‌اند و آزمون‌های خودکار Chromium و Firefox با ۹ سناریو در هر مرورگر موفق شده‌اند؛ بازبینی معلم و آزمون دستگاه واقعی همچنان باز است. [گزارش پیاده‌سازی و QA فاز ششم](reports/PHASE-06-IMPLEMENTATION-AND-QA.md).
