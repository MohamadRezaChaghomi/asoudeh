# نتایج سنجش کیفیت production

تاریخ بررسی: ۷ دسامبر ۲۰۲۶.

## وضعیت: سنجش انجام نشد

ساخت production با API fixture روی HTTP ادامه پیدا نکرد: گارد موجود در `frontend/next.config.ts` به‌درستی نشانی API غیر HTTPS را رد کرد و خطای `NEXT_PUBLIC_API_URL must use HTTPS in production.` داد. اسکریپت fixture (`scripts/screenshots/capture-screenshots.cjs --mock-api`) سرور محلی را با `node:http` و نشانی HTTP ارائه می‌کند. برای رعایت گارد، آن را دور نزدم؛ بنابراین رابط production اجرا نشد و Lighthouse اجرا نشد.

در نتیجه، برای هیچ مسیر یا viewport امتیاز، LCP، CLS یا TBT اندازه‌گیری نشده است. INP نیز اندازه‌گیری نشد. هدف‌های LCP کمتر از ۲۵۰۰ ms و CLS کمتر از ۰٫۱ قابل مقایسه نیستند؛ هیچ مقداری تخمین زده نشده است.

## شرایط و ابزارهای بررسی‌شده

- محیط: Windows؛ پردازندهٔ Intel Core i7-12700H، حافظهٔ RAM برابر ۱۵٫۶ GB.
- Node.js: `v22.14.0`؛ npm: `10.9.2`.
- نسخهٔ گزارش‌شدهٔ Lighthouse: `12.8.2`؛ Lighthouse برای سنجش اجرا نشد.
- build production موفق نشد؛ رابط production بالا نیامد.
- API fixture محلی اجرا نشد، چون build با نشانی HTTP پیش از شروع سنجش توسط گارد رد شد.

## مسیرها و viewportها

| مسیر | حالت موبایل | حالت دسکتاپ |
|---|---|---|
| `/login` | اجرا نشد؛ build متوقف شد | اجرا نشد؛ build متوقف شد |
| `/dashboard` | اجرا نشد؛ build متوقف شد | اجرا نشد؛ build متوقف شد |
| `/transactions` | اجرا نشد؛ build متوقف شد | اجرا نشد؛ build متوقف شد |
| `/budgets` | اجرا نشد؛ build متوقف شد | اجرا نشد؛ build متوقف شد |
| `/reports` | اجرا نشد؛ build متوقف شد | اجرا نشد؛ build متوقف شد |

هیچ‌کدام از ترکیب‌های مسیر و viewport سه بار اجرا نشدند؛ میانه‌ای برای گزارش وجود ندارد.

## دستورهای اجراشده

بررسی ابزار و سخت‌افزار:

```powershell
node --version
npm --version
npx --no-install lighthouse --version
Get-CimInstance Win32_Processor | Select-Object -First 1 -ExpandProperty Name
Get-CimInstance Win32_ComputerSystem | Select-Object @{Name='RAM_GB';Expression={[math]::Round($_.TotalPhysicalMemory/1GB,1)}}
```

تلاش نخست از ریشهٔ مخزن اجرا شد و به‌علت نبودن اسکریپت `build` در آن پوشه به Next نرسید:

```powershell
$env:NEXT_PUBLIC_API_URL='http://127.0.0.1:5000/api/v1'; npm run build; $result=$LASTEXITCODE; Remove-Item Env:\NEXT_PUBLIC_API_URL; exit $result
```

فرمان مؤثر برای بررسی گارد، از پوشهٔ `frontend` اجرا شد و با خطای HTTPS بالا متوقف شد:

```powershell
Set-Location 'C:\Users\AsuS\Desktop\asoudeh\frontend'; $env:NEXT_PUBLIC_API_URL='http://127.0.0.1:5000/api/v1'; npm run build; $result=$LASTEXITCODE; Remove-Item Env:\NEXT_PUBLIC_API_URL; exit $result
```

فرمان‌های شروع API fixture، `next start` و Lighthouse اجرا نشدند؛ build لازم برای ادامه با گارد پروژه سازگار نبود.
