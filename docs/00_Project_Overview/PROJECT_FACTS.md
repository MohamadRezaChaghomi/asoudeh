# واقعیت‌های فنی پروژهٔ آسوده

> گزارش شواهدی برای گزارش دانشگاهی؛ وضعیت کد را از snapshot مخزن جدا از ادعاهای اسناد و نتیجهٔ آزمون‌ها ثبت می‌کند. هیچ فایل منبع برنامه در این کار تغییر نکرده است.

> **تاریخ snapshot:** ۲۳ نوامبر ۲۰۲۶، بر پایهٔ شاخهٔ `main`. نسخه‌ها، آمار مخزن و شماره‌خط‌ها تاریخی‌اند و وضعیت زندهٔ checkout فعلی نیستند.

## روش ارجاع و محدودیت

- ارجاع‌های کد به شکل `path/to/file:<line-range>` هستند؛ شماره‌ها از checkout شاخهٔ `main` گرفته شده‌اند.
- `docs/04_Academic_and_Quality/Roadmap_and_Specification.md:L41` شناسه‌های `FR-01..19` و قابلیت‌های افزوده از `FR-20` به بعد را فقط گروه‌بندی می‌کند؛ عنوان منفرد تمام `FR`ها و `NFR-01..06` در آن **یافت نشد**. عنوان ردیابی‌شدهٔ دیگر از `docs/04_Academic_and_Quality/Project_Report.md` یا مشخصات اولیه نقل شده و منبعش جداگانه ذکر شده است.
- فایل‌های PDF و DOCX مشخصات اولیه عمداً از checkout فعلی حذف شده‌اند. ارجاع‌های تاریخی این گزارش به آن‌ها بر اساس بررسی پیشین است؛ محتوای فایل‌ها را در این checkout نمی‌توان دوباره راستی‌آزمایی کرد.
- «شاهد آزمون» یعنی فایل آزمون مرتبط در مخزن موجود است، نه اینکه در این نوبت اجرا شده باشد. نتیجهٔ اجرای ثبت‌شده در `docs/04_Academic_and_Quality/Testing_and_Performance.md:L51-L88` آمده است.
- فقط نام متغیرهای محیطی ذکر می‌شود؛ هیچ مقدار secret یا دادهٔ شخصی در این گزارش درج نشده است.

## ۱. نیازمندی‌ها و وضعیت واقعی

عنوان ستون «عنوان در Roadmap» عمداً «یافت نشد» است: خط ۴۱ Roadmap فقط دسته‌ها را می‌شمارد. برای خوانایی، عنوان قابل ردیابی در سند دیگر در ستون جدا آمده است. عناوین `FR-01..21` در گزارش پروژهٔ تاریخی و بر اساس مشخصات اولیهٔ بررسی‌شده ثبت شده‌اند؛ فایل منبع اولیه اکنون در checkout نیست. `FR-22..28` از جدول ردیابی `docs/04_Academic_and_Quality/Project_Report.md:L524-L532` است.

| شناسه | عنوان در Roadmap | عنوان ردیابی‌شده | وضعیت در کد | شاهد پیاده‌سازی | شاهد آزمون |
|---|---|---|---|---|---|
| FR-01 | یافت نشد؛ گروه OTP/session | ورود/ثبت‌نام با شماره و OTP | ناقص: جریان کد هست؛ تحویل زندهٔ SMS تأیید نشده | `backend/src/services/auth.service.ts:L220-L391`; `backend/src/controllers/auth.controller.ts:L72-L120`; `frontend/app/(auth)/login/page.tsx:L32-L67`; `frontend/app/(auth)/verify-otp/page.tsx:L30-L143` | `backend/src/tests/auth.api.test.ts:L220-L336`; `frontend/tests/auth.spec.ts:L163-L237` |
| FR-02 | یافت نشد؛ گروه OTP/session | اعتبار و محدودیت OTP | کامل در منطق محلی | `backend/src/services/auth.service.ts:L26-L39,L395-L440,L442-L535`; `backend/src/models/OtpChallenge.ts:L3-L24`; `backend/src/utils/authCrypto.ts:L37-L66` | `backend/src/tests/auth.unit.test.ts:L76-L100`; `backend/src/tests/auth.api.test.ts:L423-L538` |
| FR-03 | یافت نشد؛ گروه OTP/session | نشست و خروج | کامل در کد؛ رفتار چندتب نیازمند بررسی واقعی است | `backend/src/controllers/auth.controller.ts:L28-L70,L144-L183`; `backend/src/services/auth.service.ts:L579-L710`; `backend/src/models/AuthSession.ts:L3-L21`; `frontend/lib/api/client.ts:L1-L112` | `backend/src/tests/auth.api.test.ts:L711-L877`; `frontend/tests/auth.spec.ts:L672-L703` |
| FR-04 | یافت نشد؛ گروه profile | مدیریت پروفایل | کامل | `backend/src/validators/auth.validator.ts:L11-L62`; `backend/src/controllers/auth.controller.ts:L193-L217`; `frontend/app/(dashboard)/settings/page.tsx:L31-L117` | `backend/src/tests/auth.api.test.ts:L622-L694`; `frontend/tests/auth.spec.ts:L554-L605` |
| FR-05 | یافت نشد؛ گروه income/expense | ثبت هزینه | کامل | `backend/src/validators/transaction.validator.ts:L1-L62`; `backend/src/services/transactions.service.ts:L209-L234`; `frontend/app/(dashboard)/transactions/page.tsx:L465-L478` | `backend/src/tests/transactions.api.test.ts:L189-L310,L432-L499`; `frontend/tests/transactions.spec.ts:L69-L211` |
| FR-06 | یافت نشد؛ گروه income/expense | ثبت درآمد | کامل | همان `backend/src/validators/transaction.validator.ts:L24-L62` و `backend/src/services/transactions.service.ts:L209-L234`؛ نوع `income` و category compatibility کنترل می‌شوند | `backend/src/tests/transactions.api.test.ts:L189-L284,L432-L499`; `frontend/tests/transactions.spec.ts:L69-L211` |
| FR-07 | یافت نشد؛ گروه transaction | فهرست تراکنش‌ها | کامل؛ صفحه‌بندی از نوع offset است | `backend/src/validators/transaction.validator.ts:L42-L58`; `backend/src/services/transactions.service.ts:L124-L207` | `backend/src/tests/transactions.api.test.ts:L310-L431`; `frontend/tests/transactions.spec.ts:L295-L360` |
| FR-08 | یافت نشد؛ گروه filtering | فیلتر تراکنش‌ها | ناقص نسبت به پوشش ترکیبی؛ API نوع/دسته/تاریخ/جست‌وجو/مرتب‌سازی دارد | `backend/src/validators/transaction.validator.ts:L42-L62`; `backend/src/services/transactions.service.ts:L128-L166`; `frontend/app/(dashboard)/transactions/page.tsx:L120-L192` | `backend/src/tests/transactions.api.test.ts:L310-L431`; `frontend/tests/transactions.spec.ts:L361-L433` |
| FR-09 | یافت نشد؛ گروه transaction | ویرایش تراکنش | کامل | `backend/src/routes/transactions.routes.ts:L39-L46`; `backend/src/services/transactions.service.ts:L236-L268`; `frontend/app/(dashboard)/transactions/page.tsx:L465-L478` | `backend/src/tests/transactions.api.test.ts:L555-L678`; `frontend/tests/transactions.spec.ts:L212-L294` |
| FR-10 | یافت نشد؛ گروه transaction | حذف تراکنش | کامل: حذف نرم و بازگردانی تا ۱۰ ثانیه | `backend/src/services/transactions.service.ts:L13,L270-L318`; `backend/src/routes/transactions.routes.ts:L31-L53`; `frontend/app/(dashboard)/transactions/page.tsx:L559-L595` | `backend/src/tests/transactions.api.test.ts:L555-L721`; `frontend/tests/transactions.spec.ts:L69-L211` |
| FR-11 | یافت نشد؛ گروه categories | دسته‌بندی | ناقص: ایجاد/ویرایش/غیرفعال‌سازی هست؛ حذف عمداً 409 می‌دهد | `backend/src/services/categories.service.ts:L1-L150`; `backend/src/models/Category.ts:L3-L16`; `backend/src/controllers/categories.controller.ts:L23-L47` | `backend/src/tests/categories.api.test.ts:L177-L266,L398-L413`; `frontend/tests/categories.spec.ts:L7-L80` |
| FR-12 | یافت نشد؛ گروه budgets | بودجهٔ ماهانه | کامل در کد؛ استقرار index تولید تأییدنشده | `backend/src/services/budgets.service.ts:L65-L96,L143-L205`; `backend/src/models/Budget.ts:L4-L42` | `backend/src/tests/budgets.api.test.ts:L185-L318,L427-L539`; `frontend/tests/budgets.spec.ts:L14-L153` |
| FR-13 | یافت نشد؛ گروه reminders | یادآوری | کامل برای رفتار درون‌برنامه‌ای؛ اعلان خارجی وجود ندارد | `backend/src/services/reminders.service.ts:L140-L190,L203-L355`; `backend/src/models/ReminderCompletion.ts:L4-L45`; `frontend/app/(dashboard)/reminders/page.tsx:L46-L205` | `backend/src/tests/reminders.api.test.ts:L165-L242,L243-L312`; `backend/src/tests/reminderCalendar.unit.test.ts:L11-L92`; `frontend/tests/reminders.spec.ts:L70-L153` |
| FR-14 | یافت نشد؛ گروه dashboard | داشبورد | کامل؛ داده در زمان درخواست از تراکنش‌ها محاسبه می‌شود | `backend/src/services/dashboard.service.ts:L65-L145`; `backend/src/controllers/dashboard.controller.ts:L6-L13`; `frontend/app/(dashboard)/dashboard/page.tsx:L55-L98` | `backend/src/tests/dashboard.api.test.ts:L159-L340` |
| FR-15 | یافت نشد؛ گروه reports | گزارش ساده | ناقص نسبت به نمودار مشخصات: گزارش هست، نمودار واقعی Recharts نیست و نمایش فعلی فهرست/نوار سهم است | `backend/src/services/reports.service.ts:L64-L245`; `frontend/components/reports/DeferredExpenseCategoryChart.tsx:L1-L62`; `frontend/components/reports/ExpenseCategoryChart.tsx:L1-L62` | `backend/src/tests/reports.api.test.ts:L112-L308`; `frontend/tests/reports-caregiver.spec.ts:L5-L84` |
| FR-16 | یافت نشد؛ گروه accessibility | تنظیمات دسترس‌پذیری | کامل برای ترجیحات؛ WCAG conformance تأیید نشده | `backend/src/validators/auth.validator.ts:L27-L34`; `backend/src/models/User.ts:L28-L37`; `frontend/app/(dashboard)/settings/page.tsx:L87-L117,L290-L308`; `frontend/app/(dashboard)/layout.tsx:L35-L61` | `backend/src/tests/auth.unit.test.ts:L143-L158`; `frontend/tests/auth.spec.ts:L554-L626`; `frontend/tests/accessibility.spec.ts:L150-L360` |
| FR-17 | یافت نشد؛ گروه caregiver | دعوت مراقب | ناقص از نظر تحویل؛ invitation ذخیره می‌شود اما SMS/اعلان به مدعو ندارد | `backend/src/services/caregiver.service.ts:L156-L206,L267-L311`; `backend/src/models/CaregiverLink.ts:L3-L42`; `frontend/app/(dashboard)/caregiver/page.tsx:L48-L153` | `backend/src/tests/caregiver.api.test.ts:L170-L379`; `frontend/tests/reports-caregiver.spec.ts:L85-L190` |
| FR-18 | یافت نشد؛ گروه caregiver | مشاهده توسط مراقب | کامل در API به‌شکل read-only و مجوزمحور | `backend/src/services/caregiver.service.ts:L344-L435,L437-L459`; `backend/src/controllers/caregiver.controller.ts:L66-L84`; `backend/src/routes/caregiver.routes.ts:L56-L75` | `backend/src/tests/caregiver.api.test.ts:L170-L330,L380-L502`; `frontend/tests/reports-caregiver.spec.ts:L85-L190` |
| FR-19 | یافت نشد؛ گروه caregiver | لغو دسترسی مراقب | کامل؛ اثر لغو در درخواست بعدی اعمال می‌شود | `backend/src/services/caregiver.service.ts:L313-L340,L344-L374`; `backend/src/models/AuditLog.ts:L3-L26`; `frontend/app/(dashboard)/caregiver/page.tsx:L174-L180` | `backend/src/tests/caregiver.api.test.ts:L331-L502`; `frontend/tests/reports-caregiver.spec.ts:L85-L190` |
| FR-20 | یافت نشد؛ Roadmap آن را از traceability می‌داند؛ در گزارش تاریخی با عنوان «مالکیت داده» ثبت شده | مالکیت و جداسازی داده | کامل در مسیرهای مالی بررسی‌شده؛ آزمون منفی برای تک‌تک routeها یکسان نیست | `backend/src/middleware/auth.ts:L1-L76`; `backend/src/services/transactions.service.ts:L116-L131`; `backend/src/services/budgets.service.ts:L143-L164`; `backend/src/services/caregiver.service.ts:L344-L374` | `backend/src/tests/transactions.api.test.ts:L189-L309,L500-L554`; `backend/src/tests/budgets.api.test.ts:L427-L494`; `backend/src/tests/caregiver.api.test.ts:L170-L330` |
| FR-21 | یافت نشد؛ Roadmap آن را از traceability می‌داند؛ در گزارش تاریخی با عنوان «مدیریت خطا» ثبت شده | خطای قابل فهم و بازیابی | ناقص: قرارداد خطا و پیام فارسی هست؛ همهٔ حالت‌های UI آزمون نشده‌اند | `backend/src/middleware/errorHandler.ts:L1-L146`; `frontend/lib/api/errorMessage.ts:L1-L53`; `frontend/lib/api/client.ts:L35-L96` | `backend/src/tests/health.test.ts:L68-L99,L213-L230`; `frontend/tests/resilience.spec.ts:L27-L80` |
| FR-22 | یافت نشد؛ شناسه/عنوان فقط در Project_Report | حذف حساب با OTP | کامل در کد؛ پایش و recovery عملیاتی purge تأییدنشده و API لغو ندارد | `backend/src/services/auth.service.ts:L757-L820`; `backend/src/services/accountDeletion.service.ts:L18-L110`; `backend/src/server.ts:L9-L29` | `backend/src/tests/accountDeletion.api.test.ts:L226-L318`; `backend/src/tests/accountDeletion.worker.test.ts:L33-L67`; `frontend/tests/auth.spec.ts:L704-L751` |
| FR-23 | یافت نشد؛ شناسه/عنوان فقط در Project_Report | راهنمای هوشمند اختیاری | ناقص/اختیاری: فقط پس از پیکربندی provider در دسترس می‌شود | `backend/src/services/assistant.service.ts:L57-L89`; `backend/src/services/assistantKnowledge.ts:L1-L100`; `frontend/components/assistant/AssistantWidget.tsx:L1-L220` | `backend/src/tests/assistant.test.ts:L21-L109`; `frontend/tests/assistant.spec.ts:L18-L65` |
| FR-24 | یافت نشد؛ شناسه/عنوان فقط در Project_Report | خواندن متن با گفتار مرورگر | کامل برای browser TTS؛ voice واقعی دستگاه در تست mock است | `frontend/components/layout/AppShell.tsx:L85-L137,L213-L239` | `frontend/tests/app-shell.spec.ts:L375-L440` |
| FR-25 | یافت نشد؛ شناسه/عنوان فقط در Project_Report | PWA و پوستهٔ آفلاین محدود | ناقص: manifest و offline shell؛ صفحه/دادهٔ مالی آفلاین نیست | `frontend/app/manifest.ts:L1-L42`; `frontend/public/sw.js:L1-L42`; `frontend/components/ServiceWorkerRegistration.tsx:L1-L187` | `frontend/tests/pwa.spec.ts:L3-L86`; مسیر production در اجرای توسعه skip می‌شود |
| FR-26 | یافت نشد؛ شناسه/عنوان فقط در Project_Report | پیش‌نویس session-only | کامل به‌شکل opt-in و محدود به همان حساب؛ sync آفلاین نیست | `frontend/app/(dashboard)/transactions/page.tsx:L252-L363`; `frontend/lib/auth/otpFlow.ts:L1-L52` | `frontend/tests/transactions.spec.ts:L488-L594` |
| FR-27 | یافت نشد؛ شناسه/عنوان فقط در Project_Report | سلامت و آمادگی backend | کامل در کد | `backend/src/routes/health.routes.ts:L1-L8`; `backend/src/controllers/health.controller.ts:L1-L34` | `backend/src/tests/health.test.ts:L100-L142` |
| FR-28 | یافت نشد؛ شناسه/عنوان فقط در Project_Report | محتوای عمومی ثابت | کامل برای صفحات عمومی؛ `/contact` صفحهٔ محتوایی است، نه فرم ارسال | `frontend/app/(public)/page.tsx:L1-L30`; `frontend/lib/publicPages/content.ts:L1-L200`; `frontend/app/(public)/contact/page.tsx:L1-L8` | `frontend/tests/public-pages.spec.ts:L3-L83,L118-L186` |

