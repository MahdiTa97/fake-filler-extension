# <img src="public/images/logo.svg" height="53" alt="Fake Filler" title="Fake Filler" />

This extension allows you to fill all form inputs (textboxes, textareas, radio buttons, dropdowns, etc.) with dummy data. It is a must for developers and testers who work with forms as it avoids the need for manually entering values in fields.

## Persian fork (Fake Filler FA)

This repository is an unofficial Persian fork of Fake Filler. It generates Persian names, words, organisations, addresses, cities, provinces, Iranian national IDs (checksum-valid), Jalali dates, and 10-digit postal codes. Emails and usernames stay ASCII; phone numbers use `09XXXXXXXXX`.

Version `4.2.0` adds six dynamic Persian field types and a Persian group in the custom-field type picker. Existing stored options are not migrated: remove and re-add the unpacked extension to get the new default fields.

- Build with `npm install` and `NODE_OPTIONS=--openssl-legacy-provider npm run build` (webpack 4 needs the legacy OpenSSL provider on Node 17+); load the generated `dist/` folder via `chrome://extensions` → Developer mode → **Load unpacked**.
- See [PRIVACY.md](PRIVACY.md) for retained Firebase/account behaviour and the `<all_urls>` content-script scope.
- Upstream is MIT-licensed; this fork keeps the original `LICENSE` and is not affiliated with the upstream publisher.

## Install

- [**Chrome** extension](https://chrome.google.com/webstore/detail/bnjjngeaknajbdcgpfkgnonkmififhfo)
- [**Edge** extension](https://microsoftedge.microsoft.com/addons/detail/bdcjobafgkjgckiikonbfcdocnhnaaii)
- [**Firefox** add-on](https://addons.mozilla.org/en-US/firefox/addon/fake-filler/)

## Default shortcut

Use **_CTRL+SHIFT+F_** on Windows and **_CMD+SHIFT+F_** on Mac to fire the extension. See the [Keyboard Shortcuts](https://github.com/FakeFiller/fake-filler-extension/wiki/Keyboard-Shortcuts) page for more details.
