# نتایج آزمون و ردیابی نیازمندی‌ها

## آخرین بررسی پیش از ارائه (۷ دسامبر ۲۰۲۶)

این اجرا جدیدترین snapshot آزمون این checkout است و نتیجه‌های تاریخی پایین‌تر را برای وضعیت فعلی supersede می‌کند. آزمون Backend فقط به MongoDB محلی `127.0.0.1:27017/asoudeh_test` وصل شد؛ شبیه‌ساز OTP و SMS Sandbox خاموش بودند و SMS واقعی ارسال نشد.

| بررسی | نتیجه |
|---|---|
| `npm run lint` | موفق |
| `npm run typecheck` | موفق |
| `npm run test:backend` | ۱۷۶ موفق، ۱ ردشده؛ آزمون اختیاری SMS Sandbox |
| `npm --prefix frontend run test:jalali` | ۸ موفق |
| `npm run build:backend` و `npm run build:frontend` | هر دو موفق |
| `npm --prefix frontend run perf:budget` | موفق: JS کل ۱٬۱۹۶٬۲۷۵/۱٬۴۰۰٬۰۰۰ بایت؛ بزرگ‌ترین JS برابر ۲۱۹٬۰۱۱/۳۰۰٬۰۰۰؛ تصاویر public برابر ۱۶۳٬۲۸۵/۲۰۰٬۰۰۰؛ بزرگ‌ترین تصویر ۴۹٬۳۵۷/۱۰۰٬۰۰۰ |
| `npm audit --omit=dev --prefix backend` و معادل frontend | هر دو: صفر آسیب‌پذیری |
| Playwright کامل، یک worker | ۷۱ موفق، ۷ ناموفق، ۱ ردشده؛ ۱۶٫۲ دقیقه |

هفت شکست اجرای کامل: axe صفحهٔ تراکنش‌ها، انتقال focus به FAQ، ناوبری routeهای App Shell، ناوبری راهنما پس از ورود OTP، دو آزمون صفحات عمومی و آزمون واکنش‌گرایی. چهار مورد نخست در اجرای متمرکز دوباره موفق شدند؛ سه مورد دیگر در تکرار متمرکز و یک اجرای جدا روی پورت ۳۰۰۱ نیز شکست خوردند. شکست‌های باقی‌مانده در حلقه‌های ناوبری شامل timeout هنگام بارگذاری/ارزیابی صفحه یا `ERR_ABORTED` در انتقال به `/transactions` بودند؛ گاهی DOM صفحه در گزارش خطا حاضر بود، اما آزمون تا پایان timeout پیش نرفت. علت ریشه‌ای این سه مورد در این بررسی اثبات نشد و نباید صرفاً به‌عنوان flakiness یا مشکل محیطی تلقی شوند.

**وضعیت ارائه:** lint، typecheck، buildها، آزمون Backend، آزمون‌های Jalali، بودجهٔ frontend و audit وابستگی‌های production موفق‌اند؛ اما کل suite مرورگر سبز نیست. پیش از ادعای تأیید کامل رابط، سه مورد باقی‌مانده نیازمند بررسی جداگانه‌اند. آزمون PWA تولیدی در اجرای development عمداً skip شده و در این بررسی اجرا نشد.

فرمان اجرای کامل از پوشهٔ `frontend`:

```powershell
.\node_modules\.bin\playwright.cmd test --workers=1
```

آزمون‌های ناموفق با `--grep` به‌صورت متمرکز تکرار شدند؛ سه مورد باقی‌مانده همچنین با `PORT=3001` و `PLAYWRIGHT_BASE_URL=http://localhost:3001` روی سرور جدا دوباره اجرا شدند. انتظارها و timeoutهای آزمون برای سبزشدن تغییر داده نشدند.

---

تاریخ اجرا: ۱ دسامبر ۲۰۲۶، محیط محلی Windows. این گزارش snapshot همان اجراست؛ نتیجهٔ تاریخی را با وضعیت اجرای بعدی یا production یکی نگیرید.
هدف MongoDB: فقط `127.0.0.1:27017/asoudeh_test`؛ MongoDB محلی 8.2.3. نسخهٔ CI در `.github/workflows/ci.yml`، `mongo:8.0` است؛ بنابراین نسخهٔ محلی دقیقاً با CI یکسان نبود. Docker در محیط موجود نبود. هیچ SMS واقعی ارسال نشد؛ شبیه‌ساز OTP و اجرای Sandbox خاموش بودند.