### نیازمندی‌های غیرعملکردی (NFR)

Roadmap خط ۴۴ کیفیت‌ها را نام می‌برد اما شناسه‌گذاری یا عنوان‌های منفرد `NFR-01..06` ندارد. جدول زیر عنوان‌های ردیابی موجود در `docs/04_Academic_and_Quality/Project_Report.md:L351-L356` را نشان می‌دهد. این‌ها با دسته‌بندی بدون شناسهٔ مشخصات اولیه، که فایل منبع آن اکنون در checkout نیست، کاملاً هم‌ردیف نیستند؛ اختلاف در بخش ۱۳ ثبت شده است.

| ID | عنوان ردیابی‌شده (در Roadmap: یافت نشد) | وضعیت واقعی | شاهد پیاده‌سازی | شاهد آزمون |
|---|---|---|---|---|
| NFR-01 | دسترس‌پذیری | ناقص: axe و کنترل‌های UI هستند؛ WCAG 2.2 AA و assistive technology واقعی گواهی نشده | `frontend/styles/base.css:L1-L172`; `frontend/app/(dashboard)/settings/page.tsx:L290-L308` | `frontend/tests/accessibility.spec.ts:L150-L360`; `frontend/tests/brand-assets.spec.ts:L129-L180` |
| NFR-02 | کارایی | ناقص: اندازه‌گیری محلی دارد، نه دادهٔ میدانی/INP | `frontend/scripts/check-performance-budget.mjs:L1-L63`; `frontend/components/reports/DeferredExpenseCategoryChart.tsx:L1-L62` | `docs/04_Academic_and_Quality/Testing_and_Performance.md:L69-L88`; CI در `.github/workflows/ci.yml:L52-L66` |
| NFR-03 | سازگاری | ناقص: Chromium خودکار و viewportهای واکنش‌گرا؛ ماتریس واقعی Chrome/Safari/Firefox/Edge اثبات نشده | `frontend/playwright.config.ts:L1-L27`; `frontend/styles/app-shell.css:L1-L677` | `frontend/tests/responsive.spec.ts:L45-L100`; `docs/04_Academic_and_Quality/Project_Report.md:L353` |
| NFR-04 | نگهداشت‌پذیری | پیاده‌سازی ساختاری موجود؛ کیفیت نگهداشت انسانی اندازه‌گیری نشده | `backend/src/app.ts:L15-L69`; `backend/src/services/transactions.service.ts:L1-L35`; `frontend/app/layout.tsx:L1-L118`; `frontend/lib/api/client.ts:L1-L35` | `.github/workflows/ci.yml:L42-L66` و اسکریپت‌های lint/typecheck؛ آزمون مستقیم نگهداشت‌پذیری یافت نشد |
| NFR-05 | امنیت | ناقص: کنترل‌های کدی موجود؛ penetration test و پیکربندی production تأیید نشده | `backend/src/app.ts:L15-L54`; `backend/src/middleware/requireOrigin.ts:L5-L31`; `backend/src/middleware/csrf.ts:L24-L35` | `backend/src/tests/auth.api.test.ts:L237-L266,L877-L899`; آزمون نفوذ در مخزن یافت نشد |
| NFR-06 | کاربردپذیری | نتیجهٔ کاربر واقعی موجود نیست: نرخ موفقیت، زمان وظیفه و SUS واقعی سنجیده نشده | پروتکل فارسی در `docs/04_Academic_and_Quality/SUS_OLDER_ADULTS_PROTOCOL_FA.md`؛ بخش دادهٔ شبیه‌سازی‌شده فقط مثال آموزشی است | آزمون کاربر واقعی/SUS یافت نشد؛ `docs/04_Academic_and_Quality/Testing_and_Performance.md:L65,L88,L107` |

