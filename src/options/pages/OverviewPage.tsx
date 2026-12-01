import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { t, formatNumber, useLocale } from "src/common/ui-i18n";
import { PERSIAN_TYPES, getStats, levelProgress, loadStats, onStatsChange, todayStats } from "src/common/stats";
import { ICustomField } from "src/types";
import { openTestPage, useOptions, useShortcut } from "src/options/data";
import Button from "src/options/components/ui/Button";
import Icon from "src/options/components/ui/Icon";
import TourModal from "src/options/components/onboarding/TourModal";
import { Card, EmptyState, PageHeader, ProgressRing, StatCard, Skeleton } from "src/options/components/ui/Layout";

function completedSteps(hasFill: boolean, hasProfile: boolean, hasPersianField: boolean) {
  return [hasFill, hasProfile, hasPersianField];
}

export default function OverviewPage() {
  useLocale();
  const { options } = useOptions();
  const shortcut = useShortcut("fill_all_inputs");
  const [statsVersion, setStatsVersion] = useState(0);
  const [tourOpen, setTourOpen] = useState(false);

  useEffect(() => {
    loadStats().then(() => setStatsVersion((value) => value + 1));
    return onStatsChange(() => setStatsVersion((value) => value + 1));
  }, []);

  const stats = getStats();
  const today = todayStats(stats);
  const level = levelProgress(stats.xp);
  const hasProfile = Boolean(options && options.profiles.length > 0);
  const hasPersianField = Boolean(
    options &&
      [
        ...options.fields,
        ...options.profiles.reduce((all, profile) => all.concat(profile.fields), [] as ICustomField[]),
      ].some((field) => PERSIAN_TYPES.indexOf(field.type) !== -1)
  );
  const steps = completedSteps(stats.totals.fills > 0, hasProfile, hasPersianField || stats.counts.customFields > 0);
  const showWelcome = stats.totals.fills === 0 && stats.counts.profiles === 0;

  return (
    <div className="ff-page" data-stats-version={statsVersion}>
      <PageHeader
        title={t("overview.title")}
        subtitle={t("overview.subtitle")}
        actions={
          <Button variant="primary" icon="play" onClick={openTestPage}>
            {t("overview.primaryAction")}
          </Button>
        }
      />

      {showWelcome && (
        <div className="ff-welcome">
          <div className="ff-welcome__icon">
            <Icon name="sparkles" size={22} />
          </div>
          <div className="ff-welcome__text">
            <h2>{t("overview.welcomeTitle")}</h2>
            <p>{t("overview.welcomeBody")}</p>
          </div>
          <Button variant="secondary" iconRight="arrowRight" onClick={() => setTourOpen(true)}>
            {t("overview.welcomeCta")}
          </Button>
        </div>
      )}

      <TourModal open={tourOpen} onClose={() => setTourOpen(false)} />

      <div className="ff-grid ff-grid--4">
        {options ? (
          <StatCard label={t("overview.statFields")} value={formatNumber(options.fields.length)} icon="layers" />
        ) : (
          <StatCard label={t("overview.statFields")} value={<Skeleton width={40} height={26} />} icon="layers" />
        )}
        <StatCard
          label={t("overview.statProfiles")}
          value={options ? formatNumber(options.profiles.length) : <Skeleton width={40} height={26} />}
          icon="users"
        />
        <StatCard
          label={t("overview.statToday")}
          value={formatNumber(today.fills)}
          hint={t("overview.fieldsCountLabel", { count: formatNumber(today.fields) })}
          icon="chart"
          accent={today.fills > 0}
        />
        <StatCard
          label={t("overview.statShortcut")}
          value={shortcut ? <span className="u-mono force-ltr">{shortcut}</span> : t("overview.shortcutUnset")}
          icon="keyboard"
        />
      </div>

      <div className="ff-overview-grid">
        <div className="ff-stack">
          <Card title={t("overview.quickStart")} description={t("overview.quickStartBody")}>
            <ol className="ff-steps">
              <li className={steps[0] ? "ff-step is-done" : "ff-step"}>
                <span className="ff-step__marker">{steps[0] ? <Icon name="check" size={14} /> : "1"}</span>
                <div className="ff-step__text">
                  <span className="ff-step__title">{t("overview.step1")}</span>
                  <span className="ff-step__body">{t("overview.step1Body")}</span>
                </div>
                <button type="button" className="ff-step__action" onClick={openTestPage}>
                  <Icon name="arrowUpRight" size={16} />
                  <span className="u-sr-only">{t("overview.step1")}</span>
                </button>
              </li>
              <li className={steps[1] ? "ff-step is-done" : "ff-step"}>
                <span className="ff-step__marker">{steps[1] ? <Icon name="check" size={14} /> : "2"}</span>
                <div className="ff-step__text">
                  <span className="ff-step__title">{t("overview.step2")}</span>
                  <span className="ff-step__body">{t("overview.step2Body")}</span>
                </div>
                <Link className="ff-step__action" to="/profiles">
                  <Icon name="arrowUpRight" size={16} />
                  <span className="u-sr-only">{t("overview.step2")}</span>
                </Link>
              </li>
              <li className={steps[2] ? "ff-step is-done" : "ff-step"}>
                <span className="ff-step__marker">{steps[2] ? <Icon name="check" size={14} /> : "3"}</span>
                <div className="ff-step__text">
                  <span className="ff-step__title">{t("overview.step3")}</span>
                  <span className="ff-step__body">{t("overview.step3Body")}</span>
                </div>
                <Link className="ff-step__action" to="/profiles">
                  <Icon name="arrowUpRight" size={16} />
                  <span className="u-sr-only">{t("overview.step3")}</span>
                </Link>
              </li>
            </ol>
          </Card>

          <Card title={t("overview.recentTitle")}>
            {stats.recent.length === 0 ? (
              <EmptyState compact icon="history" title={t("overview.recentEmpty")} />
            ) : (
              <ul className="ff-activity">
                {stats.recent.map((entry, index) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <li className="ff-activity__item" key={`${entry.at}-${index}`}>
                    <span className={`ff-activity__icon ff-activity__icon--${entry.kind}`}>
                      <Icon
                        name={
                          entry.kind === "fill"
                            ? "check"
                            : entry.kind === "profile"
                            ? "users"
                            : entry.kind === "field"
                            ? "layers"
                            : "trophy"
                        }
                        size={15}
                      />
                    </span>
                    <span className="ff-activity__text">
                      {entry.kind === "fill" && t("overview.recentFill", { fields: formatNumber(entry.fields || 0) })}
                      {entry.kind === "profile" && t("overview.recentProfile", { name: entry.name || "" })}
                      {entry.kind === "field" && t("overview.recentField", { name: entry.name || "" })}
                      {entry.kind === "level" && t("overview.recentLevel", { level: formatNumber(entry.level || 1) })}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="ff-stack">
          <Card title={t("overview.progressTitle")} description={t("overview.progressBody")}>
            <div className="ff-level-card">
              <ProgressRing value={level.progress} label={t("progress.title")} size={96}>
                <span className="ff-level-card__number">{formatNumber(level.level)}</span>
                <span className="ff-level-card__label">{t(`levels.${level.level}` as "levels.1")}</span>
              </ProgressRing>
              <div className="ff-level-card__text">
                <p className="ff-level-card__title">{t("progress.level", { level: formatNumber(level.level) })}</p>
                <p className="ff-level-card__hint">
                  {level.isMax
                    ? t("progress.maxLevel")
                    : t("progress.xpToNext", {
                        xp: formatNumber(level.xpToNext),
                        next: formatNumber(level.nextLevel || 0),
                      })}
                </p>
                <p className="ff-level-card__xp">{t("progress.xp", { xp: formatNumber(stats.xp) })}</p>
              </div>
            </div>
            <Link className="ff-btn ff-btn--secondary ff-btn--sm ff-btn--block" to="/progress">
              <span>{t("overview.progressCta")}</span>
              <Icon name="arrowRight" size={16} />
            </Link>
          </Card>

          <Card>
            <div className="ff-tip">
              <span className="ff-tip__icon">
                <Icon name="keyboard" size={18} />
              </span>
              <div>
                <p className="ff-tip__title">{t("shortcuts.fillAll")}</p>
                <p className="ff-tip__body">
                  {shortcut ? <kbd className="ff-kbd">{shortcut}</kbd> : t("overview.shortcutUnset")}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
