import React, { useEffect, useRef, useState } from "react";

import { t, formatNumber, useLocale } from "src/common/ui-i18n";
import { IFakeFillerOptions } from "src/types";
import { getStats, levelProgress, loadStats, recordFill, todayStats, FillStats } from "src/common/stats";
import { openOptionsPage } from "src/options/data";
import Button, { IconButton } from "src/options/components/ui/Button";
import Icon from "src/options/components/ui/Icon";
import { ProgressBar } from "src/options/components/ui/Layout";

interface FillResult {
  count: number;
  xp: number;
  leveledUp: boolean;
  level: number;
  unlocked: string[];
}

function useCountUp(value: number): number {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value <= 0) {
      setDisplay(0);
      return;
    }

    const start = performance.now();
    let frame = 0;

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / 400);
      setDisplay(Math.round(value * progress));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return display;
}

export default function Popup() {
  useLocale();
  const [options, setOptions] = useState<IFakeFillerOptions | null>(null);
  const [tabId, setTabId] = useState<number | null>(null);
  const [selected, setSelected] = useState(-1);
  const [matched, setMatched] = useState(-1);
  const [target, setTarget] = useState({ hasTarget: false, inForm: false });
  const [result, setResult] = useState<FillResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<FillStats>(getStats());
  const resultRef = useRef<HTMLDivElement>(null);
  const displayCount = useCountUp(result ? result.count : 0);

  useEffect(() => {
    loadStats().then(setStats);

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];

      if (!tab || !tab.id) {
        setError(t("popup.notOnPage"));
        return;
      }

      setTabId(tab.id);

      chrome.tabs.sendMessage(tab.id, { type: "getFillTarget" }, (response: any) => {
        if (!chrome.runtime.lastError && response) {
          setTarget({ hasTarget: Boolean(response.hasTarget), inForm: Boolean(response.inForm) });
        }
      });
    });

    chrome.runtime.sendMessage({ type: "getOptions" }, (response: any) => {
      const loaded = response && response.options ? (response.options as IFakeFillerOptions) : null;
      setOptions(loaded);

      if (loaded && typeof chrome !== "undefined" && chrome.tabs) {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          const url = tabs && tabs[0] && tabs[0].url;

          if (!url) {
            return;
          }

          for (let index = 0; index < loaded.profiles.length; index += 1) {
            try {
              if (url.match(new RegExp(loaded.profiles[index].urlMatch))) {
                setMatched(index);
                setSelected(index);
                break;
              }
            } catch (patternError) {
              // Ignore invalid patterns saved in older versions.
            }
          }
        });
      }
    });
  }, []);

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.focus();
    }
  }, [result]);

  function fill(kind: "all" | "form") {
    if (tabId === null) {
      return;
    }

    setBusy(true);
    setError(null);
    setResult(null);

    chrome.tabs.sendMessage(tabId, { type: "useProfile", data: { index: selected } }, () => {
      if (chrome.runtime.lastError) {
        setBusy(false);
        setError(t("popup.permissionError"));
        return;
      }

      chrome.tabs.sendMessage(tabId, { type: kind === "all" ? "fillAll" : "fillForm" }, (response: any) => {
        if (chrome.runtime.lastError) {
          setBusy(false);
          setError(t("popup.permissionError"));
          return;
        }

        const count = response && typeof response.count === "number" ? response.count : 0;

        if (count === 0) {
          setBusy(false);
          setResult({ count: 0, xp: 0, leveledUp: false, level: levelProgress(getStats().xp).level, unlocked: [] });
          return;
        }

        recordFill(count).then((outcome) => {
          setBusy(false);
          setResult({
            count,
            xp: outcome.xpGained,
            leveledUp: outcome.leveledUp,
            level: outcome.level,
            unlocked: outcome.unlocked.filter((id) => id.indexOf("quest:") !== 0),
          });
          setStats(getStats());
          chrome.runtime.sendMessage(
            { type: "flashBadge", data: { text: outcome.leveledUp ? "↑" : `+${count}` } },
            () => chrome.runtime.lastError
          );
        });
      });
    });
  }

  const level = levelProgress(stats.xp);
  const today = todayStats(stats);
  const profiles = options ? options.profiles : [];

  return (
    <div className="ffp">
      <header className="ffp__header">
        <img className="ffp__mark" src="images/icon-32.png" width={26} height={26} alt="" />
        <div className="ffp__brand">
          <span className="ffp__name">{t("common.appName")}</span>
          <span className="ffp__tagline">{t("common.tagline")}</span>
        </div>
        <IconButton icon="sliders" label={t("common.openSettings")} size="sm" onClick={() => openOptionsPage()} />
      </header>

      <main className="ffp__body">
        <div className="ffp__field">
          <label className="ffp__label" htmlFor="profile">
            {t("popup.profileLabel")}
          </label>
          <div className="ffp__select-wrap">
            <Icon name="users" size={15} />
            <select
              id="profile"
              className="ffp__select"
              value={selected}
              onChange={(event) => setSelected(parseInt(event.target.value, 10))}
              disabled={busy}
            >
              <option value={-1}>{t("profiles.defaultName")}</option>
              {profiles.map((profile, index) => (
                <option value={index} key={`${profile.name}-${index}`}>
                  {matched === index ? `★ ${profile.name}` : profile.name}
                </option>
              ))}
            </select>
          </div>
          {matched >= 0 && (
            <p className="ffp__match-note">
              <Icon name="target" size={12} />
              {t("popup.matchesSite")}: {profiles[matched].name}
            </p>
          )}
        </div>

        <Button variant="primary" size="lg" block icon="play" loading={busy} onClick={() => fill("all")}>
          {t("popup.fillAll")}
        </Button>
        <Button variant="secondary" block icon="target" disabled={busy || !target.inForm} onClick={() => fill("form")}>
          {t("popup.fillForm")}
        </Button>
        {!target.inForm && <p className="ffp__hint">{t("popup.fillFormDisabled")}</p>}

        {error && (
          <div className="ffp__error" role="alert">
            <Icon name="alert" size={15} />
            <span>{error}</span>
          </div>
        )}

        {result && (
          <div className="ffp__result" tabIndex={-1} ref={resultRef} aria-live="polite">
            {result.count > 0 ? (
              <>
                <div className="ffp__result-number">{formatNumber(displayCount)}</div>
                <p className="ffp__result-label">{t("popup.fieldsFilled")}</p>
                <div className="ffp__result-meta">
                  {!stats.simpleMode && (
                    <span className="ffp__xp">{t("popup.earned", { xp: formatNumber(result.xp) })}</span>
                  )}
                  {result.leveledUp && !stats.simpleMode && (
                    <span className="ffp__levelup">
                      <Icon name="sparkles" size={13} />
                      {t("popup.levelUp", { level: formatNumber(result.level) })}
                    </span>
                  )}
                </div>
                {result.unlocked.length > 0 && !stats.simpleMode && (
                  <p className="ffp__achievement">
                    <Icon name="trophy" size={12} />
                    {t("progress.achievementUnlockedToast", {
                      name: t(`achievements.${result.unlocked[0]}` as "achievements.firstFill"),
                    })}
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="ffp__result-empty">{t("popup.noFields")}</p>
                <p className="ffp__hint">{t("popup.noFieldsHint")}</p>
                <button
                  type="button"
                  className="ff-btn ff-btn--link ff-btn--sm"
                  onClick={() => openOptionsPage("#/guide")}
                >
                  {t("popup.openGuide")}
                </button>
              </>
            )}
          </div>
        )}

        {!stats.simpleMode && (
          <div className="ffp__stats">
            <div className="ffp__stat">
              <span className="ffp__stat-value">{formatNumber(today.fills)}</span>
              <span className="ffp__stat-label">{t("popup.todayFills")}</span>
            </div>
            <div className="ffp__stat">
              <span className="ffp__stat-value">{formatNumber(today.fields)}</span>
              <span className="ffp__stat-label">{t("popup.todayFields")}</span>
            </div>
            <div className="ffp__stat">
              <span className="ffp__stat-value">{formatNumber(stats.streak.current)}</span>
              <span className="ffp__stat-label">{t("popup.streak")}</span>
            </div>
          </div>
        )}

        {!stats.simpleMode && (
          <div className="ffp__level">
            <div className="ffp__level-row">
              <span className="ffp__level-name">
                {t("progress.levelName", {
                  level: formatNumber(level.level),
                  name: t(`levels.${level.level}` as "levels.1"),
                })}
              </span>
              <span className="ffp__level-xp">{t("progress.xp", { xp: formatNumber(stats.xp) })}</span>
            </div>
            <ProgressBar value={level.progress} label={t("progress.title")} />
          </div>
        )}
      </main>

      <footer className="ffp__footer">
        <button type="button" className="ff-btn ff-btn--ghost ff-btn--sm" onClick={() => openOptionsPage("#/guide")}>
          <Icon name="book" size={14} />
          <span>{t("popup.openGuide")}</span>
        </button>
        <span className="ffp__version">v{chrome.runtime.getManifest().version}</span>
      </footer>
    </div>
  );
}
