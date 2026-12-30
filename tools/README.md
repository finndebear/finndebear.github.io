# Building the STPlayer website

Run the commands below from the repository root, next to `stplayer/`. In the publishing checkout, change into `docs/` first. The same renderer runs in both layouts.

| Change | Source |
| --- | --- |
| Shared HTML and page structure | [templates](templates/) |
| Interface text and language names | [locales.json](../stplayer/assets/locales.json) |
| Download links and summaries | [release snapshot](../stplayer/assets/latest-release.json) and [translations](../stplayer/assets/release-translations.json) |
| Static page generation and validation | [render_site.py](render_site.py) |
| Browser release lookup | [site.js](../stplayer/assets/site.js) |

The public repository receives a generated snapshot. A durable change belongs in the publishing source. Editing a rendered page alone will lose the change on the next render.

English uses `/stplayer/`. German, Spanish, Finnish, French, Japanese, Dutch, Portuguese, Russian, Swedish, Turkish and Simplified Chinese use `/stplayer/<code>/`. Each locale has home, guide, gallery and download pages. The privacy page selects the language with `?lang=<code>`.

## Local checks

```sh
python3 -B tools/render_site.py --check
python3 -B -m unittest discover -s tools/tests -v
python3 -B -m unittest discover -s tools/browser_tests -v
```

To regenerate after editing the inputs, run `python3 -B tools/render_site.py` and repeat the checks. Serve the root with `python3 -m http.server 8765 --bind 127.0.0.1` and visit [the local home page](http://127.0.0.1:8765/stplayer/).

Browser tests require Python Playwright and its Chromium browser. They serve real
local files and intercept GitHub release responses, including failures. Coverage
includes all languages, mobile and desktop layout, theme controls, language
navigation, new releases, APK-only releases, stable aliases, unsafe responses,
JavaScript-disabled fallback and privacy-page navigation.

## Release data and fallback

`stplayer/assets/latest-release.json` is the verified public-release snapshot.
The renderer updates downloads, localized captions, release notes, application
structured data and local asset fingerprints. It runs offline, validates before
writing, and does not publish or modify Git state. `--check` writes nothing.

At runtime `site.js` checks GitHub’s latest stable release with an eight-second
limit. It rejects drafts, prereleases, foreign asset URLs and invalid sizes.
Stable `stplayer.apk` / `stplayer.zip` aliases are preferred without duplicate
cards. Static downloads and notes remain usable without JavaScript or the API.

Localized website summaries live in `stplayer/assets/release-translations.json`.
They are bound to the release tag and SHA-256 of the exact UTF-8 release body.
Without a matching summary, English and Russian use the release body and other
languages show a localized missing-translation message. Update the summaries and
digest when publishing another release. Full original notes are linked on GitHub.
Untrusted release text is rendered as text.

The hero uses the app icon and decorative sound waves. The icon is served as a
smaller WebP; the original PNG remains available for external links and social
references. Social previews use `stplayer-social.png`, the existing STPlayer
store feature graphic (1024 × 500), with explicit Open Graph dimensions and a
large Twitter card. It is metadata only and is not downloaded to render the page.
After changing a shared image, use the Facebook Sharing Debugger to refresh its
cached preview; fetching with a crawler User-Agent does not refresh Meta's cache.
Language flags match STPlayer Settings (including UK English and
Portuguese from Portugal). No external fonts or UI framework are required.

Publication remains a separate step. The mirror publisher exports only tracked
public files, writes metadata after asset verification and runs the renderer.
Local previews and test results do not establish deployment or search ranking.

## Search and store badges

After publishing new or changed pages, notify IndexNow participants (including
Bing and Yandex) once for the entire generated sitemap:

```sh
python3 tools/notify_indexnow.py
python3 tools/notify_indexnow.py --submit
```

The first command is an offline dry run. Submission checks the deployed sitemap
and public ownership challenge (`indexnow.txt`) before sending. HTTP 200 means
received, and 202 means ownership validation is pending; neither proves indexing.
Google uses Search Console and the sitemap separately. Do not repeatedly submit
unchanged pages. See the [IndexNow protocol](https://www.indexnow.org/documentation).

Google Play badges are unmodified localized SVGs from the official
[Partner Marketing Hub digital SVG collection](https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/?folder=86718).
The site uses the Portugal and Simplified Chinese variants, matching its language
choices. All badges are served locally at a 40 px height; RuStore follows Google
Play on the Russian download page. Download pages omit the redundant header
link to themselves; home and guide pages retain the download link.

## Screenshot gallery

The Screenshots tab links to a localised page under `screenshots/` in every
language. Its labels come from `stplayer/assets/locales.json`. Russian pages
use the Russian screenshots. All other languages currently use English images.
For each skin (classic, panorama), language (en, ru) and theme (light, dark,
twilight, graphite, amoled), keep eight portrait WebP files in
`stplayer/assets/shots/<skin>/<language>/<theme>/`. The 1080 × 2400 originals
open from 504 × 1120 previews with a `-sm` suffix. The page works as ordinary
image links without JavaScript. The interactive viewer adds skin selection,
swipes and keyboard navigation. Keep captures free of personal data.