## ۲. نسخه‌ها و کتابخانه‌ها

نسخه‌های دقیق از `frontend/package-lock.json` و `backend/package-lock.json` گرفته شده‌اند، نه از بازه‌های semver در `package.json`.

| مورد | نسخه/وضعیت | شاهد |
|---|---|---|
| Node.js | `.nvmrc` برابر `22.14.0`; manifestهای root/backend/frontend حداقل `>=22.14.0` | `.nvmrc:L1`; `package.json:L1-L5`; `backend/package.json:L1-L7`; `frontend/package.json:L1-L7` |
| MongoDB | `mongo:8.0` در Compose staging؛ این نسخهٔ deployment اثبات‌شده نیست | `docker-compose.staging.yml:L1-L5` |
| Root package/lock | `package.json` ریشه فقط scripts/engine دارد؛ `package-lock.json` ریشه وجود ندارد | `package.json:L1-L22`; lockfile ریشه: یافت نشد |
| Frontend | Next `15.5.28`; React/React DOM `19.3.1`; Tailwind `3.4.19`; Axios `1.20.0`; TypeScript `5.9.3`; Playwright `1.64.1`; `@axe-core/playwright` `4.14.0`; `@fontsource-variable/estedad` `5.3.0`; `lucide-react` `0.468.0` | `frontend/package-lock.json:L58-L64,L251-L257,L1110-L1116,L2180-L2186,L4596-L4602,L4741-L4747,L5383-L5399,L6066-L6072,L6317-L6323` |
| Backend | Express `4.22.3`; Mongoose `8.24.5`; Zod `4.6.7`; Helmet `8.3.0`; CORS `2.8.6`; jsonwebtoken `9.0.3`; Vitest `4.1.12`; Supertest `7.3.1`; TypeScript `5.9.3`; `tsx` `4.23.15`; dotenv `16.6.1` | `backend/package-lock.json:L2247-L2253,L2343-L2349,L2691-L2697,L3084-L3090,L3307-L3313,L3630-L3636,L4456-L4462,L4581-L4587,L4626-L4632,L4783-L4789,L4958-L4964` |
| `mongodb-memory-server` | نیست؛ آزمون‌های DB به `TEST_MONGODB_URI` محلی مجزا وصل می‌شوند | جست‌وجوی هر دو lockfile: یافت نشد؛ `backend/src/tests/database.test.ts:L13-L40,L150-L158`; `backend/src/tests/auth.api.test.ts:L152-L159` |
| `@axe-core/*` | `@axe-core/playwright 4.14.0` هست؛ `axe-core 4.14.0` وابستگی آن است؛ `@axe-core/core` نیست | `frontend/package-lock.json:L58-L64`; `frontend/package.json:L22-L30` |
| `recharts` | نیست؛ خروجی گزارش از کامپوننت UI سفارشی است | lockfileها: یافت نشد؛ `frontend/components/reports/ExpenseCategoryChart.tsx:L1-L62` |
| تاریخ شمسی | وابستگی تاریخ شمسی خارجی یافت نشد؛ Backend از `Intl.DateTimeFormat` با تقویم Persian و `Asia/Tehran` استفاده می‌کند | lockfileها: `jalaali-js`, `date-fns-jalali`, `dayjs`, `moment-jalaali` یافت نشد؛ `backend/src/utils/jalaliMonth.ts:L3-L14,L55-L101` |
| Zod / Helmet | Zod `4.6.7` و Helmet `8.3.0` موجودند | backend lockfile بالا؛ `backend/src/app.ts:L1-L18` |
| rate-limit | `express-rate-limit` نیست؛ OTP و assistant با مدل‌های MongoDB پیاده شده‌اند | lockfileها: یافت نشد؛ `backend/src/services/auth.service.ts:L69-L142`; `backend/src/services/assistant.service.ts:L11-L54` |
| آزمون‌ها | Vitest/Supertest برای backend؛ Playwright و axe-playwright برای browser; Node built-in `node:test` برای بعضی helperهای frontend | `backend/package.json:L8-L23`; `frontend/package.json:L8-L24`; فهرست `backend/src/tests/` و `frontend/tests/` |

## ۳. جدول کامل مسیرهای API

پیشوند mount در `backend/src/app.ts:L57-L69` است. در ستون کنترلر/سرویس، نام تابع route آورده شده؛ `-` یعنی route مستقیماً در app تعریف شده یا سرویس جدا ندارد. نام schema همان export در `backend/src/validators/` است. درخواست‌های تغییر‌دهندهٔ داده در route یا controller هم `Origin` و هم CSRF را می‌سنجند؛ GETهای امن به CSRF نیاز ندارند.

| روش | مسیر | نشست | Origin / CSRF | نقش یا مجوز | Schema Zod | Controller → Service | شاهد Route |
|---|---|---|---|---|---|---|---|
| GET | `/` | خیر | خیر | عمومی | ندارد | `app.ts` handler → - | `backend/src/app.ts:L53-L55` |
| GET | `/api/v1/health` | خیر | خیر | عمومی | ندارد | `healthCheck` → - | `backend/src/routes/health.routes.ts:L6` |
| GET | `/api/v1/health/ready` | خیر | خیر | عمومی | ندارد | `readinessCheck` → اتصال DB | `backend/src/routes/health.routes.ts:L7` |
| POST | `/api/v1/auth/otp/request` | خیر | بله / بله | عمومی؛ rate-limit phone/IP | `requestOtpSchema` | `requestOtp` → `requestOtp` | `backend/src/routes/auth.routes.ts:L29` |
| POST | `/api/v1/auth/otp/verify` | خیر | بله / بله | عمومی؛ OTP معتبر | `verifyOtpSchema` | `verifyOtp` → `verifyOtp` | `backend/src/routes/auth.routes.ts:L30` |
| POST | `/api/v1/auth/register/complete` | خیر؛ registration cookie لازم | بله / بله | ثبت‌نام تأییدشده | `completeRegistrationSchema` | `register` → `completeRegistration` | `backend/src/routes/auth.routes.ts:L31-L35` |
| POST | `/api/v1/auth/refresh` | refresh cookie؛ access session لازم نیست | بله / بله | صاحب refresh token | ندارد؛ cookie در controller بررسی می‌شود | `refresh` → `rotateRefreshToken` | `backend/src/routes/auth.routes.ts:L37` |
| POST | `/api/v1/auth/activity` | بله | بله / بله | صاحب نشست فعال | ندارد | `recordActivity` → `recordSessionActivity` | `backend/src/routes/auth.routes.ts:L38` |
| POST | `/api/v1/auth/logout` | refresh cookie؛ access لازم نیست | بله / بله | صاحب refresh token | ندارد | `logout` → `revokeRefreshSession` | `backend/src/routes/auth.routes.ts:L39` |
| POST | `/api/v1/auth/account-deletion` | بله | بله / بله | صاحب حساب + OTP | `accountDeletionSchema` | `scheduleAccountDeletion` → `scheduleAccountDeletion` | `backend/src/routes/auth.routes.ts:L40-L44` |
| GET | `/api/v1/auth/csrf` | خیر | بله / bootstrap | مرورگر هم‌مبدأ | ندارد | `csrfBootstrap` → تولید token | `backend/src/routes/auth.routes.ts:L46` |
| GET | `/api/v1/me` | بله | خیر / خیر | صاحب نشست | ندارد | `getCurrentProfile` → `getProfile` | `backend/src/routes/auth.routes.ts:L48` |
| PATCH | `/api/v1/me/profile` | بله | بله / بله | صاحب نشست | `updateProfileSchema` | `patchCurrentProfile` → `updateProfile` | `backend/src/routes/auth.routes.ts:L49-L55` |
| GET | `/api/v1/assistant/status` | بله | خیر / خیر | صاحب نشست | ندارد | `getStatus` → `getAssistantStatus` | `backend/src/routes/assistant.routes.ts:L11` |
| POST | `/api/v1/assistant/messages` | بله | بله / بله | صاحب نشست؛ حداکثر ۱۰ پرسش/دقیقه | `assistantMessageSchema` | `sendMessage` → `answerAssistantQuestion` | `backend/src/routes/assistant.routes.ts:L12-L20` |
| GET | `/api/v1/budgets?month=` | بله | خیر / خیر | صاحب داده | `budgetQuerySchema` | `getBudgets` → `listBudgets` | `backend/src/routes/budgets.routes.ts:L21` |
| POST | `/api/v1/budgets` | بله | بله / بله | صاحب داده | `createBudgetSchema` | `postBudget` → `createBudget` | `backend/src/routes/budgets.routes.ts:L22-L28` |
| PATCH | `/api/v1/budgets/:id` | بله | بله / بله | مالک budget | `budgetParamsSchema`, `updateBudgetSchema` | `patchBudget` → `updateBudget` | `backend/src/routes/budgets.routes.ts:L30-L37` |
| DELETE | `/api/v1/budgets/:id` | بله | بله / بله | مالک budget | `budgetParamsSchema` | `removeBudget` → `deleteBudget` | `backend/src/routes/budgets.routes.ts:L39-L46` |
| GET | `/api/v1/caregiver/links` | بله | خیر / خیر | صاحب حساب سالمند | ندارد | `getCaregiverLinks` → `listCaregiverLinks` | `backend/src/routes/caregiver.routes.ts:L28` |
| POST | `/api/v1/caregiver/links` | بله | بله / بله | صاحب حساب سالمند | `inviteCaregiverSchema` | `postCaregiverInvitation` → `inviteCaregiver` | `backend/src/routes/caregiver.routes.ts:L29-L35` |
| DELETE | `/api/v1/caregiver/links/:id` | بله | بله / بله | فقط seniorId مالک لینک | `caregiverLinkParamsSchema` | `deleteCaregiverLink` → `revokeCaregiverLink` | `backend/src/routes/caregiver.routes.ts:L37-L43` |
| GET | `/api/v1/caregiver/invitations` | بله | خیر / خیر | مراقب با شمارهٔ تأییدشده | ندارد | `getIncomingInvitations` → `listIncomingInvitations` | `backend/src/routes/caregiver.routes.ts:L45` |
| PATCH | `/api/v1/caregiver/invitations/:id` | بله | بله / بله | حسابی که شماره‌اش با invitation منطبق است | `caregiverLinkParamsSchema`, `caregiverDecisionSchema` | `patchCaregiverInvitation` → `respondToInvitation` | `backend/src/routes/caregiver.routes.ts:L46-L53` |
| GET | `/api/v1/caregiver/seniors` | بله | خیر / خیر | مراقب دارای لینک active | ندارد | `getAccessibleSeniors` → `listAccessibleSeniors` | `backend/src/routes/caregiver.routes.ts:L55` |
| GET | `/api/v1/caregiver/seniors/:seniorId/summary` | بله | خیر / خیر | مجوز `VIEW_SUMMARY` | `caregiverSeniorParamsSchema` | `getCaregiverSeniorSummary` → `getCaregiverSummary` | `backend/src/routes/caregiver.routes.ts:L56-L60` |
| GET | `/api/v1/caregiver/seniors/:seniorId/transactions` | بله | خیر / خیر | مجوز `VIEW_TRANSACTIONS` | `caregiverSeniorParamsSchema`, `caregiverTransactionQuerySchema` | `getCaregiverSeniorTransactions` → `getCaregiverTransactions` | `backend/src/routes/caregiver.routes.ts:L62-L67` |
| GET | `/api/v1/caregiver/seniors/:seniorId/reports/monthly` | بله | خیر / خیر | مجوز `VIEW_REPORTS` | `caregiverSeniorParamsSchema`, `caregiverReportQuerySchema` | `getCaregiverSeniorReport` → `getCaregiverReport` | `backend/src/routes/caregiver.routes.ts:L69-L75` |
| GET | `/api/v1/categories` | بله | خیر / خیر | صاحب داده | ندارد | `getCategories` → `listCategories` | `backend/src/routes/categories.routes.ts:L20` |
| POST | `/api/v1/categories` | بله | بله / بله | صاحب داده | `createCategorySchema` | `postCategory` → `createCategory` | `backend/src/routes/categories.routes.ts:L21-L27` |
| PATCH | `/api/v1/categories/:id` | بله | بله / بله | مالک category؛ system category ممنوع | `categoryParamsSchema`, `updateCategorySchema` | `patchCategory` → `updateCategory` | `backend/src/routes/categories.routes.ts:L29-L36` |
| DELETE | `/api/v1/categories/:id` | بله | بله / بله | مالک category؛ حذف فعلاً مسدود | `categoryParamsSchema` | `deleteCategory` → `deleteCategory` (خطای 409) | `backend/src/routes/categories.routes.ts:L38-L45` |
| GET | `/api/v1/dashboard` | بله | خیر / خیر | صاحب داده | ندارد | `getDashboardData` → `getDashboard` | `backend/src/routes/dashboard.routes.ts:L7` |
| GET | `/api/v1/reminders` | بله | خیر / خیر | صاحب داده | ندارد | `getReminders` → `listReminders` | `backend/src/routes/reminders.routes.ts:L25` |
| POST | `/api/v1/reminders` | بله | بله / بله | صاحب داده | `createReminderSchema` | `postReminder` → `createReminder` | `backend/src/routes/reminders.routes.ts:L26-L32` |
| POST | `/api/v1/reminders/:id/complete` | بله | بله / بله | مالک یادآور | `reminderParamsSchema`, `completeReminderSchema` | `completeReminderHandler` → `completeReminder` | `backend/src/routes/reminders.routes.ts:L34-L41` |
| PATCH | `/api/v1/reminders/:id` | بله | بله / بله | مالک یادآور | `reminderParamsSchema`, `updateReminderSchema` | `patchReminder` → `updateReminder` | `backend/src/routes/reminders.routes.ts:L43-L50` |
| DELETE | `/api/v1/reminders/:id` | بله | بله / بله | مالک یادآور | `reminderParamsSchema` | `removeReminder` → `deleteReminder` | `backend/src/routes/reminders.routes.ts:L52-L59` |
| GET | `/api/v1/reports/monthly?month=` | بله | خیر / خیر | صاحب داده | `reportQuerySchema` | `getReport` → `getMonthlyReport` | `backend/src/routes/reports.routes.ts:L9` |
| GET | `/api/v1/transactions` | بله | خیر / خیر | صاحب داده | `transactionQuerySchema` | `getTransactions` → `listTransactions` | `backend/src/routes/transactions.routes.ts:L22` |
| POST | `/api/v1/transactions` | بله | بله / بله | صاحب داده | `createTransactionSchema` | `postTransaction` → `createTransaction` | `backend/src/routes/transactions.routes.ts:L23-L29` |
| POST | `/api/v1/transactions/:id/restore` | بله | بله / بله | مالک رکورد حذف‌شده | `transactionParamsSchema` | `postRestoreTransaction` → `restoreTransaction` | `backend/src/routes/transactions.routes.ts:L31-L37` |
| PATCH | `/api/v1/transactions/:id` | بله | بله / بله | مالک تراکنش | `transactionParamsSchema`, `updateTransactionSchema` | `patchTransaction` → `updateTransaction` | `backend/src/routes/transactions.routes.ts:L39-L46` |
| DELETE | `/api/v1/transactions/:id` | بله | بله / بله | مالک تراکنش | `transactionParamsSchema` | `removeTransaction` → `deleteTransaction` | `backend/src/routes/transactions.routes.ts:L48-L53` |

