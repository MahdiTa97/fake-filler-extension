# <img src="public/images/logo.svg" height="53" alt="Fake Filler" title="Fake Filler" />

This extension allows you to fill all form inputs (textboxes, textareas, radio buttons, dropdowns, etc.) with dummy data. It is a must for developers and testers who work with forms as it avoids the need for manually entering values in fields.

## Persian fork (Fake Filler FA)

This repository is an unofficial Persian fork of Fake Filler. It generates Persian names, words, organisations, addresses, cities, provinces, Iranian national IDs (checksum-valid), Jalali dates, and 10-digit postal codes. Emails and usernames stay ASCII; phone numbers use `09XXXXXXXXX`.

Version `4.2.1` adds the Persian FA icon; `4.2.0` added six dynamic Persian field types and a Persian group in the custom-field type picker. Existing stored options are not migrated: remove and re-add the unpacked extension to get the new default fields.

- See [PRIVACY.md](PRIVACY.md) for retained Firebase/account behaviour and the `<all_urls>` content-script scope.
- Upstream is MIT-licensed; this fork keeps the original `LICENSE` and is not affiliated with the upstream publisher.

## Install this fork (Chrome / Edge)

The ready-to-install build is attached to each GitHub release.

1. Open [Releases](https://github.com/MahdiTa97/fake-filler-extension/releases).
2. Download `fake-filler-fa-4.2.1.zip` and extract it to a permanent folder.
3. Open `chrome://extensions` (or `edge://extensions`).
4. Enable **Developer mode**.
5. Click **Load unpacked** and select the extracted folder (the one containing `manifest.json`).
6. Optional: set the shortcut at `chrome://extensions/shortcuts`.

The extracted folder must stay in place; removing or moving it disables the extension. Updates are manual: download the next release, replace the folder contents, and click **Reload** on the extension card.

### Build from source

```bash
npm install
NODE_OPTIONS=--openssl-legacy-provider npm run build
```

Load the generated `dist/` folder the same way. Webpack 4 needs the legacy OpenSSL provider on Node 17+.

### Original upstream extension

The store listings below are the original English extension, not this fork:

- [**Chrome** extension](https://chrome.google.com/webstore/detail/bnjjngeaknajbdcgpfkgnonkmififhfo)
- [**Edge** extension](https://microsoftedge.microsoft.com/addons/detail/bdcjobafgkjgckiikonbfcdocnhnaaii)
- [**Firefox** add-on](https://addons.mozilla.org/en-US/firefox/addon/fake-filler/)

## Default shortcut

Use **_CTRL+SHIFT+F_** on Windows and **_CMD+SHIFT+F_** on Mac to fire the extension. See the [Keyboard Shortcuts](https://github.com/FakeFiller/fake-filler-extension/wiki/Keyboard-Shortcuts) page for more details.
