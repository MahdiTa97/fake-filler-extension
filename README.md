# Fake Filler FA

> پرکنندهٔ فرم با دادهٔ فارسی واقع‌نما — آفلاین، بدون حساب و با پروفایل جدا برای هر سایت.

افزونهٔ کروم برای تست فرم‌ها: نام، نام خانوادگی، کد ملی، تاریخ شمسی، آدرس، شهر، استان، کد پستی، ایمیل و شمارهٔ تلفن را با یک میان‌بر در فیلدهای فرم می‌نویسد. هیچ داده‌ای از دستگاهت بیرون نمی‌رود.

[دانلود آخرین نسخه](https://github.com/MahdiTa97/fake-filler-extension/releases/latest) · [صفحهٔ معرفی](https://mahdita97.github.io/fake-filler-extension/) · [حریم خصوصی](PRIVACY.md)

![نمای کلی تنظیمات](docs/assets/screenshot-overview.png)

## ویژگی‌ها

- **شش نوع دادهٔ فارسی:** کد ملی معتبر، تاریخ شمسی، کد پستی، شهر، استان و آدرس.
- **پروفایل برای هر سایت:** هر پروفایل الگوی URL و فهرست فیلدهای خودش را دارد؛ پروفایل مطابق خودکار انتخاب می‌شود.
- **پاپ‌آپ و میان‌بر:** انتخاب پروفایل و پر کردن همه از پاپ‌آپ، یا `Ctrl+Shift+F` برای پر کردن فوری.
- **فیلد سفارشی نامحدود:** تشخیص با برچسب، نام، شناسه، کلاس، متن نمونه و ویژگی‌های ARIA.
- **پیش‌نمایش زنده:** هنگام ساخت فیلد، مقدار تولید شده را همان‌جا ببین.
- **دو حالت نمایش و دو زبان:** روشن/تیره با هماهنگی خودکار با سیستم، و رابط فارسی/انگلیسی با چیدمان کامل راست‌به‌چپ.
- **پیشرفت آرام:** سطح، امتیاز، زنجیرهٔ روزهای فعال و ۱۸ نشان محلی. با «حالت ساده» کاملاً خاموش می‌شود.
- **کاملاً محلی:** بدون Firebase، حساب، همگام‌سازی ابری، ردیابی یا درخواستی به اینترنت.

## نصب (unpacked)

1. فایل `fake-filler-fa-5.0.0.zip` را از [صفحهٔ ریلیز](https://github.com/MahdiTa97/fake-filler-extension/releases/latest) دانلود کن و در پوشه‌ای ثابت از حالت فشرده خارج کن.
2. در کروم `chrome://extensions` را باز کن و **Developer mode** را روشن کن.
3. **Load unpacked** را بزن و پوشهٔ خارج‌شده از حالت فشرده را انتخاب کن.
4. روی هر فرمی `Ctrl+Shift+F` بزن (`Command+Shift+F` در مک).

اگر میان‌بر کار نکرد، در `chrome://extensions/shortcuts` آن را تنظیم کن.

> اگر پوشهٔ افزونه یا شناسهٔ آن عوض شود، کروم حافظهٔ محلی را از دست می‌دهد. پیش از به‌روزرسانی از تنظیمات نسخهٔ پشتیبان بگیر؛ فایل نسخهٔ ۵ در همان نسخه قابل بازیابی است.

## میان‌برها

| میان‌بر | کار |
|---|---|
| `Ctrl+Shift+F` | پر کردن همهٔ فیلدهای صفحه |
| `Ctrl+Shift+I` (اختیاری) | پر کردن فیلد فعال |
| تنظیم‌نشده | پر کردن همین فرم |

میان‌برها فقط وقتی کار می‌کنند که صفحه فعال باشد. همه را می‌توانی در `chrome://extensions/shortcuts` تغییر دهی.

## داده‌ها

| نوع | نمونه |
|---|---|
| نام | سارا |
| کد ملی | ۳۶۹۷۳۹۵۶۲۹ (با رقم کنترلی معتبر) |
| تاریخ شمسی | ۱۴۰۳/۰۱/۰۴ |
| کد پستی | ۱۲۶۱۲۱۷۱۴۷ |
| شهر / استان | تهران / تهران |
| آدرس | خیابان شریعتی، پلاک ۴۱، تهران |
| ایمیل | `sara.62@mailinator.com` |
| تلفن | ۰۹۱۲۳۴۵۶۷۸۹ |

همهٔ مقادیر روی دستگاه تو تولید می‌شوند.

## حریم خصوصی

- تنظیمات در `chrome.storage.local` ذخیره می‌شوند.
- آمار پیشرفت در کلید جداگانه و خارج از فایل پشتیبان تنظیمات نگه‌داری می‌شود.
- افزونه هیچ درخواست شبکه‌ای ندارد.
- مجوزها: `storage` برای تنظیمات محلی، `scripting`/`activeTab` برای پر کردن صفحه، `contextMenus` برای منوی راست‌کلیک.

جزئیات در [PRIVACY.md](PRIVACY.md).

## توسعه

```bash
npm install
npm run build     # بیلد تولیدی در dist/
npm run watch     # بیلد توسعه
```

اگر Node جدید داری و webpack 4 خطای OpenSSL داد:

```bash
NODE_OPTIONS=--openssl-legacy-provider npm run build
```

ساخت تصاویر فروشگاه و اسکرین‌شات‌ها:

```bash
./scripts/screenshots.sh
```

پیش‌نمایش صفحهٔ معرفی:

```bash
cd docs && python3 -m http.server 8000
```

### ساختار

```
src/
  common/          موتور پر کردن، تولید داده، i18n، آمار، ترجیح‌ها
  content_script/  اجرای موتور در صفحه
  service_worker/  میان‌برها، منوی راست‌کلیک، بج
  options/         رابط تنظیمات (React + کیت اختصاصی)
  popup/           پاپ‌آپ
  locales/         دیکشنری‌های فارسی و انگلیسی
  styles/          توکن‌ها و پایه
docs/              صفحهٔ فرود برای GitHub Pages
store/             متن و تصاویر Chrome Web Store
scripts/           آیکون‌ها، اسکرین‌شات‌ها، پیش‌نمایش
```

## مشارکت

پیش از تغییر، [CONTRIBUTING.md](CONTRIBUTING.md) را بخوان. برای گزارش باگ از [issue tracker](https://github.com/MahdiTa97/fake-filler-extension/issues) استفاده کن.

## لایسنس

MIT. این پروژه بر پایهٔ [Fake Filler](https://github.com/FakeFiller/fake-filler-extension) ساختهٔ Hussein Shabbir است و وابستگی رسمی به ناشر اصلی ندارد. فایل اصلی [LICENSE](LICENSE) حفظ شده است.

---

## English

Fake Filler FA is a Chrome extension that fills forms with realistic Persian data: names, national IDs, Jalali dates, addresses, cities, provinces, postal codes, emails and phone numbers. Profiles let you keep a different field set per site. Everything runs locally — no account, no cloud sync, no telemetry, no network requests.

Install the unpacked build from the [latest release](https://github.com/MahdiTa97/fake-filler-extension/releases/latest), press `Ctrl+Shift+F` on any form, and use the popup to pick a profile. The interface can be switched between Persian (RTL) and English; generated data stays Persian.

MIT licensed, based on Fake Filler by Hussein Shabbir.