نام‌های controller/service در هر route از handler ثبت‌شده و سرویس متناظر همان جدول می‌آیند؛ mount و prefix در `backend/src/app.ts:L57-L69` است. Schemaهای Zod در `backend/src/validators/auth.validator.ts:L1-L84`, `backend/src/validators/assistant.validator.ts:L1-L7`, `backend/src/validators/budget.validator.ts:L1-L50`, `backend/src/validators/caregiver.validator.ts:L1-L52`, `backend/src/validators/category.validator.ts:L1-L27`, `backend/src/validators/reminder.validator.ts:L1-L46`, `backend/src/validators/report.validator.ts:L1-L12`, `backend/src/validators/transaction.validator.ts:L1-L74`; middleware اعتبارسنجی در `backend/src/validators/validateBody.ts:L1-L72`.

## ۴. احراز هویت، نشست و SMS

| موضوع | واقعیت در کد | شاهد |
|---|---|---|
| OTP | تولید شش‌رقمی با `randomInt`; عمر ۵ دقیقه؛ پنجرهٔ تلاش ۱۰ دقیقه؛ پنج تلاش ناموفق به block ده‌دقیقه‌ای می‌رسد | `backend/src/utils/authCrypto.ts:L37-L40`; `backend/src/services/auth.service.ts:L26-L39,L395-L440`; `backend/src/tests/auth.api.test.ts:L497-L553` |
| محدودیت درخواست/تأیید | در پنجرهٔ ۱۵ دقیقه: درخواست phone=۳ و IP=۱۰؛ verify phone=۵ و IP=۲۰؛ cooldown قابل تنظیم با پیش‌فرض ۶۰ ثانیه؛ send lock پانزده‌ثانیه‌ای | `backend/src/services/auth.service.ts:L26-L39,L220-L271,L442-L455`; `backend/src/config/env.ts:L14-L19` |
| محل/هش OTP | OTP خام در `OtpChallenge` نیست؛ `otpHash` به‌صورت HMAC-SHA-256 با کلید `AUTH_HASH_SECRET` و purpose جداگانه، همراه phone/code، محاسبه می‌شود. کلید خام فقط نام برده می‌شود. | `backend/src/utils/authCrypto.ts:L45-L66`; `backend/src/models/OtpChallenge.ts:L3-L24` |
| refresh token | opaque token در cookie؛ DB فقط HMAC hash را در `AuthSession.tokenHash` دارد؛ refresh قبلی با rotation مصرف می‌شود و replay، خانوادهٔ نشست را revoke می‌کند | `backend/src/services/auth.service.ts:L152-L179,L579-L668`; `backend/src/models/AuthSession.ts:L5-L21` |
| Cookieها | `asoudeh_access`: HttpOnly، ۱۵ دقیقه، `/api/v1`; `asoudeh_refresh`: HttpOnly، ۳۰ روز، `/api/v1/auth`; `asoudeh_csrf`: قابل‌خواندن برای JS، ۳۰ روز، `/api/v1`; `asoudeh_registration`: HttpOnly، ۵ دقیقه، `/api/v1/auth/register`. همگی `SameSite=Lax`; `Secure` فقط در `NODE_ENV=production`. | `backend/src/controllers/auth.controller.ts:L28-L70,L91-L120` |
| CSRF و Origin | Origin باید با origin تنظیم‌شدهٔ `CLIENT_URL` یکی باشد؛ token از cookie با header `X-CSRF-Token` مقایسهٔ constant-time می‌شود؛ mutationهای auth/profile و feature با هر دو guard پوشش داده شده‌اند | `backend/src/middleware/requireOrigin.ts:L5-L31`; `backend/src/middleware/csrf.ts:L24-L35`; `backend/src/routes/` |
| Refresh و idle | access عمر ۱۵ دقیقه، refresh عمر مطلق ۳۰ روز؛ idle timeout ده دقیقه؛ درخواست activity با نشست و CSRF معتبر deadline را جلو می‌برد | `backend/src/controllers/auth.controller.ts:L33-L37`; `backend/src/models/AuthSession.ts:L3-L18`; `backend/src/services/auth.service.ts:L672-L694` |
| ابطال نشست | logout refresh session را revoke می‌کند؛ reuse توکن قدیمی refresh، family را revoke می‌کند؛ حذف حساب همهٔ sessionهای کاربر را پاک و دسترسی را مسدود می‌کند | `backend/src/services/auth.service.ts:L579-L710,L757-L820`; `backend/src/services/accountDeletion.service.ts:L39-L60` |
| browser storage | access/refresh token و OTP code در `localStorage`/`sessionStorage` ذخیره نمی‌شوند. `sessionStorage` فقط مرحله/شماره/مهلت OTP، draft اختیاری تراکنش و شناسه/مهلت undo را نگه می‌دارد؛ theme در `localStorage` است. | `frontend/lib/api/client.ts:L7-L20`; `frontend/lib/auth/otpFlow.ts:L1-L52`; `frontend/app/(dashboard)/transactions/page.tsx:L208-L363`; `frontend/components/ui/ThemeToggle.tsx:L8-L55` |
| Simulator | فقط در development با `OTP_DEV_SIMULATOR_ENABLED`; کد از `OTP_DEV_FALLBACK_CODE` خوانده می‌شود و API آن را برنمی‌گرداند؛ در production فعال‌بودن simulator به‌وسیلهٔ env validation رد می‌شود | `backend/src/config/env.ts:L14-L19,L74-L80`; `backend/src/services/auth.service.ts:L252-L258`; `backend/src/controllers/auth.controller.ts:L72-L89` |
| SMS.ir و Sandbox | adapter از `SMSIR_MODE` با گزینه‌های sandbox/production و نام‌های `SMSIR_API_KEY`, `SMSIR_VERIFY_TEMPLATE_ID` پیکربندی می‌شود. پاسخ provider فقط پذیرش درخواست را ثابت می‌کند، نه تحویل handset. این بررسی SMS نفرستاد. | `backend/src/config/env.ts:L17-L19,L106-L112`; `backend/src/services/smsIrProvider.ts:L1-L132`; `docs/02_API_and_Development/API_Documentation.md:L25-L36`; `docs/04_Academic_and_Quality/Testing_and_Performance.md:L8-L9,L65` |

