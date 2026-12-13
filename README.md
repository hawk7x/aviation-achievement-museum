# AVIATION ACHIEVEMENT MUSEUM

**Live Website:** [https://aviation-achievement-museum.netlify.app](https://aviation-achievement-museum.netlify.app)

A personal aviation-themed achievement tracking museum. Track reading progress, English learning hours, daily habits, personal milestones, and build your own virtual aircraft fleet through a structured reward system.

## Features

- Aviation-themed achievement and reward system.
- Individual aircraft records and collection.
- Reading progress in Kazakh, Russian, and English.
- Active English study and revision tracking.
- Daily activity calendars.
- Lifetime statistics and annual reports.
- Personal Archive for books and documents.
- Data export and import.

## Run locally

1. Install Node.js 18 or newer.
2. In this folder, run `npm start`.
3. Open http://localhost:8080.

Do not open index.html by double-clicking it.

## Build

After editing `src/`:

```bash
npm install
npm run build
```

## Deployment

The project is deployed through Netlify and connected to the GitHub repository.

- Build command: `npm run build`
- Publish directory: `dist`
- Production branch: `main`

Every push to `main` triggers a new deployment.

## Data storage and limitations

This standalone version uses browser-based storage:

- Records and settings: localStorage.
- Archive documents: IndexedDB.
- Each browser, device, and website address has separate storage.
- There is currently no account system or cloud synchronization.
- Visitors have their own separate museum data.

**Important:** Export JSON backups and archive files regularly. Clearing browser site data may permanently delete locally stored information.

## Project structure

```text
src/
  index.html
  app.js
  styles.css
  archive.js
  standalone.js
  report.js

scripts/
  build.js

dist/
my-photos/
original/
server.js
package.json
netlify.toml
README.md
```

## Future development

- User authentication and individual accounts.
- Multi-user support with isolated personal museums.
- Cloud database and file storage.
- Cross-device synchronization.
- Improved backup and recovery system.
