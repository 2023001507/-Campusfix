# Architecture and developer handover

```mermaid
flowchart LR
  Browser[React Router pages] -->|Axios JSON| API[Express middleware]
  API --> Routes --> Controllers --> Mongoose --> MongoDB
  MongoDB -->|records or counts| Controllers
  Controllers -->|JSON| Browser
```

Start in frontend/src/main.jsx. BrowserRouter changes pages without a full reload. App.jsx loads the API's categories, priorities, statuses and field limits once. The chart page loads separately. services/api.js sets the base URL and unwraps responses. Its useData hook ignores results after a page or query changes. Common.jsx shares badges, headings and rows.

Follow a registration through pages/Editor.jsx. Browser constraints and a whitespace check run first. Axios posts the form. backend/server.js connects before listening. app.js limits traffic and request size, sets response headers and checks database availability. routes/api.js selects a controller. validators/input.js rejects extra fields and non-string values. models/Complaint.js applies schema rules, creates a random reference backed by a unique index, sets Pending and manages timestamps. Mongoose saves to MongoDB. A successful response opens Detail.jsx. Express forwards rejected promises to middleware/errors.js for safe JSON errors.

CRUD means create, read, update and delete. List.jsx puts filters in the URL. Express combines exact filters with a literal case-insensitive title or reference search and sorts by date then document ID. The reference is for people. The MongoDB _id addresses individual records. Edit reuses the form. Status changes use a separate endpoint. First resolution sets the time and repeated saves preserve it. Reopening clears that time. On a transition the form starts a new note. The API clears an omitted note on transition and keeps one supplied explicitly. Deletion needs browser confirmation.

Dashboard.jsx requests fresh statistics on mount. A MongoDB aggregation sorts records and uses $facet to count category, status and priority groups and select the latest five. Missing groups become zero. Rate is rounded resolved / total × 100, with zero for an empty database. Recharts draws bars and a ring.

config/db.js starts a real mongod with an explicit persistent data directory unless MONGO_URI is set. Tests start separate temporary instances without using that URI. Read TESTING.md for verification, KNOWN_LIMITATIONS.md for improvements and CODE0_USAGE.md for the pending independent reviews. No Code0 assistance has been confirmed.