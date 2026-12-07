# نتایج کیفیت و کارایی

تاریخ snapshot: ۱ دسامبر ۲۰۲۶. این گزارش خروجی‌های محلی را از وضعیت workflow تعریف‌شده جدا می‌کند؛ CI راه‌دور در آن نوبت اجرا نشد. یافته‌های audit و نسخه‌های ذکرشده متعلق به همان snapshot هستند، نه وضعیت فعلی: وابستگی‌ها بعداً به `mongoose@8.24.10` و `next@15.5.29` ارتقا یافتند و audit این نسخه‌ها در این گزارش اجرا نشده است.

## کنترل‌های کد و build

| فرمان | نتیجه | جزئیات |
|---|---|---|
| `npm run lint` | PASS | ESLint Backend و Frontend بدون خطا؛ ۲۰٫۳۴ ثانیه |
| `npm run typecheck` | PASS | TypeScript Backend و تولید typeهای Route/TypeScript Frontend بدون خطا؛ ۴۰٫۹۹ ثانیه |
| `npm run build:backend` | PASS | build TypeScript موفق؛ ۳۱٫۴۹ ثانیه |
| `npm run build:frontend` | PASS | build production موفق با URL نمونهٔ HTTPS مطابق guard پروژه؛ ۲۸٫۹۲ ثانیه |
| `npm --prefix frontend run perf:budget` | PASS | مقادیر bundle و تصویر در [نتایج آزمون](./TEST_RESULTS.md)؛ زمان ثبت نشد |
| `npm --prefix frontend run test:jalali` | PASS | ۸ آزمون موفق؛ ۰٫۷۲ ثانیه |
| Playwright با `--workers=1` | PASS جز skip مستند | ۷۷ موفق، ۱ ردشدهٔ production-only؛ ۲۹۰٫۱۱ ثانیه؛ شرح در [نتایج آزمون](./TEST_RESULTS.md) |
| Backend `test:coverage` | PASS جز skip مستند | ۱۷۶ موفق، ۱ ردشده؛ ۸٫۵۵ ثانیه؛ پوشش در [نتایج آزمون](./TEST_RESULTS.md) |

اجرای تست Jalali دو هشدار غیرمسدودکنندهٔ Node.js دربارهٔ type stripping و نوع module نشان داد؛ فرمان موفق بود و فایل manifest برای رفع هشدارها تغییر نکرد.

## `npm audit`

اجرا برای وابستگی‌های production با `--omit=dev` انجام شد. exit code هر دو فرمان ۱ بود، چون یافتهٔ audit وجود داشت؛ packageها یا lockfileها تغییر داده نشدند.

| بخش | Info | Low | Moderate | High | Critical | یافته |
|---|---:|---:|---:|---:|---:|---|
| Backend | ۰ | ۰ | ۰ | ۱ | ۰ | `mongoose` نسخهٔ lockشدهٔ 8.24.5؛ چند advisory مرتبط، از جمله عدم اعمال `sanitizeFilter` در سطح connection و موارد inherited-property/prototype-pollution. بازهٔ گزارش‌شده `8.0.0–8.24.6`؛ `fixAvailable: true`. |
| Frontend | ۰ | ۰ | ۱ | ۰ | ۰ | `next` نسخهٔ lockشدهٔ 15.5.28؛ advisories شامل دورزدن رد SVG در image optimizer، مورد Edge `HttpOnly` و پاسخ‌های forwarded. بازهٔ گزارش‌شده `<=15.5.28`؛ `fixAvailable: true`. |

این نتایج audit وابستگی‌ها هستند؛ ارزیابی آسیب‌پذیری عملیاتی یا آزمون نفوذ محسوب نمی‌شوند. هیچ اقدامی برای ارتقای dependency در این کار انجام نشد.

## Lighthouse

Lighthouse CLI نسخهٔ 12.8.2 با Chromium نصب‌شدهٔ Playwright اجرا شد. هر مسیر با API fixture محلی و دادهٔ ساختگی بارگذاری شد؛ MongoDB، SMS و سرویس خارجی دخیل نبودند. Frontend در حالت `next dev` بود، بنابراین این نتایج اندازه‌گیری build production یا دادهٔ میدانی نیستند و برای تأیید هدف انتشار قابل استفاده نیستند. شبیه‌سازی Lighthouse در حالت mobile برابر 412×823 و desktop برابر 1350×940 بود. INP در navigation-only audit گزارش نشد.

