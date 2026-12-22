# Private style journal

[English](journal.md) · [简体中文](journal.zh-CN.md)

The journal runs from a standalone HTML file on your computer. The public site does not host the app or read your records.

With Node.js 24 and DATA_ROOT set, run `npm ci` and `npm run journal` in the stable checkout. Open `personal-style/private/journal.html` under DATA_ROOT in a Chromium browser. Choose the private folder, allow local changes and save the first entry. Select the same folder next time. If folder access is unavailable, import and export a JSON file manually.

The app only writes `style-journal-v1.json` in the chosen folder. It does not import old Markdown files. Local photos are optional and embedded in the JSON. Use small copies. Keep the file out of shared or synchronized folders. Records and exported copies are unencrypted. Use one window at a time and keep private backups.

Link a garment to an outfit by its record ID. One logged outfit counts as one wear per linked item. Ratings use a five-point scale. Summaries describe only what you entered. See the [privacy note](privacy.md).
