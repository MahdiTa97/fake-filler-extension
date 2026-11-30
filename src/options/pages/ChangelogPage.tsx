import React from "react";

import { formatDate, t, useLocale } from "src/common/ui-i18n";
import { Badge, Card, PageHeader } from "src/options/components/ui/Layout";
import Icon from "src/options/components/ui/Icon";

interface Release {
  version: string;
  date?: string;
  current?: boolean;
  added?: string[];
  changed?: string[];
  fixed?: string[];
  removed?: string[];
}

const releases: Release[] = [
  {
    version: "5.0.0",
    current: true,
    added: [
      "پاپ‌آپ با انتخاب پروفایل، پر کردن همه و پر کردن همین فرم",
      "تم روشن و تیره با حالت هماهنگ با سیستم",
      "رابط دوزبانهٔ فارسی و انگلیسی با چیدمان راست‌به‌چپ کامل",
      "صفحهٔ پیشرفت با سطح، امتیاز، زنجیرهٔ روزانه و ۱۸ نشان",
      "مودال فیلد با پیش‌نمایش زندهٔ داده",
      "صفحهٔ راهنما با نمونه‌های واقعی و پرسش‌های متداول",
    ],
    changed: [
      "بازطراحی کامل ناوبری و همهٔ صفحات تنظیمات",
      "کیت رابط اختصاصی به‌جای استایل‌های Bootstrap",
      "ورودی‌های CSV به چیپ‌اینپوت تبدیل شدند",
      "فونت Vazirmatn همراه افزونه عرضه می‌شود",
    ],
    fixed: [
      "کنتراست متن در هر دو تم",
      "حلقهٔ فوکوس و ناوبری کامل با کیبورد",
      "جهت‌دهی متن‌های فارسی در محیط راست‌به‌چپ",
    ],
    removed: ["Bootstrap، react-bootstrap و jQuery از بستهٔ افزونه"],
  },
  {
    version: "4.3.0",
    date: "2026-11-30",
    added: ["آیکون و لوگوی تیره/سبز هماهنگ با برند", "تم تیرهٔ اولیه برای تنظیمات"],
    changed: [
      "افزونه کاملاً مستقل شد: بدون حساب، همگام‌سازی ابری یا بررسی Pro",
      "همهٔ قابلیت‌های محلی قبلاً Pro باز شدند: پروفایل و فیلد نامحدود",
    ],
    removed: ["Firebase، ورود کاربر و تلمتری"],
  },
];

function Category({
  label,
  items,
  tone,
  icon,
}: {
  label: string;
  items?: string[];
  tone: "accent" | "info" | "warning" | "danger";
  icon: "plus" | "refresh" | "check" | "trash";
}) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="ff-release__group">
      <span className={`ff-release__category ff-release__category--${tone}`}>
        <Icon name={icon} size={13} />
        {label}
      </span>
      <ul className="ff-release__items">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ChangelogPage() {
  useLocale();

  return (
    <>
      <PageHeader title={t("changelog.title")} subtitle={t("changelog.subtitle")} />

      <div className="ff-timeline">
        {releases.map((release) => (
          <article className="ff-release" key={release.version}>
            <div className="ff-release__meta">
              <span className="ff-release__version">v{release.version}</span>
              {release.current && <Badge tone="accent">{t("changelog.current")}</Badge>}
              {release.date && (
                <time dateTime={release.date}>
                  {formatDate(release.date, { year: "numeric", month: "long", day: "numeric" })}
                </time>
              )}
            </div>
            <Card>
              <Category label={t("changelog.added")} items={release.added} tone="accent" icon="plus" />
              <Category label={t("changelog.changed")} items={release.changed} tone="info" icon="refresh" />
              <Category label={t("changelog.fixed")} items={release.fixed} tone="warning" icon="check" />
              <Category label={t("changelog.removed")} items={release.removed} tone="danger" icon="trash" />
            </Card>
          </article>
        ))}
      </div>

      <a
        className="ff-btn ff-btn--secondary"
        href="https://github.com/MahdiTa97/fake-filler-extension/releases"
        target="_blank"
        rel="noreferrer"
      >
        <Icon name="external" size={16} />
        <span>{t("changelog.releaseLink")}</span>
      </a>
    </>
  );
}