| مسیر | حالت | امتیاز Performance | LCP (ms) | CLS | TBT (ms) | هدف LCP < 2500 ms | هدف CLS < 0.1 | INP < 200 ms |
|---|---|---:|---:|---:|---:|---|---|---|
| `/login` | Mobile | 0.45 | 17,792 | 0.000 | 3,627 | رد | قبول | اندازه‌گیری نشد |
| `/dashboard` | Mobile | 0.40 | 21,068 | 0.000 | 5,466 | رد | قبول | اندازه‌گیری نشد |
| `/transactions` | Mobile | 0.40 | 21,625 | 0.000 | 5,181 | رد | قبول | اندازه‌گیری نشد |
| `/budgets` | Mobile | 0.42 | 21,328 | 0.000 | 5,608 | رد | قبول | اندازه‌گیری نشد |
| `/reports` | Mobile | 0.42 | 20,765 | 0.000 | 5,654 | رد | قبول | اندازه‌گیری نشد |
| `/login` | Desktop | 0.53 | 3,384 | 0.000 | 939 | رد | قبول | اندازه‌گیری نشد |
| `/dashboard` | Desktop | 0.51 | 3,696 | 0.000 | 911 | رد | قبول | اندازه‌گیری نشد |
| `/transactions` | Desktop | 0.50 | 3,877 | 0.001 | 1,025 | رد | قبول | اندازه‌گیری نشد |
| `/budgets` | Desktop | 0.50 | 3,829 | 0.001 | 980 | رد | قبول | اندازه‌گیری نشد |
| `/reports` | Desktop | 0.51 | 3,806 | 0.001 | 961 | رد | قبول | اندازه‌گیری نشد |

**نتیجه:** در این محیط توسعه، LCP هدف را در هیچ‌یک از ده اندازه‌گیری برآورده نکرد؛ CLS در همهٔ اندازه‌گیری‌ها کمتر از 0.1 بود. INP از Lighthouse navigation audit به‌دست نیامد، پس ادعای قبولی/رد آن ممکن نیست. Next dev، بارگذاری اولیهٔ route و throttling شبیه‌سازی‌شده در اعداد دخیل‌اند؛ برای نتیجهٔ معتبر انتشار باید همین مسیرها با production build، API کنترل‌شده و اجرای مجدد سنجیده شوند. نتایج تاریخی homepage در `docs/04_Academic_and_Quality/Testing_and_Performance.md` مربوط به تاریخ/شرایط دیگری است و baseline هم‌شرایط این ده مسیر نیست.

## axe

`@axe-core/playwright` از قبل در وابستگی‌های توسعه نصب بود؛ package.json تغییر نکرد. نه مسیر login، OTP، dashboard، transactions، budgets، reminders، reports، settings و caregiver در سه حالت light/dark/high-contrast بررسی شدند: **۲۷ scan، صفر violation، صفر impact موردگزارش‌شده**. مجموعهٔ قوانین شامل `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` بود. این نتیجه گواهی انطباق WCAG یا آزمون فناوری کمکی واقعی نیست.

## مراحل workflow تعریف‌شده

طبق `.github/workflows/ci.yml`:

1. job `verify`: checkout، setup Node `22.14.0` و Mongo service `mongo:8.0` با replica set.
2. نصب با `npm ci` برای Backend و Frontend؛ آماده‌سازی replica set.
3. Backend typecheck و Frontend typecheck/route types؛ lint هر دو بخش.
4. Backend Vitest، Frontend Jalali tests؛ build Backend و Frontend.
5. frontend performance budget؛ `npm audit --omit=dev` برای هر دو بخش.
6. job `playwright`: نصب Frontend و Chromium، اجرای E2E با یک worker.

این جدول توصیف فایل workflow است؛ وضعیت اجرای GitHub Actions/commit خاص در این گزارش **تأیید نشده** است.
