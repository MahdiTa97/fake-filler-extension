/* eslint-disable no-param-reassign */
// Statistics are read fresh, mutated in place, then persisted as a whole.
import { CustomFieldTypes } from "src/types";

export interface DayStat {
  fills: number;
  fields: number;
}

export interface RecentEntry {
  kind: "fill" | "profile" | "field" | "level";
  at: string;
  fields?: number;
  name?: string;
  level?: number;
}

export interface FillStats {
  version: 1;
  xp: number;
  totals: { fills: number; fields: number };
  days: Record<string, DayStat>;
  streak: { current: number; best: number; lastDay: string | null };
  achievements: Record<string, string>;
  quests: Record<string, string>;
  typesUsed: Partial<Record<CustomFieldTypes, number>>;
  languagesUsed: string[];
  counts: { profiles: number; customFields: number; validUrlPatterns: number };
  hours: number[];
  dailyGoal: { enabled: boolean; target: number };
  simpleMode: boolean;
  recent: RecentEntry[];
}

export type AchievementGroup = "start" | "volume" | "variety" | "profiles" | "consistency";

export interface AchievementDefinition {
  id: string;
  group: AchievementGroup;
  target: number;
  current: (stats: FillStats) => number;
}

export const PERSIAN_TYPES: CustomFieldTypes[] = [
  "iran-national-id",
  "persian-date",
  "persian-postal-code",
  "persian-city",
  "persian-province",
  "persian-address",
];

export const LEVELS: { level: number; threshold: number }[] = [
  { level: 1, threshold: 0 },
  { level: 2, threshold: 50 },
  { level: 3, threshold: 150 },
  { level: 4, threshold: 350 },
  { level: 5, threshold: 700 },
  { level: 6, threshold: 1200 },
  { level: 7, threshold: 2000 },
  { level: 8, threshold: 3200 },
  { level: 9, threshold: 5000 },
  { level: 10, threshold: 8000 },
];

export const ACHIEVEMENT_GROUPS: AchievementGroup[] = ["start", "volume", "variety", "profiles", "consistency"];

export const ACHIEVEMENTS: AchievementDefinition[] = [
  { id: "firstFill", group: "start", target: 1, current: (s) => s.totals.fills },
  { id: "firstProfile", group: "start", target: 1, current: (s) => s.counts.profiles },
  { id: "firstPersianField", group: "start", target: 1, current: (s) => persianTypeCount(s) },
  { id: "fields100", group: "volume", target: 100, current: (s) => s.totals.fields },
  { id: "fields1000", group: "volume", target: 1000, current: (s) => s.totals.fields },
  { id: "fields5000", group: "volume", target: 5000, current: (s) => s.totals.fields },
  { id: "bilingual", group: "variety", target: 2, current: (s) => s.languagesUsed.length },
  { id: "allPersianTypes", group: "variety", target: 6, current: (s) => persianTypeCount(s) },
  { id: "eightTypes", group: "variety", target: 8, current: (s) => Object.keys(s.typesUsed).length },
  { id: "profiles3", group: "profiles", target: 3, current: (s) => s.counts.profiles },
  { id: "profiles5", group: "profiles", target: 5, current: (s) => s.counts.profiles },
  { id: "urlPattern", group: "profiles", target: 1, current: (s) => s.counts.validUrlPatterns },
  { id: "customFields3", group: "profiles", target: 3, current: (s) => s.counts.customFields },
  { id: "streak3", group: "consistency", target: 3, current: (s) => s.streak.best },
  { id: "streak7", group: "consistency", target: 7, current: (s) => s.streak.best },
  { id: "streak30", group: "consistency", target: 30, current: (s) => s.streak.best },
  {
    id: "earlyBird",
    group: "consistency",
    target: 1,
    current: (s) => s.hours.slice(0, 9).reduce((a, b) => a + b, 0),
  },
  {
    id: "nightOwl",
    group: "consistency",
    target: 1,
    current: (s) => s.hours.slice(21, 24).reduce((a, b) => a + b, 0) + s.hours.slice(0, 5).reduce((a, b) => a + b, 0),
  },
];

function persianTypeCount(stats: FillStats): number {
  return PERSIAN_TYPES.filter((type) => (stats.typesUsed[type] || 0) > 0).length;
}

export const QUEST_XP: Record<string, number> = {
  fill: 15,
  profile: 20,
  field: 15,
  shortcut: 5,
};

const XP = {
  field: 1,
  fill: 2,
  profile: 20,
  customField: 10,
  day: 5,
};

const STORAGE_KEY = "fillStats";
const listeners = new Set<() => void>();
let cached: FillStats = emptyStats();

function emptyStats(): FillStats {
  return {
    version: 1,
    xp: 0,
    totals: { fills: 0, fields: 0 },
    days: {},
    streak: { current: 0, best: 0, lastDay: null },
    achievements: {},
    quests: {},
    typesUsed: {},
    languagesUsed: [],
    counts: { profiles: 0, customFields: 0, validUrlPatterns: 0 },
    hours: new Array(24).fill(0) as number[],
    dailyGoal: { enabled: false, target: 3 },
    simpleMode: false,
    recent: [],
  };
}

