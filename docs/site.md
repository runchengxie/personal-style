# Building the site

[English](site.md) · [简体中文](site.zh-CN.md)

Use Node.js 24. Run `npm ci` and `npm test`, then `npm run preview`. Open the preview server at `/personal-style/`. Use `npm run preview -- stop` to stop it. The development server (`npm run dev`) does not build the search index.

Edit the original Markdown and add public article IDs and English titles in `src/catalog.ts`. Each topic needs a Chinese source. Add its ID to `bilingual` when an English counterpart is ready. Keep navigation text in `src/i18n.ts`. The renderer replaces the Markdown title and language links with site navigation. Keep both at the top of each source file.

Only register public content. Files in `public/` ship as-is. Template downloads strip link markup. Pagefind indexes Chinese text, English titles and available English articles. Rebuild after editing Markdown.

Pull requests run type, build and link checks. After a merge, the Site workflow publishes only `dist/` to GitHub Pages using GitHub Actions. Check both homepages, search and a template download after deployment. Keep the project subpath in `astro.config.mjs` aligned with the Pages address.

The build fingerprints the public output after Pagefind runs. The service worker caches that release under the project path. Once the offline indicator appears, test the [visual guide](atlas.md) and a search with networking disabled. External links require a connection. To switch to an updated offline copy, close other tabs for this site and reopen after the download finishes. Browsers can evict cached data.

The [private journal](journal.md) is a separate local build. Never copy its HTML or saved data into the site.