## خلاصهٔ اجرا

| لایه | نتیجهٔ آزمون | زمان ثبت‌شده | پوشش |
|---|---:|---:|---:|
| Backend unit (`*.unit.test.ts`) | ۶۷ موفق، ۰ ناموفق، ۰ ردشده؛ ۷ فایل | اجرای تفکیکی زمان‌گیری نشد؛ اجرای کامل ۱۱٫۴۷ ثانیه | — |
| Backend API (`*.api.test.ts`) | ۷۸ موفق، ۰ ناموفق، ۰ ردشده؛ ۹ فایل | اجرای تفکیکی زمان‌گیری نشد؛ اجرای کامل ۱۱٫۴۷ ثانیه | — |
| Backend سایر آزمون‌ها | ۳۱ موفق؛ یک آزمون اختیاری SMS Sandbox رد شد؛ ۶ فایل | اجرای کامل Vitest با Coverage: ۸٫۵۵ ثانیه | خطوط ۸۸٫۵۵٪، شاخه‌ها ۷۹٫۶۱٪، توابع ۹۴٫۳۰٪، Statements ۸۷٫۹۵٪ |
| Node فرانت‌اند (`test:jalali`) | ۸ موفق، ۰ ناموفق، ۰ ردشده | ۰٫۷۲ ثانیه | گزارش Coverage برای این runner تنظیم نشده است |
| Playwright E2E (`--workers=1`) | ۷۷ موفق، ۰ ناموفق، ۱ ردشده از ۷۸؛ ردشده مربوط به PWA فقط در production است | ۲۹۰٫۱۱ ثانیه | گزارش Coverage برای E2E تنظیم نشده است |

جمع اجرای Backend: ۱۷۶ موفق، ۰ ناموفق و ۱ ردشده از ۱۷۷ آزمون؛ آزمون اختیاری `smsIrSandbox.integration.test.ts` غیرفعال بود. اجرای JSON برای تفکیک file-patternها ۱۱٫۴۷ ثانیه و Coverage run نهایی ۸٫۵۵ ثانیه طول کشید. اجرای نهایی Playwright با یک worker ۲۹۰٫۱۱ ثانیه بود. `npm run lint`، `npm run typecheck`، `npm run build:backend`، `npm run build:frontend`، و `npm --prefix frontend run perf:budget` موفق شدند. اجرای Backend با Coverage و JSON فقط به URI محلی بالا وصل شدند. متن خطای آزمون ناموفق وجود ندارد؛ هیچ آزمون اجراشده‌ای ناموفق نبود. مورد ردشده در Playwright، skip عمدی مسیر PWA در محیط غیر-production است، نه شکست آزمون.

### بودجهٔ دارایی فرانت‌اند

| شاخص | استفاده | سقف | نتیجه |
|---|---:|---:|---|
| JavaScript کلاینت | ۱٬۱۹۶٬۲۷۵ بایت | ۱٬۴۰۰٬۰۰۰ بایت | PASS |
| بزرگ‌ترین فایل JavaScript | ۲۱۹٬۰۱۱ بایت | ۳۰۰٬۰۰۰ بایت | PASS |
| تصاویر `public` | ۱۶۳٬۲۸۵ بایت | ۲۰۰٬۰۰۰ بایت | PASS |
| بزرگ‌ترین تصویر | ۴۹٬۳۵۷ بایت | ۱۰۰٬۰۰۰ بایت | PASS |

## ردیابی FR و NFR

تعریف وضعیت مطابق `docs/04_Academic_and_Quality/Testing_and_Performance.md`: **PASS** یعنی رفتار موردنظر شاهد آزمون یا اجرای مستقیم دارد؛ **PARTIAL** یعنی پیاده‌سازی/شاهد محدودیت شناخته‌شده دارد؛ **NOT VERIFIED** یعنی شواهد کافی نیست. «موفق» بودن اجرای فایل آزمون به‌تنهایی ادعای پوشش کامل همهٔ حالت‌ها نیست.

