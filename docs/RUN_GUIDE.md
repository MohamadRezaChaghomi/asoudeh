# راهنمای نصب، آزمون و اجرای محلی در Windows

## پیش‌نیازها

- Node.js دقیقاً `22.14.0` طبق `.nvmrc` و npm همراه Node.
- MongoDB محلی روی `127.0.0.1:27017`. نسخهٔ CI در `.github/workflows/ci.yml`، `mongo:8.0` است؛ اجرای شواهد محلی این گزارش از MongoDB Windows Service نسخهٔ 8.2.3 استفاده کرد.
- هیچ URI دوردست، پایگاه توسعه/تولید یا شمارهٔ واقعی SMS برای آزمون‌ها استفاده نکنید. API tests فقط باید روی `asoudeh_test` باشند.

## نصب وابستگی‌ها

در PowerShell از ریشهٔ مخزن:

```powershell
npm ci --prefix backend
npm ci --prefix frontend
```

## تنظیم موقت متغیرهای آزمون Backend

این مقادیر فقط در همان پنجرهٔ PowerShell باقی می‌مانند. کلیدهای آزمون با مولد رمزنگاری سیستم ساخته می‌شوند و در فایل یا گزارش ذخیره نمی‌شوند.

```powershell
$env:NODE_ENV = 'test'
$env:MONGODB_URI = 'mongodb://127.0.0.1:27017/asoudeh_test'
$env:TEST_MONGODB_URI = 'mongodb://127.0.0.1:27017/asoudeh_test'
$env:OTP_DEV_SIMULATOR_ENABLED = 'false'
$env:SMSIR_API_KEY = ''
$env:SMSIR_SANDBOX_TEST_ENABLED = 'false'
$env:LOG_LEVEL = 'silent'
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$bytes = New-Object byte[] 48
$rng.GetBytes($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
$rng.GetBytes($bytes)
$env:AUTH_HASH_SECRET = [Convert]::ToBase64String($bytes)
$rng.Dispose()

npm run test:backend
npm --prefix backend run test:coverage

Remove-Item Env:NODE_ENV, Env:MONGODB_URI, Env:TEST_MONGODB_URI, Env:OTP_DEV_SIMULATOR_ENABLED, Env:SMSIR_API_KEY, Env:SMSIR_SANDBOX_TEST_ENABLED, Env:LOG_LEVEL, Env:JWT_SECRET, Env:AUTH_HASH_SECRET -ErrorAction SilentlyContinue
```

اگر آزمون اتصال یا replica set لازم داشته باشد، خطای واقعی را بررسی کنید؛ URI را به پایگاه دیگری تغییر ندهید و guard آزمون را دور نزنید. تست‌های provider از `fetch` mock می‌کنند؛ دستور Sandbox را اجرا نکنید، مگر opt-in صریح و شمارهٔ تحت کنترل خودتان داشته باشید.

## بررسی‌های پروژه

```powershell
npm run lint
npm run typecheck
npm run test:backend
npm --prefix backend run test:coverage
npm --prefix frontend run test:jalali
Set-Location frontend
.\node_modules\.bin\playwright.cmd test --workers=1
Set-Location ..
npm run build:backend
$env:NEXT_PUBLIC_API_URL = 'https://example.invalid/api/v1'
npm run build:frontend
Remove-Item Env:NEXT_PUBLIC_API_URL -ErrorAction SilentlyContinue
npm --prefix frontend run perf:budget
npm audit --omit=dev --prefix backend
npm audit --omit=dev --prefix frontend
```

`frontend/next.config.ts` عمداً URL غیر-HTTPS را برای production build رد می‌کند؛ `https://example.invalid/api/v1` فقط build-time مقدار نمونه است و نباید برای اجرای واقعی استفاده شود. آزمون Playwright از mockهای خودش استفاده می‌کند و به پایگاه داده یا OTP نیاز ندارد.

## اجرای محلی برنامه

