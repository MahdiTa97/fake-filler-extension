(function () {
  const fa = {
    navFeatures: "ویژگی‌ها",
    navDemo: "نمونه",
    navInstall: "نصب",
    navFaq: "پرسش‌ها",
    heroEyebrow: "افزونهٔ کروم · نسخهٔ ۵",
    heroTitle: "فرم را پر کن.<br />فارسی، واقع‌نما، آفلاین.",
    heroLede:
      "نام، کد ملی، تاریخ شمسی، آدرس، شهر، استان و کد پستی، همه روی دستگاه تو ساخته می‌شوند. برای هر سایت پروفایل خودش را بساز و با یک میان‌بر پر کن.",
    download: "دانلود از گیت‌هاب",
    installGuide: "راهنمای نصب",
    metaFree: "رایگان، با مجوز MIT",
    metaNoAccount: "بدون حساب",
    metaOffline: "کاملاً آفلاین",
    mockTagline: "فرم‌ها را با دادهٔ فارسی پر کن",
    mockProfile: "پروفایل",
    mockMatch: "این سایت",
    mockFill: "پر کردن همهٔ فیلدها",
    mockForm: "پر کردن همین فرم",
    mockFields: "فیلد امروز",
    mockFills: "پر کردن امروز",
    mockStreak: "روز پیاپی",
    trustLocal: "همه‌چیز محلی",
    trustNoCloud: "بدون همگام‌سازی ابری",
    trustData: "دادهٔ فارسی واقع‌نما",
    trustLicence: "با مجوز MIT",
    demoEyebrow: "نمونهٔ زنده",
    demoTitle: "همان چیزی که در فرم می‌نشیند",
    demoBody: "هر مقدار روی دستگاه تو ساخته می‌شود. برای دیدن نمونهٔ دیگر دکمه را بزن.",
    featuresEyebrow: "ویژگی‌ها",
    featuresTitle: "برای تست فرم، نه برای فرم‌های واقعی",
    f1Title: "پروفایل برای هر سایت",
    f1Body: "هر پروفایل یک الگوی آدرس و فهرست فیلدهای خودش را دارد. پروفایل مطابق، خودکار انتخاب می‌شود.",
    f2Title: "میان‌بر و پاپ‌آپ",
    f2Body: "با Ctrl+Shift+F کل صفحه را پر کن، یا از پاپ‌آپ پروفایل را انتخاب کن.",
    f3Title: "شش نوع دادهٔ فارسی",
    f3Body: "کد ملی معتبر، تاریخ شمسی، آدرس، شهر، استان و کد پستی، با اعتبارسنجی.",
    f4Title: "فیلد سفارشی نامحدود",
    f4Body: "برچسب، نام، شناسه، کلاس و ARIA را وصل کن و پیش‌نمایش زندهٔ مقدار را ببین.",
    f5Title: "روشن و تیره",
    f5Body: "هماهنگ با سیستم یا انتخاب دستی، با کنتراست کامل و پشتیبانی از کاهش حرکت.",
    f6Title: "دوزبانه و راست‌به‌چپ",
    f6Body: "رابط فارسی و انگلیسی، با چیدمان راست‌به‌چپ و اعداد فارسی.",
    installEyebrow: "نصب",
    installTitle: "سه گام، بدون حساب",
    s1Title: "فایل ZIP را دانلود کن",
    s1Body: "از صفحهٔ نسخه‌های گیت‌هاب، آخرین نسخه را بگیر و در پوشه‌ای ثابت از حالت فشرده خارج کن.",
    s2Title: "حالت توسعه‌دهنده را روشن کن",
    s2Body: "در chrome://extensions حالت Developer mode را روشن کن و Load unpacked را بزن.",
    s3Title: "فرم را پر کن",
    s3Body: "روی هر فرمی Ctrl+Shift+F بزن یا آیکون افزونه را باز کن.",
    scAll: "پر کردن همه",
    scCustom: "بقیهٔ میان‌برها را در تنظیمات کروم تنظیم کن",
    privacyEyebrow: "حریم خصوصی",
    privacyTitle: "داده‌ات از دستگاه بیرون نمی‌رود",
    privacyBody:
      "نه حسابی هست، نه ردیابی و نه درخواستی به اینترنت. تنظیمات و آمار فقط در حافظهٔ محلی افزونه می‌مانند. هر وقت خواستی می‌توانی نسخهٔ پشتیبان بگیری یا همه را پاک کنی.",
    privacyLink: "خواندن سیاست حریم خصوصی",
    p1: "بدون Firebase یا حساب کاربری",
    p2: "بدون همگام‌سازی ابری",
    p3: "بدون ردیابی یا آمارگیری",
    p4: "بدون اتصال به سرور",
    p5: "پشتیبان‌گیری دستی و محلی",
    faqEyebrow: "پرسش‌های متداول",
    faqTitle: "چیزهایی که ممکن است بپرسی",
    q1: "روی هر سایتی کار می‌کند؟",
    a1: "روی بیشتر صفحه‌های وب کار می‌کند. فیلدهای داخل iframeهای دامنهٔ دیگر یا بخش‌های بستهٔ صفحه (shadow root) ممکن است در دسترس نباشند.",
    q2: "چرا یک فیلد خالی ماند؟",
    a2: "ممکن است مخفی، غیرفعال، فقط خواندنی باشد یا در فهرست نادیده گرفتن قرار داشته باشد. تنظیمات تطبیق را بررسی کن.",
    q3: "داده‌ام جایی فرستاده می‌شود؟",
    a3: "نه. افزونه هیچ درخواست شبکه‌ای ندارد و همه‌چیز محلی است.",
    q4: "می‌توانم رابط را انگلیسی کنم؟",
    a4: "بله. در تنظیمات زبان را به انگلیسی تغییر بده؛ داده‌ها فارسی می‌مانند.",
    q5: "چطور تنظیماتم را به دستگاه دیگری ببرم؟",
    a5: "از تنظیمات نسخهٔ پشتیبان بگیر و روی دستگاه دیگر بازیابی کن. آمار و تنظیمات ظاهری در پشتیبان نیستند.",
    ctaTitle: "آماده‌ای فرم‌ها را پر کنی؟",
    ctaBody: "نسخهٔ ۵ را نصب کن؛ در یک دقیقه راه می‌افتد.",
    footerLicence: "با مجوز MIT",
    footerPrivacy: "حریم خصوصی",
    demoRegenerate: "نمونهٔ دیگر",
  };

  const en = {
    navFeatures: "Features",
    navDemo: "Demo",
    navInstall: "Install",
    navFaq: "FAQ",
    heroEyebrow: "Chrome extension · Version 5",
    heroTitle: "Fill the form.<br />Persian, realistic, offline.",
    heroLede:
      "Names, national IDs, Jalali dates, addresses, cities, provinces and postal codes — all generated on your device. Give each site its own profile and fill with one shortcut.",
    download: "Download from GitHub",
    installGuide: "Install guide",
    metaFree: "Free and MIT",
    metaNoAccount: "No account",
    metaOffline: "No network requests",
    mockTagline: "Fill forms with realistic Persian data",
    mockProfile: "Profile",
    mockMatch: "This site",
    mockFill: "Fill all inputs",
    mockForm: "Fill this form",
    mockFields: "Fields today",
    mockFills: "Fills today",
    mockStreak: "Day streak",
    trustLocal: "100% local",
    trustNoCloud: "No cloud sync",
    trustData: "Realistic Persian data",
    trustLicence: "MIT licensed",
    demoEyebrow: "Live data",
    demoTitle: "Exactly what lands in the form",
    demoBody: "Every value is generated on your device. Press the button for another sample.",
    featuresEyebrow: "Features",
    featuresTitle: "Made for testing forms, not for real submissions",
    f1Title: "A profile per site",
    f1Body: "Each profile has a URL pattern and its own field list. The matching profile is selected automatically.",
    f2Title: "Shortcut and popup",
    f2Body: "Press Ctrl+Shift+F to fill the page, or pick a profile from the popup.",
    f3Title: "Six Persian data types",
    f3Body: "Valid national ID, Jalali date, address, city, province and postal code.",
    f4Title: "Unlimited custom fields",
    f4Body: "Map labels, names, IDs, classes and ARIA attributes, with a live value preview.",
    f5Title: "Light and dark",
    f5Body: "Follow the system or choose manually, with full contrast and reduced-motion support.",
    f6Title: "Bilingual and RTL",
    f6Body: "Persian and English interface with complete RTL layout and native numerals.",
    installEyebrow: "Install",
    installTitle: "Three steps, no account",
    s1Title: "Download the ZIP",
    s1Body: "Get the latest release from GitHub and extract it to a permanent folder.",
    s2Title: "Enable Developer mode",
    s2Body: "Open chrome://extensions, enable Developer mode and click Load unpacked.",
    s3Title: "Fill a form",
    s3Body: "Press Ctrl+Shift+F on any form, or open the extension popup.",
    scAll: "Fill everything",
    scCustom: "Set the rest in Chrome's shortcut settings",
    privacyEyebrow: "Privacy",
    privacyTitle: "Your data never leaves the device",
    privacyBody:
      "There is no account, no telemetry and no network request. Settings and statistics live in local extension storage. Export a backup or clear everything whenever you want.",
    privacyLink: "Read the privacy policy",
    p1: "No Firebase or account",
    p2: "No cloud sync",
    p3: "No telemetry or tracking",
    p4: "No new endpoints",
    p5: "Manual, local backups",
    faqEyebrow: "FAQ",
    faqTitle: "Things you might ask",
    q1: "Does it work on any website?",
    a1: "It runs on normal web pages. Fields inside cross-origin iframes or closed shadow roots may not be reachable.",
    q2: "Why did a field stay empty?",
    a2: "It may be hidden, disabled, read-only, or matched by an ignore rule. Check your matching settings.",
    q3: "Is my data sent anywhere?",
    a3: "No. The extension makes no network requests; everything is local.",
    q4: "Can I switch the interface to English?",
    a4: "Yes. Change the language in settings. Generated data stays Persian.",
    q5: "How do I move settings to another device?",
    a5: "Export a backup from settings and import it on the other device. Statistics and appearance are not included.",
    ctaTitle: "Ready to fill some forms?",
    ctaBody: "Install version 5 and you are set up in about a minute.",
    footerLicence: "MIT licensed",
    footerPrivacy: "Privacy",
    demoRegenerate: "Another sample",
  };

  const firstNames = ["سارا", "امیرحسین", "نگار", "محمد", "الهام", "آرش", "مریم", "رضا", "شیدا", "کیان"];
  const lastNames = ["احمدی", "رضایی", "موسوی", "کریمی", "حسینی", "نوری", "صرافی", "بهرامی", "کاظمی", "شریفی"];
  const cities = ["تهران", "اصفهان", "شیراز", "تبریز", "مشهد", "رشت", "یزد", "کرمان", "اهواز", "قم"];
  const provinces = ["تهران", "اصفهان", "فارس", "آذربایجان شرقی", "خراسان رضوی", "گیلان", "یزد", "کرمان", "خوزستان", "قم"];
  const streets = ["خیابان کارون", "بلوار فردوس", "خیابان ولیعصر", "کوچه بهار", "بلوار کشاورز", "خیابان شریعتی"];
  const domains = ["mailinator.com", "example.com", "test.local", "inbox.test"];

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function digits(count) {
    let value = "";
    for (let i = 0; i < count; i += 1) {
      value += Math.floor(Math.random() * 10);
    }
    return value;
  }

  function nationalId() {
    const base = digits(9);
    let sum = 0;
    for (let i = 0; i < 9; i += 1) {
      sum += parseInt(base[i], 10) * (10 - i);
    }
    const remainder = sum % 11;
    const check = remainder < 2 ? remainder : 11 - remainder;
    return base + check;
  }

  function jalali() {
    const year = 1400 + Math.floor(Math.random() * 6);
    const month = 1 + Math.floor(Math.random() * 12);
    const day = 1 + Math.floor(Math.random() * 28);
    return `${year}/${String(month).padStart(2, "0")}/${String(day).padStart(2, "0")}`;
  }

  const demoTypes = [
    { key: "firstName", labelFa: "نام", labelEn: "First name", sample: () => pick(firstNames) },
    { key: "lastName", labelFa: "نام خانوادگی", labelEn: "Last name", sample: () => pick(lastNames) },
    { key: "nationalId", labelFa: "کد ملی", labelEn: "National ID", sample: nationalId },
    { key: "jalali", labelFa: "تاریخ شمسی", labelEn: "Jalali date", sample: jalali },
    { key: "postal", labelFa: "کد پستی", labelEn: "Postal code", sample: () => digits(10) },
    { key: "city", labelFa: "شهر", labelEn: "City", sample: () => pick(cities) },
    { key: "province", labelFa: "استان", labelEn: "Province", sample: () => pick(provinces) },
    {
      key: "address",
      labelFa: "آدرس",
      labelEn: "Address",
      sample: () => `${pick(streets)}، پلاک ${1 + Math.floor(Math.random() * 120)}، ${pick(cities)}`,
    },
    {
      key: "email",
      labelFa: "ایمیل",
      labelEn: "Email",
      sample: () => `${pick(["sara", "amir", "negar", "reza", "elham", "arash"])}.${1 + Math.floor(Math.random() * 99)}@${pick(domains)}`,
    },
    { key: "phone", labelFa: "تلفن", labelEn: "Phone", sample: () => `091${digits(8)}` },
  ];

  const grid = document.getElementById("demoGrid");
  let currentLang = "fa";

  function renderDemo() {
    grid.innerHTML = "";
    demoTypes.forEach((type) => {
      const card = document.createElement("article");
      card.className = "demo-card";
      const label = document.createElement("span");
      label.className = "demo-card__label";
      label.textContent = currentLang === "fa" ? type.labelFa : type.labelEn;
      const value = document.createElement("span");
      value.className = "demo-card__value";
      value.dir = "auto";
      value.textContent = type.sample();
      const button = document.createElement("button");
      button.type = "button";
      button.className = "demo-card__refresh";
      button.setAttribute("aria-label", (currentLang === "fa" ? "نمونهٔ دیگر" : "Another sample") + ": " + label.textContent);
      button.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 3v5h-5"/></svg>';
      button.addEventListener("click", () => {
        value.textContent = type.sample();
      });
      card.appendChild(label);
      card.appendChild(value);
      card.appendChild(button);
      grid.appendChild(card);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dictionary = lang === "fa" ? fa : en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.getElementById("langToggle").textContent = lang === "fa" ? "EN" : "فا";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (dictionary[key]) {
        element.innerHTML = dictionary[key];
      }
    });

    renderDemo();
    localStorage.setItem("ff-lang", lang);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("ff-theme", theme);
  }

  const params = new URLSearchParams(location.search);
  const storedTheme = localStorage.getItem("ff-theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  applyLanguage(params.get("lang") || localStorage.getItem("ff-lang") || "fa");
  applyTheme(params.get("theme") || storedTheme || (prefersLight ? "light" : "dark"));

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLanguage(currentLang === "fa" ? "en" : "fa");
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
  });
})();