| شناسه | فایل‌های آزمون شاهد | وضعیت | قید/توضیح |
|---|---|---|---|
| FR-01 | `backend/src/tests/auth.api.test.ts`; `frontend/tests/auth.spec.ts`; `backend/src/tests/smsIrProvider.unit.test.ts` | PARTIAL | UI و ارسال provider با mock آزموده شدند؛ SMS زنده عمداً ارسال نشد. |
| FR-02 | `backend/src/tests/auth.api.test.ts`; `backend/src/tests/auth.unit.test.ts` | PASS | محدودیت OTP و تلاش‌های ناموفق آزموده شد. |
| FR-03 | `backend/src/tests/auth.api.test.ts`; `frontend/tests/auth.spec.ts` | PARTIAL | چرخش/ابطال نشست آزمون دارد؛ چندتب واقعی و محیط production در این اجرا تأیید نشد. |
| FR-04 | `backend/src/tests/auth.api.test.ts`; `frontend/tests/auth.spec.ts` | PASS | پروفایل و ترجیحات دسترس‌پذیری آزموده شد. |
| FR-05 | `backend/src/tests/transactions.api.test.ts`; `frontend/tests/transactions.spec.ts` | PASS | ثبت هزینه آزموده شد. |
| FR-06 | `backend/src/tests/transactions.api.test.ts`; `frontend/tests/transactions.spec.ts` | PASS | ثبت درآمد آزموده شد. |
| FR-07 | `backend/src/tests/transactions.api.test.ts`; `frontend/tests/transactions.spec.ts` | PASS | فهرست و صفحه‌بندی آزموده شد. |
| FR-08 | `backend/src/tests/transactions.api.test.ts`; `frontend/tests/transactions.spec.ts` | PARTIAL | فیلترها آزموده شدند، اما همهٔ ترکیب‌های ممکن پوشش داده نشده‌اند. |
| FR-09 | `backend/src/tests/transactions.api.test.ts`; `frontend/tests/transactions.spec.ts` | PASS | ویرایش آزموده شد. |
| FR-10 | `backend/src/tests/transactions.api.test.ts`; `frontend/tests/transactions.spec.ts` | PASS | حذف نرم و بازیابی آزموده شد. |
| FR-11 | `backend/src/tests/categories.api.test.ts`; `frontend/tests/categories.spec.ts` | PARTIAL | ایجاد/ویرایش/فعال‌سازی آزموده است؛ حذف فیزیکی عمداً در دسترس نیست. |
| FR-12 | `backend/src/tests/budgets.api.test.ts`; `frontend/tests/budgets.spec.ts` | PASS | محاسبه و آستانه‌های بودجه و تغییرات تراکنش آزموده شدند؛ rollout ایندکس production بررسی نشد. |
| FR-13 | `backend/src/tests/reminders.api.test.ts`; `backend/src/tests/reminderCalendar.unit.test.ts`; `frontend/tests/reminders.spec.ts` | PASS | تکرار، تکمیل idempotent ماهانه، آرشیو و تقویم آزموده شدند؛ اعلان خارجی در دامنهٔ اجرا نیست. |
| FR-14 | `backend/src/tests/dashboard.api.test.ts`; `frontend/tests/auth.spec.ts`; `frontend/tests/responsive.spec.ts` | PASS | محاسبهٔ داشبورد و نمایش واکنش‌گرا آزموده شد. |
| FR-15 | `backend/src/tests/reports.api.test.ts`; `frontend/tests/reports-caregiver.spec.ts` | PARTIAL | گزارش ماهانه آزموده شد؛ انطباق کامل نموداری با مشخصات/دادهٔ production اثبات نشده است. |
| FR-16 | `backend/src/tests/auth.unit.test.ts`; `frontend/tests/auth.spec.ts`; `frontend/tests/accessibility.spec.ts` | PARTIAL | مقیاس متن، کنتراست و axe آزموده شدند؛ گواهی WCAG و آزمون با فناوری کمکی واقعی انجام نشد. |
| FR-17 | `backend/src/tests/caregiver.api.test.ts`; `frontend/tests/reports-caregiver.spec.ts` | PARTIAL | دعوت و وضعیت آن آزموده شد؛ تحویل اعلان به مدعو برون‌دامنه است. |
| FR-18 | `backend/src/tests/caregiver.api.test.ts`; `frontend/tests/reports-caregiver.spec.ts` | PASS | پذیرش و خواندن داده بر اساس مجوز آزموده شد. |
| FR-19 | `backend/src/tests/caregiver.api.test.ts`; `frontend/tests/reports-caregiver.spec.ts` | PASS | لغو دسترسی و اثر آن آزموده شد. |
| FR-20 | `backend/src/tests/transactions.api.test.ts`; `backend/src/tests/budgets.api.test.ts`; `backend/src/tests/caregiver.api.test.ts` | PASS | مالکیت در endpointهای مالی منتخب با کاربران جدا آزموده شد؛ این نتیجه جای آزمون نفوذ نیست. |
| FR-21 | `backend/src/tests/health.test.ts`; `frontend/tests/resilience.spec.ts` | PARTIAL | قرارداد خطا و retryهای منتخب آزموده شدند؛ همهٔ حالت‌های UI آزمون نشده‌اند. |
| FR-22 | `backend/src/tests/accountDeletion.api.test.ts`; `backend/src/tests/accountDeletion.worker.test.ts`; `frontend/tests/auth.spec.ts` | PARTIAL | زمان‌بندی و purge آزمون دارند؛ پایش worker و بازیابی عملیاتی production تأیید نشد. |
| FR-23 | `backend/src/tests/assistant.test.ts`; `frontend/tests/assistant.spec.ts` | PARTIAL | حالت غیرفعال و ورودی/خروجی mock آزموده شد؛ provider واقعی پیکربندی/استفاده نشد. |
| FR-24 | `frontend/tests/app-shell.spec.ts` | PASS | گفتار مرورگر با mock آزموده شد؛ voice واقعی دستگاه ارزیابی نشد. |
| FR-25 | `frontend/tests/pwa.spec.ts` | PARTIAL | آزمون PWA production-only در اجرای توسعه رد شد؛ اجرای مستقل production PWA در این نوبت انجام نشد. |
| FR-26 | `frontend/tests/transactions.spec.ts` | PASS | پیش‌نویس اختیاری session-only آزموده شد. |
| FR-27 | `backend/src/tests/health.test.ts` | PASS | endpoint سلامت/آمادگی آزموده شد. |
| FR-28 | `frontend/tests/public-pages.spec.ts` | PASS | صفحات عمومی آزموده شدند. |
| NFR-01 | `frontend/tests/accessibility.spec.ts`; `frontend/tests/brand-assets.spec.ts` | PARTIAL | axe روی ۹ مسیر و سه حالت تم اجرا شد؛ انطباق کامل WCAG/AT گواهی نشده است. |
| NFR-02 | `frontend/scripts/check-performance-budget.mjs`; Lighthouse محلی | PARTIAL | سقف bundle پاس شد؛ Lighthouse روی dev محلی است و INP میدانی در دسترس نیست. جزئیات در [گزارش کیفیت](./QUALITY_RESULTS.md). |
| NFR-03 | `frontend/tests/responsive.spec.ts`; `frontend/tests/app-shell.spec.ts` | PARTIAL | viewportهای Chromium آزموده شدند؛ ماتریس مرورگر/دستگاه واقعی اجرا نشد. |
| NFR-04 | lint، typecheck و buildهای این اجرا | PARTIAL | کنترل‌های ایستا موفق‌اند؛ سنجه یا مطالعهٔ مستقیم نگهداشت‌پذیری موجود نیست. |
| NFR-05 | `backend/src/tests/auth.api.test.ts`; `backend/src/tests/caregiver.api.test.ts`; npm audit | PARTIAL | کنترل‌های CSRF/Origin/مالکیت تست دارند؛ audit وابستگی‌ها مورد دارد و آزمون نفوذ انجام نشد. |
| NFR-06 | پروتکل و پرسشنامهٔ SUS در مخزن موجود است؛ مطالعهٔ کاربری اجراشده نیست | NOT VERIFIED | دادهٔ سنجش واقعی با سالمندان/کاربر واقعی وجود ندارد؛ نمونه‌های شبیه‌سازی‌شده یافتهٔ تجربی نیستند. |

