# Test report

Run from the root with Node 24. npm test runs Node's test runner and Supertest against a fresh temporary MongoDB instance. Ten tests passed. Cases below are checks grouped within those tests and the live smoke and Edge runs.

Run npm run build then node backend/tests/browser.js with Microsoft Edge installed and port 4187 free. The script opens the production preview, forwards API requests to an isolated Express server and creates fictional fixtures. It refreshes the screenshots in screenshots/. Keep personal captures elsewhere. The suite closes the temporary database. The development database is separate.

| ID | Scenario | Expected | Actual | Status |
|---|---|---|---|---|
| T1 | Express startup | HTTP listener available | Health endpoint responded | Pass |
| T2 | MongoDB | Connected | connected true | Pass |
| T3 | Registration | 201 Pending | Saved Pending | Pass |
| T4 | Required fields | 400 | 400 | Pass |
| T5 | Invalid email | 400 | 400 | Pass |
| T6 | Invalid category | 400 | 400 | Pass |
| T7 | Invalid priority | 400 | 400 | Pass |
| T8 | List | Newest first | Both titles in order | Pass |
| T9 | Individual record | Correct ID retrieves complaint | Pending record read | Pass |
| T10 | Edit | Updated title and priority | Title persisted and High shown in Edge | Pass |
| T11 | Status | Resolved and reopened | Both transitions saved | Pass |
| T12 | Resolution | Stable time then cleared | Time and note reset on reopen | Pass |
| T13 | Delete | Record removed | 200 then 404 | Pass |
| T14 | Missing record | 404 | 404 | Pass |
| T15 | Invalid ID | 400 | 400 | Pass |
| T16 | Search | Title and reference match | Both found correct ID | Pass |
| T17 | Category | Matching records only | Library matched | Pass |
| T18 | Status filter | One resolved | One result | Pass |
| T19 | Priority filter | High only | Matched first ID | Pass |
| T20 | Statistics | Zero empty and 50% for one of two | Both rates and counts matched | Pass |
| T21 | Reload | Record stays visible | Title present after reload | Pass |
| T22 | Loading and error | Loading then retry | Both seen after delayed abort | Pass |
| T23 | Responsive | No overflow and mobile menu works | 390px dashboard fit and navigation opened registration | Pass |
| T24 | Delete dialog | Cancel keeps record and accept removes | Details stayed then list returned to eight | Pass |

## Findings

- An exact label lookup timed out on the status select. A named combobox lookup fixed it. PowerShell changed the loading ellipsis during an edit. A status role and partial text assertion fixed that failure. The complete browser rerun passed.
- The initial MongoDB launcher had two npm audit findings. Upgrading to 12.1.0 cleared both. Final npm audit reported zero vulnerabilities.
- Vite warned about the initial bundle. Lazy loading Dashboard split it into 338 and 445 kB chunks. Build and ESLint passed.
- Browser coverage uses Edge and isolated API forwarding. The local Vite URL returned 200 and the persistent API health check showed connected. Cross-browser rendering, full keyboard review and persistence across OS restarts remain unverified.

## Manual checks — Not Run by the applicant

Please test at localhost:5173 with fictional details. Create a complaint, copy its reference, refresh and search for it. Change priority, resolve with a note and reopen. Check the date and note clear. Cancel deletion, then confirm only on your own fictional record. Review the dashboard after each change. Check keyboard focus, narrow phone and tablet layouts and a second browser. Record results and any issues here. Inspect screenshots before sharing.