import React, { useEffect, useState } from "react";
import { NavLink, Redirect, Route, Switch, useLocation } from "react-router-dom";

import { t, useLocale, MessageKey } from "src/common/ui-i18n";
import { saveUiPreferences, useResolvedTheme } from "src/common/preferences";
import { IconButton } from "src/options/components/ui/Button";
import Icon, { IconName } from "src/options/components/ui/Icon";
import { ToastProvider } from "src/options/components/ui/Toast";
import ChangelogPage from "src/options/pages/ChangelogPage";
import GuidePage from "src/options/pages/GuidePage";
import OverviewPage from "src/options/pages/OverviewPage";
import ProfilesPage from "src/options/pages/ProfilesPage";
import ProgressPage from "src/options/pages/ProgressPage";
import SettingsPage from "src/options/pages/SettingsPage";
import ShortcutsPage from "src/options/pages/ShortcutsPage";

import "src/options/components/App.scss";

interface NavItem {
  to: string;
  label: MessageKey;
  icon: IconName;
  exact?: boolean;
}

const mainNav: NavItem[] = [
  { to: "/", label: "nav.overview", icon: "home", exact: true },
  { to: "/progress", label: "nav.progress", icon: "chart" },
  { to: "/profiles", label: "nav.profiles", icon: "users" },
  { to: "/settings", label: "nav.settings", icon: "sliders" },
];

const helpNav: NavItem[] = [
  { to: "/shortcuts", label: "nav.shortcuts", icon: "keyboard" },
  { to: "/guide", label: "nav.guide", icon: "book" },
  { to: "/changelog", label: "nav.changelog", icon: "history" },
];

const allNav = mainNav.concat(helpNav);

export default function App() {
  const locale = useLocale();
  const resolvedTheme = useResolvedTheme();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const version = chrome.runtime.getManifest().version;
  const isLight = resolvedTheme === "light";
  const current = allNav.filter((item) =>
    item.exact ? item.to === location.pathname : location.pathname.indexOf(item.to) === 0
  )[0];

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  function toggleTheme() {
    saveUiPreferences({ theme: isLight ? "dark" : "light" });
  }

  function toggleLanguage() {
    saveUiPreferences({ language: locale === "fa" ? "en" : "fa" });
  }

  return (
    <ToastProvider>
      <div className={menuOpen ? "ff-app is-menu-open" : "ff-app"}>
        <a className="u-skip-link" href="#main-content">
          {t("nav.skipToContent")}
        </a>

        <div className="ff-sidebar-scrim" onClick={() => setMenuOpen(false)} role="presentation" />

        <aside className="ff-sidebar" aria-label={t("common.appName")}>
          <div className="ff-sidebar__brand">
            <NavLink to="/" className="ff-brand" aria-label={t("common.appName")}>
              <img className="ff-brand__mark" src="images/icon-32.png" width={28} height={28} alt="" />
              <span className="ff-brand__text">
                <span className="ff-brand__name">{t("common.appName")}</span>
                <span className="ff-brand__tagline">{t("common.tagline")}</span>
              </span>
            </NavLink>
            <span className="ff-version-pill">{version}</span>
          </div>

          <nav className="ff-nav" aria-label={t("nav.sectionMain")}>
            <p className="ff-nav__label">{t("nav.sectionMain")}</p>
            {mainNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                exact={item.exact}
                className="ff-nav__link"
                activeClassName="is-active"
              >
                <Icon name={item.icon} size={18} />
                <span>{t(item.label)}</span>
              </NavLink>
            ))}
            <p className="ff-nav__label">{t("nav.sectionHelp")}</p>
            {helpNav.map((item) => (
              <NavLink key={item.to} to={item.to} className="ff-nav__link" activeClassName="is-active">
                <Icon name={item.icon} size={18} />
                <span>{t(item.label)}</span>
              </NavLink>
            ))}
          </nav>

          <div className="ff-sidebar__footer">
            <div className="ff-quick-actions">
              <IconButton
                icon={isLight ? "moon" : "sun"}
                label={`${t("theme.label")}: ${isLight ? t("theme.dark") : t("theme.light")}`}
                onClick={toggleTheme}
              />
              <button
                type="button"
                className="ff-lang-toggle"
                onClick={toggleLanguage}
                aria-label={`${t("language.label")}: ${
                  locale === "fa" ? t("language.english") : t("language.persian")
                }`}
              >
                <Icon name="globe" size={16} />
                <span>{locale === "fa" ? "EN" : "فا"}</span>
              </button>
              <NavLink
                to="/settings"
                className="ff-btn ff-btn--ghost ff-btn--icon-only ff-icon-btn"
                aria-label={t("common.openSettings")}
              >
                <Icon name="sliders" size={18} />
              </NavLink>
            </div>
            <p className="ff-sidebar__meta">
              <span>{t("footer.license")}</span>
              <span aria-hidden="true">·</span>
              <a href="https://github.com/MahdiTa97/fake-filler-extension" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </p>
          </div>
        </aside>

        <div className="ff-shell">
          <header className="ff-topbar">
            <button
              type="button"
              className="ff-topbar__menu"
              aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Icon name={menuOpen ? "x" : "menu"} size={20} />
            </button>
            <div className="ff-topbar__crumb">
              {current && (
                <>
                  <Icon name={current.icon} size={15} />
                  <span>{t(current.label)}</span>
                </>
              )}
            </div>
            <div className="ff-topbar__actions">
              <span className="ff-topbar__hint">{t("common.tagline")}</span>
              <a
                className="ff-btn ff-btn--ghost ff-btn--sm"
                href="https://github.com/MahdiTa97/fake-filler-extension"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="external" size={15} />
                <span>GitHub</span>
              </a>
            </div>
          </header>

          <main className="ff-main" id="main-content" tabIndex={-1}>
            <div className="ff-main__inner">
              <Switch>
                <Route path="/" exact component={OverviewPage} />
                <Route path="/progress" component={ProgressPage} />
                <Route path="/profiles/:id?" component={ProfilesPage} />
                <Route path="/settings" component={SettingsPage} />
                <Route path="/shortcuts" component={ShortcutsPage} />
                <Route path="/guide" component={GuidePage} />
                <Route path="/changelog" component={ChangelogPage} />
                <Redirect to="/" />
              </Switch>
            </div>
            <footer className="ff-footer">
              <span>{t("common.appName")}</span>
              <span className="ff-footer__dot" aria-hidden="true" />
              <span>{t("footer.license")}</span>
              <span className="ff-footer__dot" aria-hidden="true" />
              <span>{t("footer.madeWith")}</span>
            </footer>
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
