# Local API

Base URL `http://127.0.0.1:4000/api`. Send JSON with Content-Type application/json. Successful responses wrap the result in data. Use the returned 24-hex _id for :id.

| Method and path | Input | Result |
|---|---|---|
| GET /health | none | 200 connected true or 503 connected false |
| GET /options | none | 200 choices and length limits |
| POST /complaints | full registration below | 201 saved complaint |
| GET /complaints | optional search, category, priority, status, sort | 200 array, newest first by default |
| GET /complaints/:id | none | 200 complaint |
| PUT /complaints/:id | any nonempty subset of registration fields | 200 updated complaint |
| PATCH /complaints/:id/status | required status, optional resolutionRemarks | 200 updated complaint |
| DELETE /complaints/:id | none | 200 deleted reference |
| GET /dashboard/stats | none | 200 total, pending, inProgress, resolved, high, rate, status, category, recent |

Example POST /complaints

```json
{"studentName":"Demo Student","studentId":"D1","email":"demo@example.org","title":"Lamp out","description":"Desk light fails","category":"Library","location":"Reading room","priority":"High"}
```

Example requests and illustrative responses (record fields abbreviated)

```text
GET /health
{"data":{"connected":true}}

GET /complaints?search=lamp&category=Library&priority=High&status=Pending&sort=oldest
{"data":[{"_id":"0123456789abcdef01234567","complaintId":"CF-0123456789AB","title":"Lamp out","status":"Pending"}]}

PUT /complaints/0123456789abcdef01234567
{"priority":"Medium"}
{"data":{"priority":"Medium"}}

PATCH /complaints/0123456789abcdef01234567/status
{"status":"Resolved","resolutionRemarks":"Lamp replaced"}
{"data":{"status":"Resolved","resolvedAt":"2026-01-02T10:00:00.000Z","resolutionRemarks":"Lamp replaced"}}

DELETE /complaints/0123456789abcdef01234567
{"data":{"deleted":"CF-0123456789AB"}}
```

Search is literal and case insensitive. Filters combine with AND. Use sort newest or oldest. GET /options lists exact enum spellings. Reopen with Pending or In Progress to clear resolvedAt. Supply a new note or omit it to clear the previous resolution on transition.

Errors include 400 invalid fields, JSON or IDs, 404 missing route or record, 409 duplicate or concurrent update, 413 above 24 KB, 429 above 240 requests per minute per IP, 500 unexpected failure and 503 unavailable database. Example 404 body `{"error":"Complaint not found."}`. Health reports connectivity using data even on 503.