## ۵. مدل‌های داده، ایندکس و حذف

تمام مدل‌ها Mongoose و `timestamps` دارند مگر دو مدل rate-limit که عمداً timestamp خاموش دارند؛ `ref` روابط منطقی Mongoose است و به‌تنهایی FK/قید referential integrity در MongoDB ایجاد نمی‌کند.

| مدل / collection | فیلدهای اصلی و نوع | رابطه و ایندکس‌های اعلام‌شده | شاهد |
|---|---|---|---|
| `User` | `name:String`, `phone/email:String?`, `birthYear:Number?`, `initialBalance:Number` (عدد امن صحیح، پیش‌فرض ۰), `role` enum, تاریخ‌های حذف، `accessibilitySettings` | phone/email unique sparse؛ index زمان حذف + `_id` | `backend/src/models/User.ts:L9-L41` |
| `Category` | `userId:ObjectId|null`, `name/type/icon:String`, `isActive:Boolean` | `userId` به `User`; unique `(userId,type,name)`؛ `null` یعنی system category | `backend/src/models/Category.ts:L3-L16` |
| `Transaction` | `userId:ObjectId`, `type`, `amount:Number` مثبت integer تومان، `categoryId:ObjectId`, `date:Date`, `note:String?`, `deletedAt:Date|null` | ref به `User` و `Category`; indexهای owner/deleted/date، owner/category/date، owner/amount و owner/type/category/date | `backend/src/models/Transaction.ts:L3-L34` |
| `Budget` | `userId`, `categoryId`, `monthKey:String`, `limitAmount:Number` integer تومان | unique `(userId,categoryId,monthKey)`؛ lookup `(userId,monthKey)` | `backend/src/models/Budget.ts:L4-L42` |
| `Reminder` | `userId`, `title`, `date:Date`, `recurrence:none/monthly`, `amount:Number?`, `isActive`, `deletedAt` | ref به `User`; indexهای owner/deleted/date و active/date | `backend/src/models/Reminder.ts:L3-L25` |
| `ReminderCompletion` | `reminderId`, `userId`, `monthKey`, `completedAt:Date` | unique `(reminderId,monthKey)`؛ lookup user/month و user/reminder/time | `backend/src/models/ReminderCompletion.ts:L4-L45` |
| `CaregiverLink` | `seniorId`, `caregiverId?`, `caregiverPhone?`, `status`, سه Boolean مجوز، زمان‌های پاسخ/لغو | دو ref به `User`; lookupهای senior, phone, caregiver؛ unique partial برای invitation فعال/درانتظار با phone | `backend/src/models/CaregiverLink.ts:L3-L42` |
| `AuditLog` | `actorId`, `targetUserId`, `action` enum؛ timestamps | دو ref به `User`; indexهای actor/target و target/createdAt | `backend/src/models/AuditLog.ts:L3-L26` |
| `AuthSession` | `userId`, `familyId`, `tokenHash`, expiry مطلق/idle، rotated/revoked، successor | ref به `User`; unique tokenHash؛ TTL روی expiresAt | `backend/src/models/AuthSession.ts:L5-L21` |
| `OtpChallenge` | phone hash/phone، `otpHash`, delivery mode، send-lock، تلاش‌ها، block/expiry/verified | phoneHash unique؛ TTL روی deleteAt؛ OTP خام فیلد ندارد | `backend/src/models/OtpChallenge.ts:L3-L24` |
| `OtpRateLimit` | `_id` keyed identifier، آرایهٔ timestampهای درخواست، expiry | TTL روی expiresAt | `backend/src/models/OtpRateLimit.ts:L3-L15` |
| `AssistantRateLimit` | `_id` شناسهٔ هش‌شده/پنجره، count، expiry | TTL روی expiresAt | `backend/src/models/AssistantRateLimit.ts:L3-L14` |

**مبلغ:** `Transaction.amount`, سقف budget و reminder در DB به `Number` صحیح امن بر حسب تومان ذخیره می‌شوند، نه رشتهٔ اعشاری؛ aggregationهای جمع با Decimal و تبدیل به عدد صحیح/`BigInt` انجام می‌شوند. شاهد: `backend/src/models/Transaction.ts:L6-L13`; `backend/src/validators/transaction.validator.ts:L22-L38`; `backend/src/services/dashboard.service.ts:L77-L136`.

**حذف تراکنش:** soft delete با `deletedAt`; فهرست/داشبورد/گزارش فقط `deletedAt:null` را می‌گیرند. Undo فقط برای همان owner و تا cutoff ده‌ثانیه‌ای است؛ بعد از cutoff پاسخ not-restorable می‌شود. شاهد: `backend/src/services/transactions.service.ts:L116-L121,L270-L318`; آزمون `backend/src/tests/transactions.api.test.ts:L555-L721`.

**AuditLog مراقب:** رویدادهای `caregiver.invited`, `.accepted`, `.rejected`, `.revoked`, `.summary_viewed`, `.transactions_viewed`, `.report_viewed` ثبت می‌شوند؛ login و تمام عملیات مالی در enum فعلی AuditLog نیستند. شاهد: `backend/src/models/AuditLog.ts:L5-L22`; `backend/src/services/caregiver.service.ts:L133-L143`.

**ایندکس‌ها و production:** در production، Mongoose auto-index خاموش است؛ اسکریپت `db:ensure-indexes` جداگانه وجود دارد. وجود تعریف schema به معنی rollout ایندکس روی database جاری نیست. شاهد: `backend/src/config/db.ts:L1-L8`; `backend/package.json:L18-L23`; `docs/01_Architecture_and_Design/Database_Design.md:L42-L55`.

## ۶. منطق کسب‌وکار

| موضوع | رفتار واقعی | شاهد |
|---|---|---|
| مانده | `remaining = initialBalance + income(current Jalali month) - expenses(current Jalali month)`؛ `initialBalance` در `User` است، default صفر. تراکنش حذف‌شده شمرده نمی‌شود. | `backend/src/models/User.ts:L22-L26`; `backend/src/services/dashboard.service.ts:L65-L136`; `backend/src/services/caregiver.service.ts:L386-L435` |
| بودجه | وضعیت با مقایسهٔ دقیق integer: `<80% normal`, `>=80% و <100% warning`, `>=100% exceeded`. `percentageUsed` فقط برای نمایش به یک‌دهم درصد گرد می‌شود. | `backend/src/services/budgets.service.ts:L65-L96`; `backend/src/tests/budgets.api.test.ts:L495-L539` |
| ماه شمسی | وابستگی مستقل شمسی نیست؛ `Intl.DateTimeFormat` با `u-ca-persian` و `Asia/Tehran` برای روز جاری، UTC برای date-only. بازهٔ ماه `[startDate,endDateExclusive)` است؛ key به شکل `MM-YYYY`. | `backend/src/utils/jalaliMonth.ts:L3-L14,L55-L101,L112-L137` |
| یادآور تکراری | `none` پس از تکمیل غیرفعال می‌شود؛ `monthly` یک completion برای همان `monthKey` دارد. unique index + upsert، تکرار هم‌زمان همان ماه را idempotent می‌کند؛ ماه کوتاه روز anchor را clamp می‌کند و anchor اصلی را نگه می‌دارد. | `backend/src/services/reminders.service.ts:L263-L354`; `backend/src/utils/jalaliMonth.ts:L145-L160`; `backend/src/models/ReminderCompletion.ts:L38-L45` |
| دسته‌بندی | `userId:null` دستهٔ سیستمی؛ ObjectId دستهٔ شخصی. نوع باید با درآمد/هزینه سازگار باشد؛ system category قابل تغییر نیست. حذف category در نسخهٔ جاری عمداً `409 CATEGORY_DELETION_UNAVAILABLE` می‌دهد، حتی اگر سند قبلی حذف داده را وعده داده باشد. | `backend/src/models/Category.ts:L3-L16`; `backend/src/services/transactions.service.ts:L86-L113`; `backend/src/services/categories.service.ts:L1-L150`; `backend/src/tests/categories.api.test.ts:L235-L266` |
| مالکیت مالی | شناسهٔ user از `req.user` می‌آید؛ serviceهای transaction/budget/category/report/reminder/dashboard به ownerId در query محدود می‌شوند. Caregiver service نیز لینک فعال، seniorId، caregiverId و permission را می‌سنجد و در چند read قبل/بعد از query بازاعتبارسنجی می‌کند. | `backend/src/controllers/transactions.controller.ts:L26-L59`; `backend/src/services/transactions.service.ts:L116-L131,L209-L223`; `backend/src/services/caregiver.service.ts:L344-L374,L386-L459` |
| مراقب، دعوت تا لغو | `pending` تا پذیرش؛ accept => `active`; reject => `revoked`; owner می‌تواند pending/active را revoke کند؛ دعوت مجدد پس از revoked سند را به pending برمی‌گرداند. مجوزهای جداگانه `VIEW_SUMMARY`, `VIEW_TRANSACTIONS`, `VIEW_REPORTS`; هیچ write مسیر مراقب ندارد. | `backend/src/services/caregiver.service.ts:L156-L206,L267-L340,L344-L374`; `backend/src/models/CaregiverLink.ts:L3-L42`; `backend/src/routes/caregiver.routes.ts:L28-L75` |
| ثبت ممیزی مراقب | رویدادهای invitation/response/revoke و هر یک از سه read بالا با actor/target ذخیره می‌شوند. | `backend/src/services/caregiver.service.ts:L133-L143,L386-L459`; `backend/src/models/AuditLog.ts:L3-L26` |
| حذف حساب و worker | OTP معتبر، حذف را ۳۰ روز زمان‌بندی و sessionها را فوراً مسدود می‌کند. worker در startup و هر ۶۰ ثانیه حداکثر ۱۰۰ حساب را پردازش می‌کند؛ حذف اسناد وابسته Promise.all است، نه transaction اتمیک چندمجموعه‌ای؛ خطاها retryپذیر و هر حساب جدا log می‌شود. | `backend/src/services/auth.service.ts:L757-L820`; `backend/src/services/accountDeletion.service.ts:L18-L110`; `backend/src/server.ts:L9-L29` |
| Pagination و جست‌وجو | تراکنش‌ها `page/pageSize` و `.skip()` دارند، cursor نیستند. `search` با regex literal escape روی note/category انجام می‌شود؛ full-text index دیده نشد. | `backend/src/validators/transaction.validator.ts:L42-L58`; `backend/src/services/transactions.service.ts:L69-L70,L143-L166`; `backend/src/models/Transaction.ts:L22-L34` |
| دادهٔ dashboard | summary روی هر GET با aggregate و query تراکنش از نو محاسبه می‌شود؛ model/cache/materialized dashboard summary پیدا نشد. | `backend/src/services/dashboard.service.ts:L65-L145`; `backend/src/models/` |

