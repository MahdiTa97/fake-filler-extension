import { t } from "src/common/i18n";

export const CreateContextMenus = (enableContextMenu: boolean): void => {
  chrome.contextMenus.removeAll();

  if (enableContextMenu) {
    chrome.contextMenus.create({
      id: "fake-filler-all",
      title: t("contextMenu.fillAll"),
      contexts: ["page", "editable"],
    });

    chrome.contextMenus.create({
      id: "fake-filler-form",
      title: t("contextMenu.fillForm"),
      contexts: ["editable"],
    });

    chrome.contextMenus.create({
      id: "fake-filler-input",
      title: t("contextMenu.fillInput"),
      contexts: ["editable"],
    });
  }
};
