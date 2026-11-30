import FakeFiller from "src/common/fake-filler";
import { IFakeFillerOptions, MessageRequest } from "src/types";

declare global {
  interface Window {
    fakeFiller: FakeFiller;
  }
}

let currentOptions: IFakeFillerOptions | null = null;

function initialize(options: IFakeFillerOptions, forcedProfileIndex?: number) {
  currentOptions = options;
  let profileIndex = typeof forcedProfileIndex === "number" ? forcedProfileIndex : -1;
  const url = window.location.href;

  if (typeof forcedProfileIndex !== "number") {
    chrome.runtime.sendMessage({ type: "clearProfileBadge" }, () => chrome.runtime.lastError);
  }

  if (typeof forcedProfileIndex !== "number" && url && options.profiles && options.profiles.length > 0) {
    for (let i = 0; i < options.profiles.length; i += 1) {
      const currentProfile = options.profiles[i];

      if (url.match(new RegExp(currentProfile.urlMatch))) {
        profileIndex = i;
        chrome.runtime.sendMessage({ type: "setProfileBadge", data: currentProfile }, () => chrome.runtime.lastError);
        break;
      }
    }
  }

  window.fakeFiller = new FakeFiller(options, profileIndex);
}

function handleMessage(
  request: MessageRequest,
  _sender: chrome.runtime.MessageSender,
  sendResponse: (response?: unknown) => void
) {
  switch (request.type) {
    case "receiveNewOptions": {
      const options = request.data.options as IFakeFillerOptions;
      initialize(options);
      return true;
    }

    case "fillAll": {
      sendResponse({ count: window.fakeFiller ? window.fakeFiller.fillAllInputs() : 0 });
      return true;
    }

    case "fillForm": {
      sendResponse({ count: window.fakeFiller ? window.fakeFiller.fillThisForm() : 0 });
      return true;
    }

    case "fillInput": {
      sendResponse({ count: window.fakeFiller ? window.fakeFiller.fillThisInput() : 0 });
      return true;
    }

    case "getFillTarget": {
      sendResponse(window.fakeFiller ? window.fakeFiller.getTargetInfo() : { hasTarget: false, inForm: false });
      return true;
    }

    case "useProfile": {
      if (currentOptions) {
        initialize(currentOptions, request.data.index);
        sendResponse({ ok: true });
      } else {
        sendResponse({ ok: false });
      }
      return true;
    }

    default:
      return null;
  }
}

function trackTarget(element: EventTarget | null) {
  if (element instanceof HTMLElement && window.fakeFiller) {
    window.fakeFiller.setClickedElement(element);
  }
}

document.addEventListener("mousedown", (event) => {
  if (event.button === 2) {
    trackTarget(event.target);
  }
});

document.addEventListener("focusin", (event) => {
  trackTarget(event.target);
});

document.addEventListener("click", (event) => {
  trackTarget(event.target);
});

chrome.runtime.sendMessage({ type: "getOptions" }, (response) => {
  const options = response.options as IFakeFillerOptions;
  initialize(options);
});

chrome.runtime.onMessage.addListener(handleMessage);