## ۷. Frontend، دسترس‌پذیری و PWA

### مسیرهای App Router

`(public)`, `(auth)`, `(dashboard)` گروه‌های route هستند و در URL دیده نمی‌شوند. این جدول مسیرهای صفحه‌ای را از `frontend/app/**` فهرست می‌کند؛ metadata routes و boundaryها پس از آن آمده‌اند.

| URL | کارکرد و شاهد کد |
|---|---|
| `/` | صفحهٔ معرفی عمومی؛ `frontend/app/(public)/page.tsx:L1-L30` |
| `/about`, `/contact`, `/faq`, `/guide`, `/privacy`, `/terms` | صفحات محتوایی عمومی؛ `frontend/app/(public)/about/page.tsx:L1-L8`, `frontend/app/(public)/contact/page.tsx:L1-L8`, `frontend/app/(public)/faq/page.tsx:L1-L39`, `frontend/app/(public)/guide/page.tsx:L1-L8`, `frontend/app/(public)/privacy/page.tsx:L1-L8`, `frontend/app/(public)/terms/page.tsx:L1-L8`; metadata در `frontend/lib/publicPages/content.ts:L1-L200` |
| `/login`, `/verify-otp` | درخواست OTP و تأیید/تکمیل نام؛ `frontend/app/(auth)/login/page.tsx:L32-L104`; `frontend/app/(auth)/verify-otp/page.tsx:L30-L180` |
| `/welcome` | onboarding سه مرحله‌ای، GET/PATCH profile؛ `frontend/app/(dashboard)/welcome/page.tsx:L23-L131` |
| `/dashboard` | جمع‌های ماه جاری؛ `frontend/app/(dashboard)/dashboard/page.tsx:L55-L98` |
| `/transactions` | فهرست، فیلتر، create/edit/delete/restore و draft اختیاری؛ `frontend/app/(dashboard)/transactions/page.tsx:L120-L192,L465-L595` |
| `/transactions/new` | سازگاری مسیر قدیمی؛ redirect به `/transactions`; `frontend/app/(dashboard)/transactions/new/page.tsx:L1-L4` |
| `/categories` | دسته‌های سیستم/شخصی و مدیریت؛ `frontend/app/(dashboard)/categories/page.tsx:L28-L179` |
| `/budgets` | بودجهٔ ماهانه؛ `frontend/app/(dashboard)/budgets/page.tsx:L59-L200` |
| `/reminders` | ساخت/ویرایش/تکمیل/آرشیو یادآور؛ `frontend/app/(dashboard)/reminders/page.tsx:L46-L205` |
| `/reports` | گزارش ماهانه؛ chart component با import تنبل؛ `frontend/app/(dashboard)/reports/page.tsx:L42-L168` |
| `/caregiver` | invitationها و seniorهای قابل دسترس؛ `frontend/app/(dashboard)/caregiver/page.tsx:L48-L198` |
| `/caregiver/:seniorId` | summary/transactions/report مجاز؛ `frontend/app/(dashboard)/caregiver/[seniorId]/page.tsx:L50-L131` |
| `/settings` | profile، accessibility، theme، logout و حذف حساب؛ `frontend/app/(dashboard)/settings/page.tsx:L31-L117,L290-L399` |
| `/manifest.webmanifest`, `/robots.txt`, `/sitemap.xml` | metadata routeها: `frontend/app/manifest.ts:L1-L42`, `frontend/app/robots.ts:L1-L25`, `frontend/app/sitemap.ts:L1-L10` |
| 404 و خطا | `frontend/app/not-found.tsx`, `frontend/app/error.tsx`, `frontend/app/global-error.tsx`, `frontend/app/(dashboard)/error.tsx` |

### معماری UI و داده

| موضوع | واقعیت | شاهد |
|---|---|---|
| API client | Axios با `withCredentials:true`; برای mutationها CSRF bootstrap می‌گیرد؛ CSRF token را از response نگه می‌دارد؛ روی 401 در مسیرهای feature مجاز refresh را single-flight می‌کند و درخواست را یک‌بار retry می‌کند. | `frontend/lib/api/client.ts:L7-L112` |
| State | state عمدتاً React local `useState/useEffect`; Redux/Zustand/React Query/SWR در manifestها یافت نشد. داده‌ها از client API و state صفحه می‌آیند. | نمونه‌ها: `frontend/app/(dashboard)/dashboard/page.tsx:L55-L98`; `frontend/components/layout/AppShell.tsx:L45-L75`; نبود کتابخانهٔ مدیریت state در `frontend/package.json:L15-L30` |
| RTL و font | `<html lang="fa" dir="rtl">`; فونت محلی Estedad variable با `display:'swap'` برای Arabic/Latin/Latin-ext؛ CSS در layout وارد می‌شود. | `frontend/app/layout.tsx:L1-L65,L96-L118` |
| نمودار | `DeferredExpenseCategoryChart` پس از نزدیک‌شدن به viewport با `IntersectionObserver(rootMargin:200px)` dynamic-import می‌کند؛ component فعلی فهرست و progress bar ARIA است، نه Recharts یا نمودار SVG/canvas. | `frontend/components/reports/DeferredExpenseCategoryChart.tsx:L1-L62`; `frontend/components/reports/ExpenseCategoryChart.tsx:L1-L62` |
| text scale | چهار مقدار `1`, `1.25`, `1.5`, `2` (۱۰۰٪، ۱۲۵٪، ۱۵۰٪، ۲۰۰٪) ذخیره در profile؛ contrast boolean. | `backend/src/validators/auth.validator.ts:L27-L34`; `frontend/app/(dashboard)/settings/page.tsx:L290-L308` |
| theme | روشن/تیره در `localStorage` با کلید `asoudeh.theme`; initializer پیش از تعامل در root layout. این ترجیح با accessibility settings ذخیره‌شده در User یکی نیست. | `frontend/components/ui/ThemeToggle.tsx:L8-L55`; `frontend/app/layout.tsx:L109-L116` |
| touch/focus/ARIA | حداقل هدف تعاملی با `--touch-target-min:3rem`; focus-visible مشخص؛ فرم‌ها `aria-invalid/aria-describedby`; وضعیت‌ها از `role=status/alert` و `aria-live` استفاده می‌کنند. این شواهد certification نیست. | `frontend/styles/tokens.css:L3-L32`; `frontend/styles/base.css:L69-L80,L138-L172`; `frontend/app/(dashboard)/settings/page.tsx:L246-L268`; `frontend/components/layout/AppShell.tsx:L235-L239` |
| گفتار | `SpeechSynthesis` مرورگر؛ voice فارسی انتخاب می‌شود، `fa-IR` fallback و کنترل شروع/توقف؛ متنی که کاربر می‌بیند به دستگاه فرستاده نمی‌شود. | `frontend/components/layout/AppShell.tsx:L85-L137,L213-L239`; `frontend/tests/app-shell.spec.ts:L375-L440` |
| Assistant | backend فقط سؤال واردشده + referenceهای منتخب از راهنمای عمومی را به provider سازگار می‌فرستد؛ دادهٔ حساب/مالی در payload این flow نیست؛ unavailable تا تنظیم provider؛ max message 1000 char و 10 درخواست/دقیقه. | `backend/src/validators/assistant.validator.ts:L1-L7`; `backend/src/services/assistant.service.ts:L11-L89`; `backend/src/services/assistantProvider.ts:L1-L144` |
| PWA | manifest با `display:standalone`; registration فقط production؛ install prompt و پیام اتصال دارد. service worker هنگام install فقط `/offline.html` و `/logo/asoudeh-symbol.svg` را cache می‌کند؛ fetch فقط same-origin GET navigation را network-first می‌کند و در شکست `/offline.html` را برمی‌گرداند؛ API و صفحهٔ مالی cache نیستند. | `frontend/app/manifest.ts:L1-L42`; `frontend/components/ServiceWorkerRegistration.tsx:L1-L187`; `frontend/public/sw.js:L1-L42` |
| ذخیرهٔ browser | access/refresh/OTP code ذخیره نمی‌شوند؛ theme و نشانگرهای UI در localStorage؛ OTP step/phone، draft opt-in و undo metadata در sessionStorage. | `frontend/lib/auth/otpFlow.ts:L1-L52`; `frontend/app/(dashboard)/transactions/page.tsx:L208-L363`; `frontend/components/ui/ThemeToggle.tsx:L8-L55` |

## ۸. تصمیم‌های طراحی مرتبط با سالمندان

