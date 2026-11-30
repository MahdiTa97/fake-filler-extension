async function getCurrentTabId() {
  const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  return tab && tab.id ? tab.id : -1;
}

import { recordFill } from "src/common/stats";
import { loadUiPreferences } from "src/common/preferences";
import { GetFakeFillerOptions, GetMessage, SaveFakeFillerOptions } from "src/common/helpers";
import { CreateContextMenus } from "src/common/context-menus";

import { MessageRequest, IProfile, IFakeFillerOptions } from "src/types";

function NotifyTabsOfNewOptions(options: IFakeFillerOptions) {
  chrome.tabs.query({}, (tabs: any[]) => {
    tabs.forEach((tab: { id: any }) => {
      if (tab && tab.id && tab.id !== chrome.tabs.TAB_ID_NONE) {
        chrome.tabs.sendMessage(
          tab.id,
          { type: "receiveNewOptions", data: { options } },
          () => chrome.runtime.lastError
        );
      }
    });
  });
}

let badgeTimer: number | null = null;

function flashBadge(text: string, color = "#22c55e") {
  chrome.action.setBadgeBackgroundColor({ color });
  chrome.action.setBadgeText({ text });

  if (badgeTimer !== null) {
    clearTimeout(badgeTimer);
  }

  badgeTimer = (setTimeout(() => {
    chrome.action.setBadgeText({ text: "" });
    badgeTimer = null;
  }, 2500) as unknown) as number;
}

function handleMessage(
  request: MessageRequest,
  sender: chrome.runtime.MessageSender,
  sendResponse: (response: any) => void
): boolean | null {
  switch (request.type) {
    case "getOptions": {
      GetFakeFillerOptions().then((result) => {
        sendResponse({ options: result });
      });
      return true;
    }

    case "setProfileBadge": {
      const profile = request.data as IProfile;
      chrome.action.setBadgeText({ text: "★", tabId: sender.tab?.id });
      chrome.action.setBadgeBackgroundColor({ color: "#757575", tabId: sender.tab?.id });
      chrome.action.setTitle({
        title: `${GetMessage("actionTitle")}\n${GetMessage("matchedProfile")}: ${profile.name}`,
        tabId: sender.tab?.id,
      });
      return true;
    }

    case "clearProfileBadge": {
      chrome.action.setBadgeText({ text: "", tabId: sender.tab?.id });
      return true;
    }

    case "optionsUpdated": {
      GetFakeFillerOptions().then((options) => {
        NotifyTabsOfNewOptions(options);
        CreateContextMenus(options.enableContextMenu);
      });
      return true;
    }

    case "flashBadge": {
      flashBadge((request.data && request.data.text) || "", request.data && request.data.color);
      return true;
    }

    default:
      return null;
  }
}

if (chrome.runtime.onInstalled) {
  chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === "update") {
      try {
        if (details.previousVersion && details.previousVersion.startsWith("3.2")) {
          GetFakeFillerOptions().then((options) => {
            options.fieldMatchSettings.matchAriaLabelledBy = true;
            SaveFakeFillerOptions(options);
          });
        }
      } catch (ex) {
        // eslint-disable-next-line no-alert
        window.alert(GetMessage("bgPage_errorMigratingOptions", [ex.message]));
      }
    }
  });
}

chrome.runtime.onMessage.addListener(handleMessage);

function fillAllInputs() {
  return window.fakeFiller ? window.fakeFiller.fillAllInputs() : 0;
}

function fillThisForm() {
  return window.fakeFiller ? window.fakeFiller.fillThisForm() : 0;
}

function fillThisInput() {
  return window.fakeFiller ? window.fakeFiller.fillThisInput() : 0;
}

async function runFill(kind: "all" | "form" | "input") {
  const tabId = await getCurrentTabId();

  if (tabId < 0) {
    return;
  }

  const func = kind === "all" ? fillAllInputs : kind === "form" ? fillThisForm : fillThisInput;

  try {
    const results = await chrome.scripting.executeScript({
      func,
      target: { allFrames: true, tabId },
    });

    const count = results.reduce((total: number, result: any) => total + (Number(result.result) || 0), 0);

    if (count > 0) {
      const outcome = await recordFill(count);
      flashBadge(outcome.leveledUp ? "↑" : `+${count}`);
    }
  } catch (error) {
    // Restricted pages cannot be scripted.
  }
}

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === "fake-filler-all") {
    runFill("all");
  } else if (info.menuItemId === "fake-filler-form") {
    runFill("form");
  } else if (info.menuItemId === "fake-filler-input") {
    runFill("input");
  }
});

chrome.commands.onCommand.addListener((command: string) => {
  if (command === "fill_all_inputs") {
    runFill("all");
  } else if (command === "fill_this_form") {
    runFill("form");
  } else if (command === "fill_this_input") {
    runFill("input");
  }
});

loadUiPreferences()
  .then(() => GetFakeFillerOptions())
  .then((options) => {
    CreateContextMenus(options.enableContextMenu);
  });
