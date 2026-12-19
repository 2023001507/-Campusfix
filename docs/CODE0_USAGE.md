# Code0 activity log

**Pending — zero confirmed activities.** Install [Frigga Code0](https://marketplace.visualstudio.com/items?itemName=frigga.code0) in VS Code. Do 3–5 real reviews. Each prompt below is a suggestion from Codex. Paste it yourself, inspect the reply, test any change and record what actually happened. Keep Blackbox AI or Codex help separate. Remove private information from evidence. Summarize confirmed tasks and your experience in README before submission.

## Activity 1 — Schema and input (pending)

Files to review — backend/models/Complaint.js, backend/validators/input.js

Suggested prompt

> Review required fields, enum checks, ID uniqueness and update restrictions. Which invalid inputs could still pass?

Independent check — Run npm test. Check missing fields, duplicate prevention and attempts to set status through PUT.

Record your actual work below.

| Field | Your notes |
|---|---|
| Development task | |
| Files involved | |
| Actual Code0 prompt | |
| Actual Code0 assistance | |
| Independently verified changes | |
| Verification method | |
| Final outcome | |
| Evidence or screenshot reference | |

## Activity 2 — API and errors (pending)

Files to review — backend/routes/api.js, backend/controllers/complaints.js, backend/middleware/errors.js

Suggested prompt

> Trace invalid IDs, missing records and reopened complaints. Which responses or stored fields could be wrong?

Independent check — Run npm test and compare 400 and 404 responses. Check resolvedAt before and after reopening.

Record your actual work below.

| Field | Your notes |
|---|---|
| Development task | |
| Files involved | |
| Actual Code0 prompt | |
| Actual Code0 assistance | |
| Independently verified changes | |
| Verification method | |
| Final outcome | |
| Evidence or screenshot reference | |

## Activity 3 — React forms (pending)

Files to review — frontend/src/pages/Editor.jsx, frontend/src/pages/Detail.jsx

Suggested prompt

> Review Editor.jsx and Detail.jsx for validation gaps and lost edits. How can I reproduce each issue?

Independent check — Try a blank title and invalid email, then save a valid edit, refresh and reopen.

Record your actual work below.

| Field | Your notes |
|---|---|
| Development task | |
| Files involved | |
| Actual Code0 prompt | |
| Actual Code0 assistance | |
| Independently verified changes | |
| Verification method | |
| Final outcome | |
| Evidence or screenshot reference | |

## Activity 4 — Browser debugging (pending)

Files to review — backend/tests/browser.js, frontend/src/components/Common.jsx

Suggested prompt

> Review backend/tests/browser.js and Common.jsx for fragile text selectors and timing assumptions. How would you verify a fix?

Independent check — Compare the loading and retry assertions with the rendered markup. Rebuild and run node backend/tests/browser.js twice.

Record your actual work below.

| Field | Your notes |
|---|---|
| Development task | |
| Files involved | |
| Actual Code0 prompt | |
| Actual Code0 assistance | |
| Independently verified changes | |
| Verification method | |
| Final outcome | |
| Evidence or screenshot reference | |

## Activity 5 — Coverage and quality (pending)

Files to review — backend/tests/api.test.js, backend/tests/browser.js, backend/controllers/complaints.js

Suggested prompt

> Which important cases are missing? Suggest one focused regression test for status transitions or combined filters and explain what it proves.

Independent check — Review the assertion independently. Run npm test, npm run lint and npm run build. Check that tests use only isolated databases.

Record your actual work below.

| Field | Your notes |
|---|---|
| Development task | |
| Files involved | |
| Actual Code0 prompt | |
| Actual Code0 assistance | |
| Independently verified changes | |
| Verification method | |
| Final outcome | |
| Evidence or screenshot reference | |