| تصمیم | شاهد فایل/خط | آنچه واقعاً قابل اثبات است |
|---|---|---|
| زبان فارسی و RTL | `frontend/app/layout.tsx:L96-L108` | زبان سند و جهت پایهٔ صفحه تنظیم شده است. |
| فونت خوانا و self-hosted | `frontend/app/layout.tsx:L1-L65` | Estedad محلی و `font-display: swap`; به‌تنهایی خوانایی برای هر کاربر را اثبات نمی‌کند. |
| چهار مقیاس متن | `frontend/app/(dashboard)/settings/page.tsx:L290-L308`; `backend/src/validators/auth.validator.ts:L27-L34` | 100/125/150/200 درصد؛ persist در profile. |
| کنتراست بالا و پوسته | `frontend/app/(dashboard)/layout.tsx:L35-L61`; `frontend/styles/base.css:L143-L172`; `frontend/components/ui/ThemeToggle.tsx:L8-L69` | high-contrast attribute و light/dark theme وجود دارد؛ رعایت کامل WCAG تأیید نشده است. |
| اهداف لمسی و فوکوس | `frontend/styles/tokens.css:L32`; `frontend/styles/base.css:L69-L80,L138-L172` | token حداقل 3rem و حلقهٔ focus-visible. |
| برچسب و اعلام وضعیت | `frontend/app/(dashboard)/settings/page.tsx:L246-L268,L290-L316`; `frontend/components/layout/AppShell.tsx:L235-L239` | label/error association و live status در نمونه‌های کلیدی وجود دارد. |
| خواندن با گفتار سیستم | `frontend/components/layout/AppShell.tsx:L85-L137,L213-L239` | قابلیت opt-in و stop؛ voice دستگاه در تست‌ها mock است. |
| جریان کوتاه ثبت | `frontend/app/(dashboard)/transactions/page.tsx:L434-L478`; `frontend/tests/transactions.spec.ts:L69-L211` | فرم سه‌مرحله‌ای در E2E ثبت شده؛ زمان انجام کاربر واقعی اندازه‌گیری نشده است. |
| مراقب با حداقل دسترسی | `backend/src/services/caregiver.service.ts:L344-L374,L386-L459` | server-side read-only permission check؛ مصاحبه/ارزیابی سالمند انجام‌شده یافت نشد. |

## ۹. راستی‌آزمایی ادعاهای مشخص‌شده

| حرف | گزاره | نتیجه | شاهد |
|---|---|---|---|
| a | OTP شش‌رقمی، ۵ دقیقه، ۵ تلاش، ۱۰ دقیقه مسدودی | تأیید | `backend/src/utils/authCrypto.ts:L37-L40`; `backend/src/services/auth.service.ts:L26-L39,L395-L440`; `backend/src/tests/auth.api.test.ts:L497-L553` |
| b | access/refresh token در Local Storage نیست | تأیید | `frontend/lib/api/client.ts:L7-L20`; storage helpers؛ `frontend/tests/auth.spec.ts:L163-L236,L482-L553` |
| c | CSRF و Origin پیاده‌سازی شده | تأیید برای mutationهای guarded | `backend/src/middleware/requireOrigin.ts:L5-L31`; `backend/src/middleware/csrf.ts:L24-L35`; نمونهٔ routeها: `backend/src/routes/transactions.routes.ts:L23-L53` |
| d | مراقب فقط‌خواندنی و server-enforced است | تأیید | `backend/src/services/caregiver.service.ts:L344-L374,L386-L459`; `backend/src/routes/caregiver.routes.ts:L56-L75`; `backend/src/tests/caregiver.api.test.ts:L170-L330` |
| e | مالکیت داده در «هر» درخواست مالی بررسی می‌شود | ناقص به‌عنوان ادعای جامع؛ الگوی owner scope در serviceها هست، اما آزمون مستقل هر route/ترکیب در suite تضمین نشده | `backend/src/services/transactions.service.ts:L116-L131`; `backend/src/services/budgets.service.ts:L143-L164`; آزمون‌های مالکیت `backend/src/tests/transactions.api.test.ts:L500-L554`, `backend/src/tests/budgets.api.test.ts:L427-L494` |
| f | همهٔ ورودی‌ها Zod دارند | رد به‌صورت لفظی؛ body/params/queryهای نیازمند اعتبارسنجی schema دارند، اما cookie/headerها Zod نیستند و endpointهای بدون ورودی schema ندارند | `backend/src/validators/validateBody.ts:L1-L72`; routeهای بدون schema مثل `backend/src/routes/dashboard.routes.ts:L7`, `backend/src/routes/auth.routes.ts:L37-L39` |
| g | مانده = اولیه + درآمد − هزینه | تأیید | `backend/src/services/dashboard.service.ts:L122-L136`; `backend/src/models/User.ts:L22-L26` |
| h | completion یادآور فقط همان ماه شمسی است | تأیید برای monthly recurrence؛ `none` یک‌بار تکمیل و غیرفعال می‌شود | `backend/src/services/reminders.service.ts:L263-L354`; unique index `backend/src/models/ReminderCompletion.ts:L38-L45` |
| i | PWA نصب‌پذیر و آفلاین فقط صفحهٔ عمومی است | ناقص: manifest/install UI هست؛ offline fallback فقط `/offline.html` و نصب واقعی وابسته به browser و production است | `frontend/app/manifest.ts:L1-L42`; `frontend/public/sw.js:L1-L42`; `frontend/tests/pwa.spec.ts:L3-L86` |
| j | تست‌ها از MongoDB Memory Server استفاده می‌کنند | رد؛ هیچ وابستگی وجود ندارد، تست DB به MongoDB محلی `asoudeh_test` متصل می‌شود | lockfiles: `mongodb-memory-server` یافت نشد؛ `backend/src/tests/database.test.ts:L13-L40,L150-L158` |
| k | axe در پروژه هست | تأیید: `@axe-core/playwright 4.14.0` | `frontend/package.json:L22-L30`; `frontend/tests/accessibility.spec.ts:L150-L220` |
| l | نمودارها با Recharts هستند | رد؛ dependency یافت نشد؛ گزارش فعلی HTML list/progressbar دارد | lockfileها: `recharts` یافت نشد؛ `frontend/components/reports/ExpenseCategoryChart.tsx:L1-L62` |
| m | حذف تراکنش نرم و قابل بازیابی است | تأیید تا ۱۰ ثانیه | `backend/src/services/transactions.service.ts:L270-L318`; `backend/src/tests/transactions.api.test.ts:L555-L721` |
| n | هیچ reminder، notification یا پیامک خارجی نمی‌فرستد | تأیید برای reminder/invitation؛ SMS خارجی فقط OTP از adapter است، نه reminder notification | `backend/src/services/reminders.service.ts:L203-L355`; `backend/src/services/caregiver.service.ts:L156-L206`; `backend/src/services/smsIrProvider.ts:L1-L132`; `docs/04_Academic_and_Quality/Roadmap_and_Specification.md:L37` |

### شواهد کارایی و cache

| سنجه/رفتار | نتیجهٔ موجود |
|---|---|
| LCP صفحهٔ خانه | 1,951ms در یک اجرای محلی Lighthouse با موبایل در 2026-11-09؛ زیر هدف 2.5s، اما دادهٔ field/شبکهٔ واقعی نیست. `docs/04_Academic_and_Quality/Testing_and_Performance.md:L69-L76` |
| CLS | 0.000 در همان اجرا؛ زیر 0.1، اما فقط صفحهٔ خانه و اجرای محلی. `docs/04_Academic_and_Quality/Testing_and_Performance.md:L75-L77` |
| INP | عددی گزارش نشده؛ هدف `<200ms` قابل تأیید نیست. `docs/04_Academic_and_Quality/Testing_and_Performance.md:L77,L88` |
| ETag/304 | تست `GET /` نشان می‌دهد Express برای پاسخ بدون تغییر با `If-None-Match`، 304 می‌دهد؛ این شاهد همهٔ endpointهای API نیست. `backend/src/tests/health.test.ts:L143-L162` |
| API caching | روی تمام `/api/v1`، `Cache-Control: private, no-store`; stale-while-revalidate برای API پیاده‌سازی/اثبات نشده است. `backend/src/app.ts:L49-L52` |
| bfcache | در کد frontend، handlerهای `unload`/`beforeunload` یافت نشد؛ اما no-store سراسری API و تضمین نکردن browser cache به معنی bfcache certification نیست. `backend/src/app.ts:L49-L52`; جست‌وجوی `frontend/app`, `frontend/components`, `frontend/lib`: `unload` یافت نشد |
| Dashboard precompute | aggregation در هر درخواست dashboard؛ مدل ذخیرهٔ summary/precomputed یافت نشد. `backend/src/services/dashboard.service.ts:L65-L136` |
| JS/image budget در CI | سقف کل JS=1,400,000 bytes، بزرگ‌ترین فایل JS=300,000؛ تصاویر public کل=200,000 و هر فایل=100,000؛ workflow budget را اجرا می‌کند. `frontend/scripts/check-performance-budget.mjs:L7-L10,L53-L63`; `.github/workflows/ci.yml:L61-L66` |
| متن آماری بی‌استفاده | اسکریپت‌های analytics شناخته‌شده در layout/package جست‌وجو شدند و موردی یافت نشد؛ این نتیجه تضمین نبودن analytics در deployment خارجی نیست. `frontend/app/layout.tsx:L1-L118`; `frontend/package.json:L1-L30` |

## ۱۰. محدودیت‌ها و موارد تأییدنشده

### TODO/FIXME

| مورد | شاهد | اثر |
|---|---|---|
| TODO برای جایگزینی مقادیر نمایشی صفحهٔ تماس با اطلاعات تأییدشدهٔ مالک محصول | `frontend/lib/publicPages/content.ts:L24` | محتوای تماس placeholder است؛ فرم تماس/کانال پیام‌رسانی از آن نتیجه نمی‌شود. |
| FIXME/XXX/HACK دیگری در `backend/src`, `frontend/app`, `frontend/components`, `frontend/lib`, `docs` | یافت نشد در جست‌وجوی این محدوده | نبودن marker متنی، نبودن نقص را اثبات نمی‌کند. |

### مواردی که اسناد خودشان تأییدنشده می‌دانند

| مورد | منبع |
|---|---|
| تحویل واقعی SMS و اعتبارنامه/قالب provider | `README.md:L7,L66-L70`; `docs/04_Academic_and_Quality/Roadmap_and_Specification.md:L19,L59,L71` |
| production deployment، backup/restore، index rollout و worker monitoring | `README.md:L7,L182-L188`; `docs/04_Academic_and_Quality/Testing_and_Performance.md:L99,L103,L105` |
| WCAG 2.2 AA، assistive technology و مطالعهٔ کاربران واقعی | `docs/04_Academic_and_Quality/Roadmap_and_Specification.md:L13,L22,L37,L64`; `docs/04_Academic_and_Quality/Testing_and_Performance.md:L102,L107` |
| INP و Web Vitals میدانی/شبکهٔ هدف | `docs/04_Academic_and_Quality/Testing_and_Performance.md:L75-L88` |
| اجرای کامل backend API suite در snapshot آخر | `docs/04_Academic_and_Quality/Testing_and_Performance.md:L61-L65` |
| اجرای production PWA test در suite توسعه | `docs/04_Academic_and_Quality/Testing_and_Performance.md:L29,L106`; `frontend/tests/pwa.spec.ts:L12-L86` |
| مجوز provider/حریم خصوصی AI و اتصال واقعی | `docs/04_Academic_and_Quality/Roadmap_and_Specification.md:L37,L71`; `docs/04_Academic_and_Quality/Testing_and_Performance.md:L106` |
| cross-browser/device coverage و رفتار واقعی multi-tab | `docs/04_Academic_and_Quality/Project_Report.md:L353`; `docs/04_Academic_and_Quality/Testing_and_Performance.md:L96,L107` |

