import React from "react";

import { formatDate, MessageKey, t, useLocale } from "src/common/ui-i18n";
import { Badge, Card, PageHeader } from "src/options/components/ui/Layout";
import Icon from "src/options/components/ui/Icon";

interface Release {
  version: string;
  date?: string;
  current?: boolean;
  added?: MessageKey[];
  changed?: MessageKey[];
  fixed?: MessageKey[];
  removed?: MessageKey[];
}

const releases: Release[] = [
  {
    version: "5.0.1",
    current: true,
    fixed: ["changelog.v501.fixed1", "changelog.v501.fixed2"],
  },
  {
    version: "5.0.0",
    added: [
      "changelog.v5.added1",
      "changelog.v5.added2",
      "changelog.v5.added3",
      "changelog.v5.added4",
      "changelog.v5.added5",
      "changelog.v5.added6",
    ],
    changed: [
      "changelog.v5.changed1",
      "changelog.v5.changed2",
      "changelog.v5.changed3",
      "changelog.v5.changed4",
    ],
    fixed: ["changelog.v5.fixed1", "changelog.v5.fixed2", "changelog.v5.fixed3"],
    removed: ["changelog.v5.removed1"],
  },
  {
    version: "4.3.0",
    date: "2026-11-30",
    added: ["changelog.v43.added1", "changelog.v43.added2"],
    changed: ["changelog.v43.changed1", "changelog.v43.changed2"],
    removed: ["changelog.v43.removed1"],
  },
];

function Category({
  label,
  items,
  tone,
  icon,
}: {
  label: string;
  items?: MessageKey[];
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
          <li key={item}>{t(item)}</li>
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
