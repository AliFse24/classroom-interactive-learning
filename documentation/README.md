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

## پیاده‌سازی مرحلهٔ چهارم
- [گزارش پیاده‌سازی اولیهٔ هسته](reports/PHASE-04-IMPLEMENTATION.md)
- [کد هسته](../core/)
- [اسکریپت‌های اعتبارسنجی و ساخت](../scripts/)
- [نمونه‌های ساختگی](../lessons/demo/)
- [گردش‌کار بررسی خودکار](../.github/workflows/core-validation.yml)

## قاعدهٔ ثبت
برای هر مرحله گزارش مستقل شامل هدف، محدوده، منابع، اقدامات، یافته‌ها، تصمیم‌ها، فایل‌های ایجاد/تغییرکرده، آزمون‌ها، محدودیت‌ها و معیار پایان ثبت می‌شود. هر تغییر مهم در CHANGELOG نیز درج می‌شود. تصمیم‌های پایدار در decisions نگهداری می‌شوند.

## وضعیت
مراحل اول تا سوم از نظر ممیزی، استانداردها و مستندسازی معماری تکمیل شده‌اند. مرحلهٔ چهارم به‌صورت اسکلت اولیه پیاده‌سازی شده و بررسی خودکار ساختار کد، اعتبارسنجی داده‌های نمونه، تولید HTML و ممیزی ایستا با موفقیت انجام شده است. آزمون مرورگر، اجرای مستقیم file://، قطع اینترنت و ارزیابی دسترس‌پذیری در مرحلهٔ پنجم باقی مانده‌اند.