## سناریوهای حساس و آزمون‌های موجود

| سناریو | آزمون موجود | نتیجه |
|---|---|---|
| قفل پس از تلاش ناموفق OTP | `backend/src/tests/auth.api.test.ts`، آزمون محدودیت تلاش OTP | PASS |
| مرز اسفند در سال کبیسه | `backend/src/tests/jalaliMonth.unit.test.ts`; `backend/src/tests/reminderCalendar.unit.test.ts` | PASS |
| بودجه پس از ویرایش، حذف نرم و بازیابی تراکنش | `backend/src/tests/budgets.api.test.ts`; `backend/src/tests/transactions.api.test.ts` | PASS |
| دسترسی کاربر به دادهٔ کاربر دیگر | `backend/src/tests/transactions.api.test.ts`; `backend/src/tests/budgets.api.test.ts`; `backend/src/tests/caregiver.api.test.ts` | PASS |
| محدودیت نقش مراقب و رد نوشتن | `backend/src/tests/caregiver.api.test.ts` | PASS |

برای این سناریوهای مشخص فایل تازه‌ای در `tests/extra/` نساختم: آزمون‌های موجود آن‌ها را پوشش می‌دهند و تکرارشان شاهد مستقل تازه‌ای اضافه نمی‌کرد. هیچ کد منبع یا manifest تغییر نکرد.

