# استقرار فروشگاه‌های پویا روی Cloudflare Workers

## علت خطای قبلی

در لاگ قبلی، ساخت ایستای Next.js در `out` موفق شده بود؛ سپس Wrangler به‌دلیل نبود فایل پیکربندی، Next.js را خودکار تشخیص داد و مسیر OpenNext را اجرا کرد. این پروژه خروجی سروری Next.js ندارد. پیکربندی [wrangler.jsonc](../wrangler.jsonc) حالا سرویس موجود `pouya-market` را به‌عنوان Worker دارایی‌محور معرفی می‌کند و `out` را مستقیماً منتشر می‌کند. مستند Cloudflare می‌گوید autoconfig هنگام نبود فایل Wrangler اجرا می‌شود؛ برای دارایی‌های ایستا Worker از `assets.directory` استفاده می‌کند. [Workers autoconfiguration](https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/) · [Static Assets](https://developers.cloudflare.com/workers/static-assets/)

## تنظیم Workers Builds

در سرویس **pouya-market**، بخش **Settings → Build** را این‌طور تنظیم کنید:

| تنظیم | مقدار |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npm run deploy:worker` |
| Root directory | ریشهٔ مخزن |
| Production branch | شاخهٔ تولیدی متصل به مخزن |

فرمان deploy در package.json، `--no-autoconfig` را برای جلوگیری از تشخیص دوبارهٔ OpenNext و `--keep-vars` را برای نگه‌داشتن متغیرهایی که در داشبورد Worker تنظیم شده‌اند، به Wrangler می‌دهد. [راهنمای Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [فرمان Wrangler deploy](https://developers.cloudflare.com/workers/wrangler/commands/workers/)

## استقرار محلی

از ریشهٔ مخزن اجرا کنید:

```powershell
npm ci
npm run build
npm run deploy:worker
```

نسخهٔ Node.js پروژه در `.nvmrc` ثبت شده است. پیکربندی Wrangler نام Worker و شناسهٔ حساب مقصد را مشخص می‌کند. `out` باید از build فعلی باشد؛ آن را دستی ویرایش یا از build قدیمی منتشر نکنید.

## دارایی‌ها، ۴۰۴ و نمایه‌سازی

- Wrangler فقط خروجی استاتیک `out` را به Worker `pouya-market` می‌فرستد؛ آداپتور Next.js/OpenNext در این گردش دخیل نیست.
- درخواست‌های ناموجود از `404.html` خروجی استفاده می‌کنند و با وضعیت ۴۰۴ برمی‌گردند.
- فایل `public/_headers` نشانی‌های `workers.dev` را `noindex` می‌کند. دامنهٔ اصلی با این قاعده تطبیق ندارد. Workers Static Assets از فایل `_headers` پشتیبانی می‌کند. [راهنمای headerهای Static Assets](https://developers.cloudflare.com/workers/static-assets/headers/)
- این پروژه مسیر API یا اجرای کد پویا در Worker ندارد؛ دارایی‌های منطبق مستقیم سرو می‌شوند.

## کنترل پس از استقرار و بازگشت

پس از انتشار، در صفحهٔ Worker مقدار نسخهٔ فعال را بررسی کنید و نشانی Worker و دامنهٔ متصل را با پاسخ ۲۰۰، بارگیری HTML، CSS، فونت‌ها، تصویرها و صفحهٔ ۴۰۴ ارزیابی کنید. مسیرهای custom domain و DNS را به‌عنوان بخشی از این استقرار تغییر ندهید. اگر نسخهٔ تازه ایراد داشت، از **Deployments** نسخهٔ تولیدی سالم قبلی را بازگردانید.