export function dayKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dayNumber(key: string): number {
  const parts = key.split("-").map((part) => parseInt(part, 10));
  return Math.round(new Date(parts[0], parts[1] - 1, parts[2]).getTime() / 86400000);
}

export function getStats(): FillStats {
  return cached;
}

export function onStatsChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function publish(next: FillStats): void {
  cached = next;
  listeners.forEach((listener) => listener());
}

export function loadStats(): Promise<FillStats> {
  return new Promise((resolve) => {
    chrome.storage.local.get(STORAGE_KEY, (result) => {
      const stored = result && result[STORAGE_KEY];
      const merged = stored ? { ...emptyStats(), ...stored } : emptyStats();

      if (!Array.isArray(merged.hours) || merged.hours.length !== 24) {
        merged.hours = new Array(24).fill(0) as number[];
      }

      publish(merged);
      resolve(merged);
    });
  });
}

function persist(next: FillStats): Promise<FillStats> {
  publish(next);
  return new Promise((resolve) => {
    chrome.storage.local.set({ [STORAGE_KEY]: next }, () => resolve(next));
  });
}

function readFresh(): Promise<FillStats> {
  return new Promise((resolve) => {
    chrome.storage.local.get(STORAGE_KEY, (result) => {
      const stored = result && result[STORAGE_KEY];
      resolve(stored ? { ...emptyStats(), ...stored } : emptyStats());
    });
  });
}

export function levelForXp(xp: number): { level: number; name: string } {
  let level = 1;
  LEVELS.forEach((entry) => {
    if (xp >= entry.threshold) {
      level = entry.level;
    }
  });
  return { level, name: "" };
}

export interface LevelProgress {
  level: number;
  nextLevel: number | null;
  currentXp: number;
  levelStart: number;
  nextThreshold: number | null;
  progress: number;
  xpToNext: number;
  isMax: boolean;
}

export function levelProgress(xp: number): LevelProgress {
  const current = levelForXp(xp);
  const next = LEVELS.filter((entry) => entry.level === current.level + 1)[0];
  const start = LEVELS[current.level - 1].threshold;

  if (!next) {
    return {
      level: current.level,
      nextLevel: null,
      currentXp: xp,
      levelStart: start,
      nextThreshold: null,
      progress: 1,
      xpToNext: 0,
      isMax: true,
    };
  }

  return {
    level: current.level,
    nextLevel: next.level,
    currentXp: xp,
    levelStart: start,
    nextThreshold: next.threshold,
    progress: (xp - start) / (next.threshold - start),
    xpToNext: next.threshold - xp,
    isMax: false,
  };
}

function unlock(stats: FillStats, unlocked: string[]): void {
  const now = new Date().toISOString();

  ACHIEVEMENTS.forEach((achievement) => {
    if (!stats.achievements[achievement.id] && achievement.current(stats) >= achievement.target) {
      stats.achievements[achievement.id] = now;
      unlocked.push(achievement.id);
    }
  });
}

function addRecent(stats: FillStats, entry: RecentEntry): void {
  stats.recent = [entry, ...stats.recent].slice(0, 8);
}

function updateStreak(stats: FillStats, today: string): void {
  if (stats.streak.lastDay === today) {
    return;
  }

  if (stats.streak.lastDay && dayNumber(today) - dayNumber(stats.streak.lastDay) === 1) {
    stats.streak.current += 1;
  } else {
    stats.streak.current = 1;
  }

  stats.streak.lastDay = today;
  stats.streak.best = Math.max(stats.streak.best, stats.streak.current);
}

export interface FillResult {
  xpGained: number;
  unlocked: string[];
  leveledUp: boolean;
  level: number;
  isFirstFillOfDay: boolean;
}

export function recordFill(fields: number): Promise<FillResult> {
  return readFresh().then((stats) => {
    const result: FillResult = {
      xpGained: 0,
      unlocked: [],
      leveledUp: false,
      level: levelForXp(stats.xp).level,
      isFirstFillOfDay: false,
    };

    if (fields <= 0) {
      return persist(stats).then(() => result);
    }

    const now = new Date();
    const today = dayKey(now);
    const firstOfDay = stats.streak.lastDay !== today;

    stats.totals.fills += 1;
    stats.totals.fields += fields;
    stats.days[today] = stats.days[today] || { fills: 0, fields: 0 };
    stats.days[today].fills += 1;
    stats.days[today].fields += fields;
    stats.hours[now.getHours()] = (stats.hours[now.getHours()] || 0) + 1;
    updateStreak(stats, today);

    let gained = fields * XP.field + XP.fill;
    if (firstOfDay) {
      gained += XP.day;
      result.isFirstFillOfDay = true;
    }

    if (!stats.quests.fill) {
      stats.quests.fill = now.toISOString();
      gained += QUEST_XP.fill;
      result.unlocked.push("quest:fill");
    }

    stats.xp += gained;
    result.xpGained = gained;
    result.level = levelForXp(stats.xp).level;

    const previousLevel = levelForXp(stats.xp - gained).level;
    if (result.level > previousLevel) {
      result.leveledUp = true;
      addRecent(stats, { kind: "level", at: now.toISOString(), level: result.level });
    }

    addRecent(stats, { kind: "fill", at: now.toISOString(), fields });
    unlock(stats, result.unlocked);

    return persist(stats).then(() => result);
  });
}

