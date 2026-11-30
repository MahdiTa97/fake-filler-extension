import React, { useEffect, useState } from "react";

import { t, useLocale } from "src/common/ui-i18n";
import Button from "src/options/components/ui/Button";
import Icon from "src/options/components/ui/Icon";
import { Card, Kbd, PageHeader, Skeleton } from "src/options/components/ui/Layout";

interface CommandRow {
  name: string;
  label: string;
  shortcut?: string;
}

const commandLabels: Record<string, string> = {
  fill_all_inputs: "shortcuts.fillAll",
  fill_this_form: "shortcuts.fillForm",
  fill_this_input: "shortcuts.fillInput",
};

export default function ShortcutsPage() {
  useLocale();
  const [commands, setCommands] = useState<CommandRow[] | null>(null);

  useEffect(() => {
    chrome.commands.getAll((items) => {
      setCommands(
        items
          .filter((item) => item.name && commandLabels[item.name])
          .map((item) => ({
            name: item.name || "",
            label: commandLabels[item.name || ""],
            shortcut: item.shortcut,
          }))
      );
    });
  }, []);

  function openChromeShortcuts() {
    chrome.tabs.create({ url: "chrome://extensions/shortcuts" });
  }

  return (
    <>
      <PageHeader
        title={t("shortcuts.title")}
        subtitle={t("shortcuts.subtitle")}
        actions={
          <Button variant="primary" icon="external" onClick={openChromeShortcuts}>
            {t("shortcuts.openChrome")}
          </Button>
        }
      />

      <Card>
        {commands === null ? (
          <div className="ff-stack">
            <Skeleton height={44} />
            <Skeleton height={44} />
            <Skeleton height={44} />
          </div>
        ) : (
          <ul className="ff-shortcut-list">
            {commands.map((command) => (
              <li className="ff-shortcut-row" key={command.name}>
                <div className="ff-shortcut-row__text">
                  <span className="ff-shortcut-row__label">{t(command.label as "shortcuts.fillAll")}</span>
                  <span className="ff-shortcut-row__hint">
                    {command.shortcut ? t("shortcuts.pageFocus") : t("shortcuts.notSet")}
                  </span>
                </div>
                {command.shortcut ? (
                  <Kbd>{command.shortcut}</Kbd>
                ) : (
                  <span className="ff-badge ff-badge--warning">
                    <Icon name="alert" size={12} />
                    {t("shortcuts.notSet")}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <div className="ff-note">
        <Icon name="info" size={18} />
        <p>{t("shortcuts.hint")}</p>
      </div>
      <p className="ff-muted-line">{t("shortcuts.browserConflict")}</p>
    </>
  );
}