## تصاویر گزارش

اسکریپت `scripts/screenshots/capture-screenshots.cjs` با پاسخ‌های ساختگی هم‌شکل mockهای `frontend/tests/`، بدون Backend/DB/SMS، **۳۶ PNG** ساخت. همهٔ صفحات در هر دو اندازهٔ دسکتاپ ۱۴۴۰×۹۰۰ و موبایل ۳۹۰×۸۴۴ بررسی شدند؛ هر دو اندازهٔ فایل‌ها با ابعاد درخواستی تطابق دارند.

| نام | مسیر/حالت | وضعیت |
|---|---|---|
| `01-login` | `/login` | موجود؛ دسکتاپ و موبایل |
| `02-otp` | `/verify-otp` با درخواست OTP ساختگی در session | موجود؛ دسکتاپ و موبایل |
| `03-dashboard` | `/dashboard` | موجود؛ دسکتاپ و موبایل |
| `04-transaction-form` | فرم مرحله‌ای در `/transactions` | موجود؛ دسکتاپ و موبایل |
| `05-transactions` | `/transactions` | موجود؛ دسکتاپ و موبایل |
| `06-categories` | `/categories` | موجود؛ دسکتاپ و موبایل |
| `07-budgets` | `/budgets` | موجود؛ دسکتاپ و موبایل |
| `08-reports` | `/reports` | موجود؛ دسکتاپ و موبایل |
| `09-reminders` | `/reminders` | موجود؛ دسکتاپ و موبایل |
| `10-caregiver` | `/caregiver`، پیوندها و دعوت‌های ساختگی | موجود؛ دسکتاپ و موبایل |
| `11-caregiver-senior-view` | `/caregiver/[seniorId]` | موجود؛ دسکتاپ و موبایل |
| `12-profile-settings` | `/settings` | موجود؛ دسکتاپ و موبایل |
| `13-assistant` | دستیار باز در داشبورد؛ پاسخ‌دهی در fixture غیرفعال است | موجود؛ دسکتاپ و موبایل |
| `14-offline-page` | `/offline.html` | موجود؛ دسکتاپ و موبایل |
| `03a-dashboard-text-default` | مقیاس متن پیش‌فرض | موجود؛ دسکتاپ و موبایل |
| `03b-dashboard-text-largest` | مقیاس متن ۱۵۰٪ | موجود؛ دسکتاپ و موبایل |
| `03c-dashboard-high-contrast` | کنتراست بالا | موجود؛ دسکتاپ و موبایل |
| `03d-dashboard-dark-theme` | تم تاریک | موجود؛ دسکتاپ و موبایل |

صفحهٔ درخواستیِ ناموجودی پیدا نشد. خروجی‌ها در `docs/screenshots/` هستند؛ نام کامل هر تصویر با suffixهای `-desktop.png` و `-mobile.png` ساخته شده است.
