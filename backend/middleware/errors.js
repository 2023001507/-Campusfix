export function errors(err, req, res, next) {
  if (res.headersSent) return next(err);
  const reply = (code, error) => res.status(code).json({ error });
  if (err.publicStatus) return reply(err.publicStatus, err.message);
  if (err.name === "ValidationError")
    return reply(
      400,
      "Check these fields: " + Object.keys(err.errors).join(", "),
    );
  if (err.code === 11000 || err.name === "VersionError")
    return reply(409, "Conflict. Refresh and try again.");
  if (err.status === 413) return reply(413, "Request too large.");
  if (err.status >= 400 && err.status < 500)
    return reply(400, "Invalid request body.");
  if (/Network|ServerSelection|Timeout/.test(err.name))
    return reply(503, "Database unavailable.");
  return reply(500, "Unexpected server error.");
}
