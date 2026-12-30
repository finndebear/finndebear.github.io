# Maintaining the public STPlayer mirror

A visitor should be able to download the correct Android build even when the release API is unavailable. This checkout contains a generated website and public release metadata. App implementation, signing and store submission belong elsewhere.

## Decide where a fix belongs

1. Check `git status -sb`, the current branch and the paths in [.public-mirror-files.json](.public-mirror-files.json). Preserve unrelated edits. The publisher manages paths in the manifest, including the root README, the tools guide and the plain-text reader guide. An edit made only here can be overwritten by the next snapshot. Identify the corresponding source change in the handoff. Never edit the manifest to hide drift.
2. For copy or layout, trace [templates](tools/templates), [locales](stplayer/assets/locales.json) and [the renderer](tools/render_site.py). In the publishing checkout these paths sit under `docs/`. The root README stays at the root. Keep the [plain-text guide](stplayer/README.txt) readable without Markdown rendering. Keep public changes free of private repository links, tokens, local paths and unpublished app details.
3. For a wrong download, compare the checked-in tag and asset URLs in [latest-release.json](stplayer/assets/latest-release.json) with the public release. Then inspect [site.js](stplayer/assets/site.js) for runtime selection. Do not repair a mismatch by hardcoding a version into generated HTML.
4. For a missing translation, compare the tag and release-body digest in [release-translations.json](stplayer/assets/release-translations.json). Keep the original release text intact. Render untrusted notes as text. Never accept a draft, prerelease or a download from a different repository.

## Verification

Run from the root, without a publisher token.

```sh
python3 -B tools/render_site.py --check
python3 -B -m unittest discover -s tools/tests
node --check stplayer/assets/site.js
git diff --check
```

For browser changes use the [browser suite](tools/README.md#local-checks). Check English at `/stplayer/`, a prefixed locale, the Russian store badges and the no-JavaScript fallback. Test a failed API call and an APK-only result. Keep deep links, privacy redirects, verification files, screenshot dimensions and sitemap language pairs intact.

## Delivery boundary

For ordinary development use `develop`. The external mirror publisher targets `finndebear/finndebear.github.io` on `main`. Its target and checks differ from an ordinary fork push. Do not infer publication authority from the name of a local remote. Report the exact snapshot tag and whether a result came from static HTML or a live API response. Never publish, change Pages settings, submit IndexNow, change tags or synchronize remotes as part of a local documentation or rendering check. If publication is requested, verify the target owner and branch first. The public release history must remain independent of private source history.