export function recordQuest(id: string): Promise<void> {
  return readFresh().then((stats) => {
    if (!stats.quests[id]) {
      stats.quests[id] = new Date().toISOString();
      stats.xp += QUEST_XP[id] || 0;
      unlock(stats, []);
      return persist(stats).then(() => undefined);
    }
    return undefined;
  });
}

export function recordProfileCreated(name?: string): Promise<void> {
  return readFresh().then((stats) => {
    stats.counts.profiles += 1;
    stats.xp += XP.profile;
    if (!stats.quests.profile) {
      stats.quests.profile = new Date().toISOString();
      stats.xp += QUEST_XP.profile;
    }
    if (name) {
      addRecent(stats, { kind: "profile", at: new Date().toISOString(), name });
    }
    unlock(stats, []);
    return persist(stats).then(() => undefined);
  });
}

export function recordCustomFieldCreated(name: string, type: CustomFieldTypes): Promise<void> {
  return readFresh().then((stats) => {
    stats.counts.customFields += 1;
    stats.typesUsed[type] = (stats.typesUsed[type] || 0) + 1;
    stats.xp += XP.customField;
    if (!stats.quests.field) {
      stats.quests.field = new Date().toISOString();
      stats.xp += QUEST_XP.field;
    }
    addRecent(stats, { kind: "field", at: new Date().toISOString(), name });
    unlock(stats, []);
    return persist(stats).then(() => undefined);
  });
}

export function recordValidUrlPattern(): Promise<void> {
  return readFresh().then((stats) => {
    stats.counts.validUrlPatterns += 1;
    unlock(stats, []);
    return persist(stats).then(() => undefined);
  });
}

export function recordLanguage(locale: string): Promise<void> {
  return readFresh().then((stats) => {
    if (stats.languagesUsed.indexOf(locale) === -1) {
      stats.languagesUsed.push(locale);
      unlock(stats, []);
      return persist(stats).then(() => undefined);
    }
    return undefined;
  });
}

export function setDailyGoal(enabled: boolean, target: number): Promise<void> {
  return readFresh().then((stats) => {
    stats.dailyGoal = { enabled, target: Math.max(1, Math.min(20, target)) };
    return persist(stats).then(() => undefined);
  });
}

export function setSimpleMode(simpleMode: boolean): Promise<void> {
  return readFresh().then((stats) => {
    stats.simpleMode = simpleMode;
    return persist(stats).then(() => undefined);
  });
}

export function resetStats(): Promise<void> {
  return persist(emptyStats()).then(() => undefined);
}

export function todayStats(stats: FillStats): DayStat {
  return stats.days[dayKey()] || { fills: 0, fields: 0 };
}

export function weekSeries(stats: FillStats): { key: string; date: Date; stat: DayStat }[] {
  const series = [];
  const now = new Date();

  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    const key = dayKey(date);
    series.push({ key, date, stat: stats.days[key] || { fills: 0, fields: 0 } });
  }

  return series;
}

export function weekFields(stats: FillStats): number {
  return weekSeries(stats).reduce((total, entry) => total + entry.stat.fields, 0);
}

export function previousWeekFields(stats: FillStats): number {
  const now = new Date();
  let total = 0;

  for (let offset = 13; offset >= 7; offset -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    const stat = stats.days[dayKey(date)];
    total += stat ? stat.fields : 0;
  }

  return total;
}

export function busiestDay(stats: FillStats): { date: Date; fields: number } | null {
  const series = weekSeries(stats).filter((entry) => entry.stat.fields > 0);

  if (series.length === 0) {
    return null;
  }

  const busiest = series.reduce((best, entry) => (entry.stat.fields > best.stat.fields ? entry : best));

  return { date: busiest.date, fields: busiest.stat.fields };
}

export function topType(stats: FillStats): CustomFieldTypes | null {
  const entries = Object.keys(stats.typesUsed) as CustomFieldTypes[];

  if (entries.length === 0) {
    return null;
  }

  return entries.reduce((best, type) => ((stats.typesUsed[type] || 0) > (stats.typesUsed[best] || 0) ? type : best));
}

export function achievementState(stats: FillStats, id: string) {
  const definition = ACHIEVEMENTS.filter((item) => item.id === id)[0];
  const current = definition ? definition.current(stats) : 0;
  const target = definition ? definition.target : 1;

  return {
    unlocked: Boolean(stats.achievements[id]),
    current: Math.min(current, target),
    target,
    progress: target === 0 ? 1 : Math.min(1, current / target),
  };
}

export function unlockedCount(stats: FillStats): number {
  return ACHIEVEMENTS.filter((achievement) => stats.achievements[achievement.id]).length;
}
