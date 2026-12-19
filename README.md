# CampusFix — Campus Complaint Management System

**Report. Track. Resolve.**

Campus maintenance requests can get lost across informal channels. CampusFix gives a campus one searchable register for reporting problems, prioritizing work and tracking resolutions. This is a local Frigga Cloud internship demo. Everyone with access can see, change and delete complaints. Use fictional student details only.

## Features

- Register eight categories of issues with student details, location and priority. Keep the generated CF reference.
- Search titles or references, combine category, priority and status filters, sort either way and clear filters.
- View, edit, delete with confirmation, resolve with remarks or reopen a complaint.
- Review six live metrics, status and category charts and the five latest complaints. Empty, loading and error states are included.

## Architecture

React 19 and Vite serve the JavaScript, HTML and CSS interface. React Router handles navigation, Axios calls Express 5 on Node.js, Lucide supplies icons and Recharts draws charts. Mongoose persists records in MongoDB. See the [diagram and beginner handover](docs/ARCHITECTURE.md).

```text
frontend/src/    App, pages, components, services, styles
backend/         server, app, config, models, validators, controllers,
                 routes, middleware, scripts, tests
docs/            API, architecture, testing, reviews, limitations
screenshots/     fictional demo evidence
```

## Install and run

Use Node 24, npm 11 and Git. Open the project root in VS Code. In PowerShell run

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:5173 and verify http://127.0.0.1:4000/api/health returns connected true. Wait for the API listening message before refreshing. Ctrl+C stops development. Use npm in place of npm.cmd on other platforms.

No credentials are needed for the default database. mongodb-memory-server-core launches real MongoDB 8.0.12 on loopback port 27027 with WiredTiger files under %LOCALAPPDATA%/CampusFix/db on Windows. Allow roughly 750 MB for the initial Windows download plus extraction and database space. Development data survives restart. To add eight fictional records once, stop the server, run `npm.cmd run seed` and start again. Each run appends records. Never seed a shared production database.

Defaults work without .env files. For overrides copy backend/.env.example to backend/.env and frontend/.env.example to frontend/.env. PORT sets the API port, CLIENT_ORIGIN the exact browser origin and VITE_API_URL the API base including /api. Set MONGO_URI privately in backend/.env only to use another MongoDB database. Restart after changes. Never place credentials in frontend variables.

## API and tests

Under /api use GET /health, GET /options, GET or POST /complaints, GET, PUT or DELETE /complaints/:id, PATCH /complaints/:id/status and GET /dashboard/stats. See [request examples](docs/API_DOCUMENTATION.md).

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
node backend/tests/browser.js
npm.cmd audit
```

Local results — 10/10 backend tests passed. ESLint, production build and isolated Edge workflow passed. npm audit reported zero vulnerabilities. Browser checks require Edge and regenerate images. See [24 checks and remaining manual review](docs/TESTING.md).

## Demo

![CampusFix dashboard](screenshots/dashboard.png)

[register](screenshots/register.png) · [complaints](screenshots/complaints.png) · [details](screenshots/details.png) · [edit](screenshots/edit.png) · [status](screenshots/status.png) · [filters](screenshots/filters.png) · [mobile](screenshots/mobile.png) · [api](screenshots/api.png)

## AI development experience

Codex assisted with implementation, troubleshooting, automated tests and documentation. No Code0 activity has been confirmed. No Blackbox AI activity is attributed to Code0.

### Required Code0 tasks — pending

The proposed reviews cover schema validation, REST errors, form behavior, browser debugging and regression coverage. Complete 3–5 genuine activities using the [review log](docs/CODE0_USAGE.md). Replace this paragraph with actual tasks, what Code0 suggested, what you accepted or rejected and how you verified each outcome.

## Limitations and next steps

No login, ownership, audit history or pagination. Add access controls, backups, status history and indexed search before real use. See [limitations](docs/KNOWN_LIMITATIONS.md).

## GitHub preparation

Local Git is initialized. Review git status and all images, remove private identifiers and verify the Code0 log before submission. Generated files, private environment files and unreviewed screenshots are ignored. Suggested commits are `feat: add persistent complaint API and integration tests`, `feat: build responsive complaint workspace` and `docs: add verified demo and review evidence`.

After review, stage the intended files with git add . and inspect git diff --cached and git diff --cached --stat. Verify your Git author email is suitable for public use. Commit locally. Only after explicit approval, create an empty GitHub repository named campusfix-mern, use git remote add origin with its actual URL and git push -u origin main. No remote or deployment is required for local use.