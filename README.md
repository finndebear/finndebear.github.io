# STPlayer for Android

[Download STPlayer](https://finndebear.github.io/stplayer/latest/) · [Screenshots](https://finndebear.github.io/stplayer/screenshots/) · [Audiobook guide](https://finndebear.github.io/stplayer/audiobooks/) · [Privacy](https://finndebear.github.io/stplayer/privacy/?lang=en)

STPlayer plays audiobooks from your phone, supported online catalogues and offline downloads. It runs on Android 8.0 and later. The player is free. It does not host or sell books.

## Install

| Where | What to do |
| --- | --- |
| [Google Play](https://play.google.com/store/apps/details?id=com.st.player) or [RuStore](https://www.rustore.ru/catalog/app/com.st.player) | Install or update through your store. |
| [Direct download](https://finndebear.github.io/stplayer/latest/) | Open the APK on Android. If you downloaded a ZIP, extract it first. Android may ask for permission to install from the browser or file manager. |

**Updating an existing library?** Use **Settings → Backup & restore → Back up** before installing the update over your current copy. Keep your audio files separately. The backup contains library information, not the recordings.

The [release snapshot](stplayer/assets/latest-release.json) in this checkout is **0.1.108**. It adds offline catalogue icons, updates the Classic mini-player and makes the sleep timer available before the first playback. The [live downloads page](https://finndebear.github.io/stplayer/latest/) checks for a newer stable release.

## Listening

- Pick a chapter, set a bookmark and resume from your last position. Stop saves the position and closes the book.
- Adjust speed and pitch independently, skip silence or normalize volume. Set the sleep timer for a duration, the end of a track or a schedule. Motion can reset it.
- Listen in the background, from Android Auto or over Bluetooth. Android TV supports remote control.
- Download supported titles for offline listening. Each book has a progress notification. Cancel one download or all of them. Availability, sorting and torrent support depend on the catalogue.
- Choose Classic or Panorama, a theme and text size. The interface and in-app Help are available in 12 languages.

## Library and privacy

Library data stays on the device by default. Optional sync sends encrypted snapshots of history, favorites, positions and bookmarks through public Nostr relays. Update all paired devices for large libraries. Audio files and folder permissions stay local.

Online catalogues receive requests when you use them. Production builds use Firebase Crashlytics for diagnostics. See the [privacy policy](https://finndebear.github.io/stplayer/privacy/?lang=en) for details.

## About this repository

This is the public website and Android download mirror. The site includes a static download page that works without JavaScript or the GitHub API. For a copy you can read offline, save the [plain-text guide](stplayer/README.txt). See the [website guide](tools/README.md) for local preview and verification.

## License

© 2025–2026 stpork. All rights reserved. [Personal use license](LICENSE).
