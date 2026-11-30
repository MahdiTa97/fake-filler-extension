# Privacy notes — Fake Filler FA

Fake Filler FA is an unofficial, independent fork of the MIT-licensed Fake Filler extension. It is **not affiliated** with the upstream project or its publisher. The original `LICENSE` and attribution are kept.

## Local by design

Form filling runs in the content script inside the page you are testing. Persian values are generated locally from data bundled with the extension. No generated form data is sent to a server.

The fork has **no** Firebase, account system, cloud sync, subscription/Pro check, telemetry, analytics, remote code, or new network endpoint. It does not contact the upstream project's services.

## Storage

Settings, profiles, and custom fields are stored in `chrome.storage.local`. They stay on your machine and are not uploaded. Removing the unpacked extension clears its local storage.

## Permissions and page access

The manifest declares the content-script match pattern:

```text
<all_urls>
```

It is in `content_scripts.matches`, not in `host_permissions`; the manifest has no `host_permissions` entry. Content scripts therefore run in all frames on every page the extension can access, including `file://` pages when **Allow access to file URLs** is enabled. That scope is what lets the shortcut fill forms on any test page.

The extension acts only when you invoke it: the toolbar button, `Ctrl+Shift+F` / `Command+Shift+F`, or the context menu. It then reads the visible form fields and writes generated test values.

## Links and attribution

The options page and README link only to this fork's GitHub repository and issues. Upstream store, pricing, support, and account links are not part of the extension. The MIT license and a short attribution to the original project remain in `LICENSE`.

## Removing it

Remove **Fake Filler FA** from `chrome://extensions` and re-enable the store Fake Filler if you want the original. Removing the unpacked extension clears its `chrome.storage.local` data; the store extension's own settings are untouched.

## Caveat

This is a personal fork of Fake Filler. Review `src/` and the built `dist/` before relying on it in a sensitive browser profile.
