# Demo boundaries

- Shared workspace without login, roles or record ownership. Anyone reaching the API can read student fields, edit and permanently delete records. Use fictional data only. Keep both services local.
- Search scans titles and references and returns all matches. Add pagination and dedicated search indexes before scaling. Dashboard refreshes on navigation or reload. No live updates.
- Status changes keep only the current note and resolution time. No audit trail, attachments, messaging, email or backups. A stale browser can overwrite a more recent edit.
- Local MongoDB needs disk space and an initial binary download. Only one process can use its persistent directory at once. Stop development before seeding. The API exits on initial connection failure.
- Add authentication, access checks, audit history, backups, monitoring and an accessibility review before considering a real campus rollout.