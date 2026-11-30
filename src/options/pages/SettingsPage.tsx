import * as fileSaver from "file-saver";
import React, { useEffect, useRef, useState } from "react";

import { t, useLocale } from "src/common/ui-i18n";
import { saveUiPreferences, useUiPreferences, ThemePreference, LanguagePreference } from "src/common/preferences";
import { FakeFillerDefaultOptions } from "src/common/helpers";
import { loadStats, getStats, onStatsChange, recordLanguage, resetStats, setSimpleMode } from "src/common/stats";
import { IFakeFillerOptions } from "src/types";
import { useOptions } from "src/options/data";
import Button, { IconButton } from "src/options/components/ui/Button";
import Icon from "src/options/components/ui/Icon";
import { ChipInput, Field, RadioGroup, TextInput, Toggle } from "src/options/components/ui/Form";
import { Card, PageHeader } from "src/options/components/ui/Layout";
import { ConfirmDialog, Modal } from "src/options/components/ui/Modal";
import { useToast } from "src/options/components/ui/Toast";

function utf8ToBase64(value: string): string {
  return window.btoa(unescape(encodeURIComponent(value)));
}

function base64ToUtf8(value: string): string {
  return decodeURIComponent(escape(window.atob(value)));
}

export default function SettingsPage() {
  useLocale();
  const preferences = useUiPreferences();
  const toast = useToast();
  const { options, save } = useOptions();
  const [draft, setDraft] = useState<IFakeFillerOptions | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [versionOpen, setVersionOpen] = useState(false);
  const [pendingImport, setPendingImport] = useState<IFakeFillerOptions | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [, setStatsVersion] = useState(0);

  useEffect(() => {
    loadStats().then(() => setStatsVersion((value) => value + 1));
  }, []);
  useEffect(() => onStatsChange(() => setStatsVersion((value) => value + 1)), []);

  useEffect(() => {
    if (options && draft === null) {
      setDraft(options);
    }
  }, [options, draft]);

  if (!options || !draft) {
    return (
      <>
        <PageHeader title={t("settings.title")} subtitle={t("settings.subtitle")} />
        <Card>
          <div className="ff-stack">
            <span className="ff-skeleton" style={{ height: 20, width: "40%" }} />
            <span className="ff-skeleton" style={{ height: 120 }} />
            <span className="ff-skeleton" style={{ height: 120 }} />
          </div>
        </Card>
      </>
    );
  }

  const stats = getStats();
  const dirty = JSON.stringify(draft) !== JSON.stringify(options);

  function update(patch: Partial<IFakeFillerOptions>) {
    setDraft((current) => (current ? { ...current, ...patch } : current));
  }

  function updateMatching(patch: Partial<IFakeFillerOptions["fieldMatchSettings"]>) {
    setDraft((current) =>
      current ? { ...current, fieldMatchSettings: { ...current.fieldMatchSettings, ...patch } } : current
    );
  }

  function handleSave() {
    if (draft) {
      save(draft);
      toast.showToast(t("settings.savedToast"));
    }
  }

  function handleDiscard() {
    setDraft(options);
  }

  function handleResetSettings() {
    const defaults = FakeFillerDefaultOptions();
    save(defaults);
    setDraft(defaults);
    toast.showToast(t("settings.resetToast"));
  }

  function handleResetStats() {
    resetStats().then(() => toast.showToast(t("settings.statsResetToast")));
  }

  function handleExport() {
    try {
      const encoded = utf8ToBase64(JSON.stringify(options));
      const stamp = `${new Date().getFullYear()}-${`0${new Date().getMonth() + 1}`.slice(
        -2
      )}-${`0${new Date().getDate()}`.slice(-2)}`;
      fileSaver.saveAs(new Blob([encoded], { type: "text/plain;charset=utf-8" }), `fake-filler-fa-${stamp}.txt`);
    } catch (error) {
      toast.showToast(t("settings.exportError"), "danger");
    }
  }

  function handleFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      try {
        const decoded = JSON.parse(
          base64ToUtf8((loadEvent.target as FileReader).result as string)
        ) as IFakeFillerOptions;
        setPendingImport(decoded);
        if ((decoded.version || 0) === (options ? options.version : 0)) {
          setImportOpen(true);
        } else {
          setVersionOpen(true);
        }
      } catch (error) {
        toast.showToast(t("settings.importError"), "danger");
      }
    };
    reader.onerror = () => toast.showToast(t("settings.importError"), "danger");
    reader.readAsText(file);
    event.target.value = "";
  }

  function confirmImport() {
    if (pendingImport) {
      save(pendingImport);
      setDraft(pendingImport);
      toast.showToast(t("settings.importSuccess"));
    }
    setPendingImport(null);
    setImportOpen(false);
    setVersionOpen(false);
  }

  function applyTheme(theme: ThemePreference) {
    saveUiPreferences({ theme });
  }

  function applyLanguage(language: LanguagePreference) {
    saveUiPreferences({ language }).then((next) => {
      if (next.language === "en" || next.language === "fa") {
        recordLanguage(next.language);
      }
    });
  }

  return (
    <>
      <PageHeader title={t("settings.title")} subtitle={t("settings.subtitle")} />

      <Card title={t("settings.matchingTitle")} description={t("settings.matchingBody")}>
        <div className="ff-toggle-stack">
          <Toggle
            checked={draft.fieldMatchSettings.matchLabel}
            onChange={(checked) => updateMatching({ matchLabel: checked })}
            label={t("settings.matchLabel")}
          />
          <Toggle
            checked={draft.fieldMatchSettings.matchName}
            onChange={(checked) => updateMatching({ matchName: checked })}
            label={t("settings.matchName")}
          />
          <Toggle
            checked={draft.fieldMatchSettings.matchId}
            onChange={(checked) => updateMatching({ matchId: checked })}
            label={t("settings.matchId")}
          />
          <Toggle
            checked={draft.fieldMatchSettings.matchPlaceholder}
            onChange={(checked) => updateMatching({ matchPlaceholder: checked })}
            label={t("settings.matchPlaceholder")}
          />
          <Toggle
            checked={draft.fieldMatchSettings.matchAriaLabel}
            onChange={(checked) => updateMatching({ matchAriaLabel: checked })}
            label={t("settings.matchAriaLabel")}
          />
          <Toggle
            checked={draft.fieldMatchSettings.matchAriaLabelledBy}
            onChange={(checked) => updateMatching({ matchAriaLabelledBy: checked })}
            label={t("settings.matchAriaLabelledBy")}
          />
          <Toggle
            checked={draft.fieldMatchSettings.matchClass}
            onChange={(checked) => updateMatching({ matchClass: checked })}
            label={t("settings.matchClass")}
          />
        </div>
        <p className="ff-help-line">{t("settings.matchingHint")}</p>
      </Card>

      <Card title={t("settings.fillTitle")} description={t("settings.fillBody")}>
        <div className="ff-toggle-stack">
          <Toggle
            checked={draft.ignoreHiddenFields}
            onChange={(checked) => update({ ignoreHiddenFields: checked })}
            label={t("settings.ignoreHidden")}
            description={t("settings.ignoreHiddenHelp")}
          />
          <Toggle
            checked={draft.ignoreFieldsWithContent}
            onChange={(checked) => update({ ignoreFieldsWithContent: checked })}
            label={t("settings.ignoreFilled")}
            description={t("settings.ignoreFilledHelp")}
          />
          <Toggle
            checked={draft.triggerClickEvents}
            onChange={(checked) => update({ triggerClickEvents: checked })}
            label={t("settings.triggerEvents")}
            description={t("settings.triggerEventsHelp")}
          />
          <Toggle
            checked={draft.enableContextMenu}
            onChange={(checked) => update({ enableContextMenu: checked })}
            label={t("settings.contextMenu")}
            description={t("settings.contextMenuHelp")}
          />
        </div>

        <hr className="ff-divider" />

        <Field label={t("settings.ignoredFields")} htmlFor="ignoredFields" help={t("settings.ignoredFieldsHelp")}>
          <ChipInput
            id="ignoredFields"
            value={draft.ignoredFields}
            onChange={(ignoredFields) => update({ ignoredFields })}
            placeholder={t("common.enterCsv")}
            ariaLabel={t("settings.ignoredFields")}
          />
        </Field>

        <div className="ff-form-row">
          <Field label={t("settings.confirmFields")} help={t("settings.confirmFieldsHelp")}>
            <ChipInput
              value={draft.confirmFields}
              onChange={(confirmFields) => update({ confirmFields })}
              placeholder={t("common.enterCsv")}
              ariaLabel={t("settings.confirmFields")}
            />
          </Field>
          <Field label={t("settings.agreeFields")} help={t("settings.agreeFieldsHelp")}>
            <ChipInput
              value={draft.agreeTermsFields}
              onChange={(agreeTermsFields) => update({ agreeTermsFields })}
              placeholder={t("common.enterCsv")}
              ariaLabel={t("settings.agreeFields")}
            />
          </Field>
        </div>

        <Field label={t("settings.maxLength")} htmlFor="defaultMaxLength" help={t("settings.maxLengthHelp")}>
          <TextInput
            id="defaultMaxLength"
            type="number"
            min={1}
            className="ff-input--short"
            value={draft.defaultMaxLength}
            onChange={(event) => update({ defaultMaxLength: parseInt(event.target.value, 10) || 1 })}
          />
        </Field>
      </Card>

      <Card title={t("settings.passwordTitle")} description={t("settings.passwordBody")}>
        <RadioGroup
          name="passwordMode"
          value={draft.passwordSettings.mode}
          onChange={(mode) => update({ passwordSettings: { ...draft.passwordSettings, mode } })}
          options={[
            { value: "random", label: t("settings.passwordRandom") },
            { value: "defined", label: t("settings.passwordDefined") },
          ]}
        />

        {draft.passwordSettings.mode === "defined" && (
          <div className="ff-password-field">
            <Field label={t("settings.password")} htmlFor="password" help={t("settings.passwordHelp")}>
              <div className="ff-password-input">
                <TextInput
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={draft.passwordSettings.password}
                  placeholder={t("settings.passwordPlaceholder")}
                  onChange={(event) =>
                    update({ passwordSettings: { ...draft.passwordSettings, password: event.target.value } })
                  }
                />
                <IconButton
                  icon={showPassword ? "eyeOff" : "eye"}
                  label={showPassword ? t("settings.hidePassword") : t("settings.showPassword")}
                  onClick={() => setShowPassword(!showPassword)}
                />
              </div>
            </Field>
          </div>
        )}
      </Card>

      <Card title={t("settings.appearanceTitle")} description={t("settings.appearanceBody")} className="ff-appearance">
        <div className="ff-grid ff-grid--2">
          <div>
            <p className="ff-setting-label">{t("theme.label")}</p>
            <RadioGroup
              name="theme"
              value={preferences.theme}
              onChange={applyTheme}
              options={[
                { value: "system", label: t("theme.system"), description: t("theme.hint") },
                { value: "light", label: t("theme.light") },
                { value: "dark", label: t("theme.dark") },
              ]}
            />
          </div>
          <div>
            <p className="ff-setting-label">{t("language.label")}</p>
            <RadioGroup
              name="language"
              value={preferences.language}
              onChange={applyLanguage}
              options={[
                { value: "system", label: t("language.system"), description: t("language.hint") },
                { value: "en", label: t("language.english") },
                { value: "fa", label: t("language.persian") },
              ]}
            />
          </div>
        </div>

        <hr className="ff-divider" />

        <Toggle
          checked={stats.simpleMode}
          onChange={(checked) => setSimpleMode(checked)}
          label={t("settings.simpleMode")}
          description={t("settings.simpleModeHelp")}
        />
      </Card>

      <Card title={t("settings.dataTitle")} description={t("settings.dataBody")}>
        <div className="ff-data-actions">
          <div className="ff-data-action">
            <span className="ff-data-action__icon">
              <Icon name="download" size={18} />
            </span>
            <div className="ff-data-action__text">
              <p>{t("settings.export")}</p>
              <span>{t("settings.exportHelp")}</span>
            </div>
            <Button size="sm" onClick={handleExport}>
              {t("settings.export")}
            </Button>
          </div>
          <div className="ff-data-action">
            <span className="ff-data-action__icon">
              <Icon name="upload" size={18} />
            </span>
            <div className="ff-data-action__text">
              <p>{t("settings.import")}</p>
              <span>{t("settings.importHelp")}</span>
            </div>
            <Button size="sm" onClick={() => fileRef.current && fileRef.current.click()}>
              {t("settings.import")}
            </Button>
          </div>
        </div>
        <input ref={fileRef} type="file" accept=".txt,text/plain" className="u-sr-only" onChange={handleFile} />
      </Card>

      <Card title={t("settings.dangerZone")} className="ff-danger-zone">
        <div className="ff-danger-row">
          <div>
            <p className="ff-danger-row__title">{t("settings.resetSettings")}</p>
            <span>{t("settings.resetSettingsHelp")}</span>
          </div>
          <Button size="sm" onClick={() => setResetOpen(true)}>
            {t("common.reset")}
          </Button>
        </div>
        <div className="ff-danger-row">
          <div>
            <p className="ff-danger-row__title">{t("settings.resetStats")}</p>
            <span>{t("settings.resetStatsHelp")}</span>
          </div>
          <Button size="sm" variant="danger" onClick={() => setStatsOpen(true)}>
            {t("settings.resetStats")}
          </Button>
        </div>
      </Card>

      {dirty && (
        <div className="ff-savebar" role="region" aria-label={t("settings.saveBar")}>
          <span className="ff-savebar__text">
            <Icon name="info" size={15} />
            {t("settings.saveBar")}
          </span>
          <div className="ff-savebar__actions">
            <Button variant="ghost" size="sm" onClick={handleDiscard}>
              {t("settings.discard")}
            </Button>
            <Button variant="primary" size="sm" icon="save" onClick={handleSave}>
              {t("common.save")}
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={resetOpen}
        title={t("settings.resetSettingsTitle")}
        body={t("settings.resetSettingsBody")}
        confirmLabel={t("common.reset")}
        onConfirm={handleResetSettings}
        onClose={() => setResetOpen(false)}
      />

      <ConfirmDialog
        open={statsOpen}
        title={t("settings.resetStatsTitle")}
        body={t("settings.resetStatsBody")}
        confirmLabel={t("common.reset")}
        onConfirm={handleResetStats}
        onClose={() => setStatsOpen(false)}
      />

      <ConfirmDialog
        open={importOpen}
        title={t("settings.importConfirmTitle")}
        body={t("settings.importConfirmBody")}
        confirmLabel={t("settings.import")}
        tone="primary"
        onConfirm={confirmImport}
        onClose={() => {
          setImportOpen(false);
          setPendingImport(null);
        }}
      />

      <Modal
        open={versionOpen}
        onClose={() => {
          setVersionOpen(false);
          setPendingImport(null);
        }}
        title={t("settings.importVersionTitle")}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setVersionOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button variant="danger" onClick={confirmImport}>
              {t("settings.importVersionContinue")}
            </Button>
          </>
        }
      >
        <p className="ff-confirm__body">{t("settings.importVersionBody")}</p>
      </Modal>
    </>
  );
}
