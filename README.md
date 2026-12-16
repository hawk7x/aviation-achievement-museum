# Aviation Achievement Museum (standalone)

Plain HTML, CSS and JavaScript. No framework, no server-side code, no accounts, no API keys.

## Live Project

[https://aviation-achievement-museum.netlify.app/](https://aviation-achievement-museum.netlify.app/)

## Run locally
1. Install Node.js 18 or newer.
2. In this folder run `npm start` (dist/ is already built, so no install is needed).
3. Open http://localhost:8080. Always use this same address: storage is tied to it.

Do not open index.html by double-clicking it.

## Rebuild after editing src/
```bash
npm install
npm run build
```

## Deploy
Upload the contents of `dist/` to any static host with HTTPS (Netlify, Cloudflare Pages, Vercel, GitHub Pages).  
Build command `npm run build`, output folder `dist`. Choose your final address BEFORE importing data.

## Move your data (in this order)
1. In the OLD site, using the same browser where you uploaded your Word files: Settings > Export JSON backup, then Settings > Export files.
2. In the NEW site: Settings > Import and merge (records file).
3. Then Settings > Restore missing files (files file).
4. Re-add aircraft photographs under Settings. Photo files are not in either backup.
5. Compare entries, aircraft, books and open each document. Keep the old site until you have checked.

## Where data lives
- Records, notes, book details, photos: localStorage (roughly 5 MB limit).
- Archive documents and their search text: IndexedDB.
- Each browser, device and web address has separate storage. There is no sync and no login.
- Visitors to your deployed site see their own empty museum, not yours.
- Clearing site data deletes everything. Export both backups regularly.

## Layout
```text
src/index.html    page shell
src/app.js        hangars, rewards, calendars, settings, backup
src/styles.css    styles
src/archive.js    statistics, annual reports, personal archive
src/standalone.js downloads
src/report.js     annual PDF export
src/history.js    historical archive
scripts/build.js  build
server.js         local web server
```

`my-photos/` holds the two photos you had uploaded (Gripen, Su-35). It is not part of the deployed site.

`original/` is the unchanged original version, for reference.
