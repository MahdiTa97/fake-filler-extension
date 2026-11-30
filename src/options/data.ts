import { useCallback, useEffect, useState } from "react";

import { GetFakeFillerOptions, SaveFakeFillerOptions } from "src/common/helpers";
import { IFakeFillerOptions } from "src/types";

export interface OptionsController {
  options: IFakeFillerOptions | null;
  error: string | null;
  save: (next: IFakeFillerOptions) => void;
  reload: () => void;
}

export function useOptions(): OptionsController {
  const [options, setOptions] = useState<IFakeFillerOptions | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let active = true;

    setError(null);
    GetFakeFillerOptions()
      .then((loaded) => {
        if (active) {
          setOptions(loaded);
        }
      })
      .catch((loadError: Error) => {
        if (active) {
          setError(loadError.message);
        }
      });

    return () => {
      active = false;
    };
  }, [reloadToken]);

  const save = useCallback((next: IFakeFillerOptions) => {
    setOptions(next);
    SaveFakeFillerOptions(next);
  }, []);

  const reload = useCallback(() => setReloadToken((token) => token + 1), []);

  return { options, error, save, reload };
}

export function useShortcut(commandName: string): string | undefined {
  const [shortcut, setShortcut] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!chrome.commands || !chrome.commands.getAll) {
      return;
    }

    chrome.commands.getAll((commands) => {
      const command = commands.filter((item) => item.name === commandName)[0];
      setShortcut(command && command.shortcut ? command.shortcut : undefined);
    });
  }, [commandName]);

  return shortcut;
}

export function openTestPage(): void {
  chrome.tabs.create({ url: chrome.runtime.getURL("test_pages/persian.html") });
}

export function openOptionsPage(hash?: string): void {
  chrome.tabs.create({ url: chrome.runtime.getURL(`options.html${hash || ""}`) });
}

export function openUrl(url: string): void {
  chrome.tabs.create({ url });
}
