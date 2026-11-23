# Privacy notes — Fake Filler FA

Fake Filler FA is an unofficial fork of the open-source Fake Filler extension. It is **not affiliated** with the upstream project or its publisher.

## What stays local

Form filling runs in the content script inside the page you are testing. Persian values are generated locally from `src/common/dummy-data.ts` and the small algorithms in `src/common/data-generator.ts`. No generated form data is sent to a server by this fork.

Settings, profiles, and custom fields are stored in `chrome.storage.local`, under the same `options` key used by upstream Fake Filler.

## Upstream behaviour that is retained

The options page still loads the upstream Firebase configuration for the `fake-filler` project (Firebase Auth and Firestore). Account sign-in, settings sync, and the Pro/subscription check are upstream features and are not removed by this fork.

When you sign in and the account is treated as subscribed, the options page may write the current options document to Firestore under `users/{uid}` / `settings/{uid}`. If you do not sign in, the options page does not write that document. Firebase library code may still initialize against the project.

The manifest keeps the upstream content-script match pattern:

```text
<all_urls>
```

It is declared in `content_scripts.matches`, not in `host_permissions`; the manifest has no `host_permissions` entry. Content scripts therefore run in all frames on every page the extension can access, including `file://` pages when **Allow access to file URLs** is enabled. The fork does not narrow or expand that scope.

## What this fork changes

- Generator data and matching patterns (Persian names, words, cities, provinces, streets, national IDs, Jalali dates, addresses, postal codes).
- Manifest name, version, shortcut, and removal of the store update URL/key.
- Localized extension name and the new custom-field labels.

It does not add analytics, telemetry, remote code, or a new network endpoint.

## Removing it

Remove **Fake Filler FA** from `chrome://extensions` and re-enable the store Fake Filler if you want the original. Removing the unpacked extension clears its `chrome.storage.local` data; the store extension's own settings are untouched.

## Caveat

This is a personal fork of Fake Filler. Review the diff before relying on it in a sensitive browser profile. Upstream is MIT-licensed; keep the LICENSE and attribution when redistributing.