## ۱۱. آمار مخزن

| سنجه | نتیجه / روش |
|---|---|
| Commitها | 317 commit در refs در دسترس (`git rev-list --count --all`؛ snapshot 2026-11-23) |
| تاریخ اولین commit | 2026-10-20 |
| تاریخ آخرین commit روی `main` | 2026-11-23؛ `4e69a4c Finalize frontend UX and accessibility improvements` |
| شاخه‌های محلی | `main`, `release/v1.0.0`, `perf/seo-and-performance`, `refactor/clean-code-and-bugs`, `refactor/design-system`, `security/error-handling`, `docs/add-comprehensive-documentation`, `docs/restructure-documentation` |
| refs شاخهٔ remote | `origin/main`, `origin/docs/add-comprehensive-documentation` |
| وضعیت پیش از افزودن این deliverable | `main...origin/main`؛ clean |
| خطوط و فایل‌ها | Frontend: 11,440 خط / 81 فایل؛ Backend: 7,482 / 86؛ آزمون‌ها: 10,818 / 40؛ مستندات: 2,361 / 21 (شامل README و `docs/**`). شمارش خط‌ها روی `.ts/.tsx/.js/.jsx/.mjs/.cjs/.css/.scss/.html/.md/.mmd` انجام شده؛ `node_modules`, lockfileها، خروجی build و فایل‌های دودویی حذف شده‌اند؛ آزمون‌ها از کد اجرایی جدا هستند. |

## ۱۲. نمودارهای Mermaid

فایل‌های زیر کنار این گزارش و بر مبنای routeها، سرویس‌ها و modelهای ذکرشده ساخته شده‌اند:

| فایل نمودار | محدودهٔ شاهد |
|---|---|
| `docs/diagrams/architecture.mmd` | `backend/src/app.ts:L15-L69`; `frontend/app/layout.tsx:L1-L118`; `backend/src/services/smsIrProvider.ts:L1-L132`; `backend/src/services/assistantProvider.ts:L1-L144` |
| `docs/diagrams/er.mmd` | روابط و ایندکس‌ها از مدل‌های جدول بخش ۵؛ برای نمونه `backend/src/models/User.ts:L9-L41`, `backend/src/models/Transaction.ts:L3-L34`, `backend/src/models/CaregiverLink.ts:L3-L42` |
| `docs/diagrams/sequence-otp-login.mmd` | `backend/src/routes/auth.routes.ts:L29-L55`; `backend/src/controllers/auth.controller.ts:L28-L70,L72-L120`; `backend/src/services/auth.service.ts:L220-L391,L579-L710`; `backend/src/middleware/csrf.ts:L24-L35`; `backend/src/middleware/requireOrigin.ts:L5-L31`; `frontend/lib/api/client.ts:L1-L112` |
| `docs/diagrams/sequence-add-transaction.mmd` | `backend/src/routes/transactions.routes.ts:L22-L53`; `backend/src/services/transactions.service.ts:L209-L268`; `backend/src/services/dashboard.service.ts:L65-L145`; `backend/src/services/budgets.service.ts:L143-L205` |
| `docs/diagrams/caregiver-state.mmd` | `backend/src/models/CaregiverLink.ts:L3-L42`; `backend/src/services/caregiver.service.ts:L156-L206,L267-L374`; `backend/src/routes/caregiver.routes.ts:L28-L75` |
| `docs/diagrams/account-deletion.mmd` | `backend/src/services/auth.service.ts:L757-L820`; `backend/src/controllers/auth.controller.ts:L144-L183`; `backend/src/services/accountDeletion.service.ts:L18-L110`; `backend/src/server.ts:L9-L29` |

## ۱۳. ناسازگاری مستندات با کد و اطلاعات مفقود

| مورد | ادعای سند | وضعیت در کد / ارجاع |
|---|---|---|
| عنوان/شناسهٔ نیازمندی‌ها | Roadmap می‌گوید اصل `FR-01..19` است و `FR-20` به بعد traceability؛ گزارش تاریخی برای FR-20/21 عنوان‌های cross-cutting دارد | اختلاف بین `docs/04_Academic_and_Quality/Roadmap_and_Specification.md:L41` و `docs/04_Academic_and_Quality/Project_Report.md:L308`؛ فایل مشخصات اولیه برای بازبینی مستقیم در checkout موجود نیست |
| NFR numbering | Roadmap شش کیفیت را بدون شناسه می‌آورد؛ Project_Report `NFR-01..10` با ترتیب/عناوین جدید ثبت کرده | شناسه/عنوان منفرد NFR در Roadmap: یافت نشد؛ مقایسهٔ `docs/04_Academic_and_Quality/Roadmap_and_Specification.md:L41-L44` و `docs/04_Academic_and_Quality/Project_Report.md:L351-L360`؛ فایل منبع اولیه در checkout موجود نیست |
| API profile/deletion/caregiver | قرارداد فعلی مسیرهای `/api/v1/me`, `/api/v1/me/profile`, `/api/v1/auth/account-deletion` و caregiver را ثبت می‌کند | این موارد با routeهای کد هم‌خوان‌اند؛ برای نمونه `docs/02_API_and_Development/API_Documentation.md:L56-L63,L87-L101,L188-L197`; `backend/src/routes/auth.routes.ts:L27-L55`, `backend/src/routes/caregiver.routes.ts:L28-L75`. ناسازگاری در این مسیرها یافت نشد. |
| Budget methods | خلاصهٔ تاریخی مشخصات اولیه GET/POST و PUT/DELETE را پیشنهاد می‌کند | کد GET/POST/PATCH/DELETE دارد؛ `backend/src/routes/budgets.routes.ts:L21-L46`; فایل منبع اولیه برای بازبینی مستقیم در checkout نیست |
| مدل transaction | اسناد اولیه `occurredOn`, `description` را به‌کار می‌برند | schema فعلی `date`, `note` است؛ `backend/src/models/Transaction.ts:L3-L20`; طرح مدل در `docs/01_Architecture_and_Design/Database_Design.md:L15-L19` |
| یادآور | خلاصهٔ تاریخی مشخصات اولیه فیلدهای `repeat`, `status`, `doneAt` را پیشنهاد می‌کند | کد `recurrence`, `isActive`, `deletedAt` و collection مجزای `ReminderCompletion` دارد؛ `backend/src/models/Reminder.ts:L3-L25`, `backend/src/models/ReminderCompletion.ts:L4-L45`; فایل منبع اولیه برای بازبینی مستقیم در checkout نیست |
| OTP/auth models | سند اولیه `otpCodes`/`refreshTokens` را نام می‌برد | schemaهای واقعی `OtpChallenge`, `OtpRateLimit`, `AuthSession` هستند؛ `backend/src/models/OtpChallenge.ts:L3-L24`, `backend/src/models/OtpRateLimit.ts:L3-L15`, `backend/src/models/AuthSession.ts:L5-L21` |
| نمودار گزارش | Project_Report/مشخصات از Recharts نام می‌برند | dependency `recharts` نیست؛ component فعلی list/progressbar است، نه نمودار کتابخانه‌ای؛ `frontend/components/reports/ExpenseCategoryChart.tsx:L1-L62` |
| آزمون DB | در تحلیل تاریخی، مشخصات اولیه `mongodb-memory-server` را پیشنهاد می‌کرد | lockfileها آن را ندارند؛ تست‌های API به MongoDB محلی مجزا وابسته‌اند؛ `backend/src/tests/database.test.ts:L13-L40`; `docs/04_Academic_and_Quality/Testing_and_Performance.md:L33,L61-L65` |
| حد کارایی/آزمون | اسناد قدیمی قبولی کلی آزمون/هدف کمتر از ۳s را می‌آورند | INP اصلاً گزارش نشده؛ اجرای کامل backend در snapshot مستند ناقص بوده؛ `docs/04_Academic_and_Quality/Testing_and_Performance.md:L57-L65,L75-L88` |
| حذف دسته | سند اولیه جابه‌جایی تراکنش‌ها به «متفرقه» با تأیید را پیش‌بینی می‌کند | کد حذف دسته را عمدی با 409 رد می‌کند؛ `backend/src/services/categories.service.ts:L1-L150`, `backend/src/tests/categories.api.test.ts:L235-L266`; `docs/04_Academic_and_Quality/Roadmap_and_Specification.md:L37` |
| ارسال دعوت و reminder | مشخصات اولیه سناریوی دعوت/یادآوری را توصیف می‌کند | invitation و reminder فقط درون برنامه ثبت/نمایش می‌شوند؛ ارسال خارجی وجود ندارد؛ `backend/src/services/caregiver.service.ts:L156-L206`; `backend/src/services/reminders.service.ts:L203-L355`; `docs/04_Academic_and_Quality/Roadmap_and_Specification.md:L37` |
| MongoDB | اسناد معماری Atlas را به‌عنوان مقصد پیشنهاد می‌کنند | در Compose staging image برابر `mongo:8.0`; این scaffold به‌تنهایی production deployment را ثابت نمی‌کند؛ `docker-compose.staging.yml:L1-L5`; `README.md:L186-L188` |

**اطلاعات لازم برای گزارش نهایی که در مخزن یافت نشد:** مشخصات کامل دانشگاه/درس/دانشجو/استاد برای صفحهٔ عنوان؛ نتیجهٔ واقعی user study (شرکت‌کننده، وظیفه، زمان، خطا، SUS و رضایت)؛ تأیید رسمی WCAG؛ INP و Core Web Vitals میدانی؛ مرورگر/دستگاه و شبکهٔ نماینده؛ تحویل واقعی SMS و شواهد provider/handset؛ نتیجهٔ استقرار، backup-restore و rollout ایندکس؛ شواهد penetration test؛ retention و پردازش داده در provider خارجی؛ و عنوان‌های مستقل FR/NFR در Roadmap. برای این موارد مقدار حدسی جایگزین نشده است.