ابتدا MongoDB محلی را اجرا کنید. برای اجرای محلی Backend در یک PowerShell، مقادیر زیر فقط برای همان ترمینال تنظیم می‌شوند. مقادیر کلیدی تصادفی‌اند و چاپ/ذخیره نمی‌شوند:

```powershell
$env:NODE_ENV = 'development'
$env:MONGODB_URI = 'mongodb://127.0.0.1:27017/asoudeh_test'
$env:CLIENT_URL = 'http://localhost:3000'
$env:PORT = '5000'
$env:OTP_DEV_SIMULATOR_ENABLED = 'false'
$env:SMSIR_API_KEY = ''
$env:SMSIR_SANDBOX_TEST_ENABLED = 'false'
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$bytes = New-Object byte[] 48
$rng.GetBytes($bytes)
$env:JWT_SECRET = [Convert]::ToBase64String($bytes)
$rng.GetBytes($bytes)
$env:AUTH_HASH_SECRET = [Convert]::ToBase64String($bytes)
$rng.Dispose()

npm run dev:backend
```

با SMS خالی و شبیه‌ساز خاموش، درخواست OTP عمداً پیامکی نمی‌فرستد؛ برای ورود واقعی باید provider را جداگانه و با مجوز مناسب پیکربندی کرد. این راهنما و گزارش هیچ SMS واقعی نمی‌فرستند. برای نمایش صفحات، از fixture/mockهای محلی بخش بعد استفاده کنید.

در پنجرهٔ جداگانهٔ Frontend، نشانی API را موقتاً با پورت Backend تنظیم کنید:

```powershell
$env:NEXT_PUBLIC_API_URL = 'http://localhost:5000/api/v1'
npm run dev:frontend
```

در checkout فعلی `frontend/.env.local` نشانی API را بدون پورت `5000` دارد. مقدار environment همان ترمینال به‌جای آن استفاده می‌شود؛ فایل `.env.local` را برای این کار تغییر ندهید. پس از اجرا، برنامه در `http://localhost:3000` و API در `http://localhost:5000/api/v1` در دسترس‌اند.

## تولید تصاویر گزارش با mockهای محلی

این اسکریپت فقط API fixture محلی را اجرا می‌کند و به MongoDB، سرویس SMS یا حساب واقعی وصل نمی‌شود. ابتدا در دو پنجرهٔ جداگانه این دو دستور را اجرا کنید:

```powershell
# پنجرهٔ اول، از ریشهٔ مخزن
$env:NEXT_PUBLIC_API_URL = 'http://127.0.0.1:5000/api/v1'
npm run dev:frontend

# پنجرهٔ دوم، از ریشهٔ مخزن
node .\scripts\screenshots\capture-screenshots.cjs --mock-api
```

در پنجرهٔ سوم، از ریشهٔ مخزن:

```powershell
node .\scripts\screenshots\capture-screenshots.cjs
```

خروجی PNG در `docs/screenshots/` قرار می‌گیرد. اندازه‌ها ۱۴۴۰×۹۰۰ و ۳۹۰×۸۴۴ هستند. داده‌ها ساختگی‌اند و نباید به‌عنوان اطلاعات واقعی کاربر تفسیر شوند.

## رفع خطاهای رایج

- `ECONNREFUSED` روی `127.0.0.1:27017`: سرویس MongoDB محلی اجرا نیست.
- هشدار guard پایگاه آزمون: بررسی کنید هر دو متغیر `MONGODB_URI` و `TEST_MONGODB_URI` دقیقاً به میزبان محلی و پایگاه `asoudeh_test` اشاره کنند.
- خطای URL ناامن در build: فقط برای build از URL نمونهٔ HTTPS بخش بالا استفاده کنید؛ اعتبارسنجی امنیتی Next را تغییر ندهید.
- خطای API روی صفحهٔ محلی: مقدار `NEXT_PUBLIC_API_URL` را در همان ترمینالی که Frontend را اجرا می‌کند روی `http://localhost:5000/api/v1` تنظیم کنید.
