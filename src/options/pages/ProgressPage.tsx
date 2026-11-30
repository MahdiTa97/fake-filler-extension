import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ACHIEVEMENTS,
  ACHIEVEMENT_GROUPS,
  AchievementGroup,
  achievementState,
  busiestDay,
  getStats,
  levelProgress,
  loadStats,
  onStatsChange,
  previousWeekFields,
  setDailyGoal,
  todayStats,
  topType,
  unlockedCount,
  weekFields,
  weekSeries,
} from "src/common/stats";
import { formatDate, formatNumber, formatWeekday, t, useLocale } from "src/common/ui-i18n";
import Icon, { IconName } from "src/options/components/ui/Icon";
import Button from "src/options/components/ui/Button";
import { Toggle } from "src/options/components/ui/Form";
import {
  Accordion,
  Badge,
  Card,
  PageHeader,
  ProgressBar,
  ProgressRing,
  StatCard,
  EmptyState,
} from "src/options/components/ui/Layout";

const groupIcons: Record<AchievementGroup, IconName> = {
  start: "sparkles",
  volume: "layers",
  variety: "globe",
  profiles: "users",
  consistency: "flame",
};

export default function ProgressPage() {
  useLocale();
  const [, setVersion] = useState(0);
  const [filter, setFilter] = useState<AchievementGroup | "all">("all");
  const [goalInput, setGoalInput] = useState(3);

  useEffect(() => {
    loadStats().then(() => setVersion((value) => value + 1));
    return onStatsChange(() => setVersion((value) => value + 1));
  }, []);

  const stats = getStats();
  const level = levelProgress(stats.xp);
  const today = todayStats(stats);
  const series = weekSeries(stats);
  const maxFields = Math.max(1, ...series.map((entry) => entry.stat.fields));
  const week = weekFields(stats);
  const previous = previousWeekFields(stats);
  const busiest = busiestDay(stats);
  const type = topType(stats);
  const unlocked = unlockedCount(stats);
  const filtered = ACHIEVEMENTS.filter((achievement) => filter === "all" || achievement.group === filter);
  const trend = previous === 0 ? (week > 0 ? 100 : 0) : Math.round((Math.abs(week - previous) / previous) * 100);

  useEffect(() => {
    setGoalInput(stats.dailyGoal.target);
  }, [stats.dailyGoal.target]);

  if (stats.simpleMode) {
    return (
      <>
        <PageHeader title={t("progress.title")} subtitle={t("progress.subtitle")} />
        <div className="ff-note">
          <Icon name="info" size={18} />
          <div>
            <p className="ff-note__title">{t("progress.simpleModeNote")}</p>
            <p>
              <Link to="/settings">{t("progress.simpleModeCta")}</Link>
            </p>
          </div>
        </div>
        <div className="ff-grid ff-grid--4">
          <StatCard label={t("progress.statFills")} value={formatNumber(stats.totals.fills)} icon="check" />
          <StatCard label={t("progress.statFields")} value={formatNumber(stats.totals.fields)} icon="layers" />
          <StatCard label={t("overview.statToday")} value={formatNumber(today.fills)} icon="chart" />
          <StatCard label={t("progress.statBest")} value={formatNumber(stats.streak.best)} icon="flame" />
        </div>
        <p className="ff-privacy-line">
          <Icon name="lock" size={14} />
          {t("progress.privacyNote")}
        </p>
      </>
    );
  }

  return (
    <>
      <PageHeader title={t("progress.title")} subtitle={t("progress.subtitle")} />

      <Card>
        <div className="ff-progress-hero">
          <ProgressRing value={level.progress} size={124} stroke={10} label={t("progress.title")}>
            <span className="ff-progress-hero__level">{formatNumber(level.level)}</span>
            <span className="ff-progress-hero__name">{t(`levels.${level.level}` as "levels.1")}</span>
          </ProgressRing>
          <div className="ff-progress-hero__text">
            <p className="ff-progress-hero__title">
              {t("progress.levelName", {
                level: formatNumber(level.level),
                name: t(`levels.${level.level}` as "levels.1"),
              })}
            </p>
            <p className="ff-progress-hero__xp">{t("progress.xp", { xp: formatNumber(stats.xp) })}</p>
            <ProgressBar
              value={level.progress}
              label={t("progress.xpToNext", { xp: level.xpToNext, next: level.nextLevel || 0 })}
            />
            <p className="ff-progress-hero__hint">
              {level.isMax
                ? t("progress.maxLevel")
                : t("progress.xpToNext", {
                    xp: formatNumber(level.xpToNext),
                    next: formatNumber(level.nextLevel || 0),
                  })}
            </p>
          </div>
          <div className="ff-progress-hero__goal">
            <p className="ff-progress-hero__goal-title">{t("progress.goalTitle")}</p>
            {stats.dailyGoal.enabled ? (
              <>
                <p className="ff-progress-hero__goal-value">
                  {t("progress.goalProgress", {
                    done: formatNumber(today.fills),
                    target: formatNumber(stats.dailyGoal.target),
                  })}
                </p>
                <ProgressBar value={today.fills / stats.dailyGoal.target} label={t("progress.goalTitle")} />
                {today.fills >= stats.dailyGoal.target && (
                  <p className="ff-progress-hero__goal-done">
                    <Icon name="check" size={14} />
                    {t("progress.goalDone")}
                  </p>
                )}
              </>
            ) : (
              <p className="ff-progress-hero__goal-value">{t("progress.goalOff")}</p>
            )}
          </div>
        </div>
      </Card>

      <div className="ff-grid ff-grid--4 ff-progress-stats">
        <StatCard label={t("progress.statFills")} value={formatNumber(stats.totals.fills)} icon="check" />
        <StatCard label={t("progress.statFields")} value={formatNumber(stats.totals.fields)} icon="layers" />
        <StatCard
          label={t("progress.statStreak")}
          value={formatNumber(stats.streak.current)}
          hint={t("progress.streakBest", { count: formatNumber(stats.streak.best) })}
          icon="flame"
        />
        <StatCard label={t("progress.statBest")} value={formatNumber(stats.streak.best)} icon="trophy" />
      </div>

      <div className="ff-grid ff-grid--sidebar">
        <Card
          title={t("progress.weekTitle")}
          description={t("progress.weekSummary", {
            fields: formatNumber(week),
            day: busiest ? formatWeekday(busiest.date) : "—",
          })}
        >
          {week === 0 ? (
            <EmptyState compact icon="chart" title={t("progress.weekEmpty")} body={t("progress.recapEmpty")} />
          ) : (
            <figure className="ff-bars">
              <div
                className="ff-bars__chart"
                role="img"
                aria-label={t("progress.weekSummary", {
                  fields: formatNumber(week),
                  day: busiest ? formatWeekday(busiest.date) : "—",
                })}
              >
                {series.map((entry) => (
                  <div className="ff-bars__column" key={entry.key}>
                    <span
                      className={entry.stat.fields > 0 ? "ff-bars__bar has-value" : "ff-bars__bar"}
                      style={{
                        height: `${Math.max(entry.stat.fields > 0 ? 8 : 2, (entry.stat.fields / maxFields) * 100)}%`,
                      }}
                      title={`${formatWeekday(entry.date)} · ${formatNumber(entry.stat.fields)}`}
                    />
                    <span className="ff-bars__label">{formatDate(entry.date, { weekday: "short" })}</span>
                  </div>
                ))}
              </div>
              <figcaption className="ff-bars__caption">
                {week === 0
                  ? t("progress.weekEmpty")
                  : t("progress.weekSummary", {
                      fields: formatNumber(week),
                      day: busiest ? formatWeekday(busiest.date) : "—",
                    })}
              </figcaption>
            </figure>
          )}

          <div className="ff-recap">
            <p className="ff-recap__title">{t("progress.recapTitle")}</p>
            <p className="ff-recap__line">
              <Icon name="chart" size={15} />
              {previous === 0 && week === 0
                ? t("progress.recapEmpty")
                : trend === 0
                ? t("progress.recapTrendSame")
                : week >= previous
                ? t("progress.recapTrendUp", { percent: formatNumber(trend) })
                : t("progress.recapTrendDown", { percent: formatNumber(trend) })}
            </p>
            {busiest && (
              <p className="ff-recap__line">
                <Icon name="target" size={15} />
                {t("progress.recapBusiest", { day: formatWeekday(busiest.date) })}
              </p>
            )}
            {type && (
              <p className="ff-recap__line">
                <Icon name="layers" size={15} />
                {t("progress.recapTopType", { type: t(`fieldTypes.${type}` as "fieldTypes.text") })}
              </p>
            )}
          </div>
        </Card>

        <div className="ff-stack">
          <Card title={t("progress.goalTitle")} description={t("progress.goalBody")}>
            <Toggle
              checked={stats.dailyGoal.enabled}
              onChange={(checked) => setDailyGoal(checked, stats.dailyGoal.target)}
              label={t("progress.goalEnable")}
            />
            <div className="ff-goal-editor">
              <label className="ff-field__label" htmlFor="goalTarget">
                {t("progress.goalTarget")}
              </label>
              <div className="ff-inline">
                <input
                  id="goalTarget"
                  className="ff-input ff-input--number"
                  type="number"
                  min={1}
                  max={20}
                  value={goalInput}
                  onChange={(event) => setGoalInput(parseInt(event.target.value, 10) || 1)}
                  onBlur={() => setDailyGoal(stats.dailyGoal.enabled, goalInput)}
                />
                <Button size="sm" onClick={() => setDailyGoal(stats.dailyGoal.enabled, goalInput)}>
                  {t("common.save")}
                </Button>
              </div>
            </div>
          </Card>

          <Card title={t("progress.streakTitle")} description={t("progress.streakBody")}>
            <div className="ff-streak">
              <span className="ff-streak__flame">
                <Icon name={stats.streak.current > 0 ? "flame" : "leaf"} size={26} />
              </span>
              <div>
                <p className="ff-streak__value">{formatNumber(stats.streak.current)}</p>
                <p className="ff-streak__hint">
                  {t("progress.streakBest", { count: formatNumber(stats.streak.best) })}
                </p>
              </div>
            </div>
            {stats.streak.current === 0 && stats.totals.fills > 0 && (
              <p className="ff-streak__restart">{t("progress.streakRestart")}</p>
            )}
          </Card>
        </div>
      </div>

      <Card
        title={t("progress.achievementsTitle")}
        description={t("progress.achievementsCount", {
          unlocked: formatNumber(unlocked),
          total: formatNumber(ACHIEVEMENTS.length),
        })}
      >
        <div className="ff-filter" role="tablist" aria-label={t("progress.achievementsTitle")}>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            className={filter === "all" ? "ff-filter__chip is-active" : "ff-filter__chip"}
            onClick={() => setFilter("all")}
          >
            {t("common.all")}
          </button>
          {ACHIEVEMENT_GROUPS.map((group) => (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={filter === group}
              className={filter === group ? "ff-filter__chip is-active" : "ff-filter__chip"}
              onClick={() => setFilter(group)}
            >
              <Icon name={groupIcons[group]} size={13} />
              {t(`achievementGroups.${group}` as "achievementGroups.start")}
            </button>
          ))}
        </div>

        <ul className="ff-achievements">
          {filtered.map((achievement) => {
            const state = achievementState(stats, achievement.id);
            return (
              <li className={state.unlocked ? "ff-achievement is-unlocked" : "ff-achievement"} key={achievement.id}>
                <span className="ff-achievement__icon">
                  <Icon name={state.unlocked ? "trophy" : "lock"} size={18} />
                </span>
                <div className="ff-achievement__body">
                  <div className="ff-achievement__title-row">
                    <span className="ff-achievement__title">
                      {t(`achievements.${achievement.id}` as "achievements.firstFill")}
                    </span>
                    {state.unlocked ? (
                      <Badge tone="accent" icon="check">
                        {t("common.done")}
                      </Badge>
                    ) : (
                      <span className="ff-achievement__progress-text">
                        {t("progress.achievementProgress", {
                          current: formatNumber(state.current),
                          target: formatNumber(state.target),
                        })}
                      </span>
                    )}
                  </div>
                  <p className="ff-achievement__description">
                    {t(`achievements.${achievement.id}Body` as "achievements.firstFillBody")}
                  </p>
                  {!state.unlocked && <ProgressBar value={state.progress} label={t("progress.achievementLocked")} />}
                </div>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card title={t("progress.rulesTitle")} description={t("progress.rulesBody")}>
        <Accordion
          items={[
            {
              id: "rules",
              question: t("progress.rulesTitle"),
              answer: (
                <ul className="ff-rules">
                  <li>
                    {t("progress.ruleField")} <strong>+1</strong>
                  </li>
                  <li>
                    {t("progress.ruleFill")} <strong>+2</strong>
                  </li>
                  <li>
                    {t("progress.ruleProfile")} <strong>+20</strong>
                  </li>
                  <li>
                    {t("progress.ruleCustom")} <strong>+10</strong>
                  </li>
                  <li>
                    {t("progress.ruleDay")} <strong>+5</strong>
                  </li>
                </ul>
              ),
            },
          ]}
        />
      </Card>

      <div className="ff-progress-footer">
        <p className="ff-privacy-line">
          <Icon name="lock" size={14} />
          {t("progress.privacyNote")}
        </p>
        <Link className="ff-btn ff-btn--ghost ff-btn--sm" to="/settings">
          <Icon name="sliders" size={15} />
          <span>{t("progress.resetStats")}</span>
        </Link>
      </div>
    </>
  );
}
