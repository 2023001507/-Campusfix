import { choices, limits } from "../models/Complaint.js";
export function fail(message, status = 400) {
  throw Object.assign(new Error(message), { publicStatus: status });
}
export function input(body, statusOnly = false) {
  const allowed = statusOnly
    ? ["status", "resolutionRemarks"]
    : [
        ...Object.keys(limits).filter((k) => k !== "resolutionRemarks"),
        "category",
        "priority",
      ];
  if (
    !body ||
    Array.isArray(body) ||
    !Object.keys(body).length ||
    typeof body !== "object"
  )
    fail("Provide a JSON object with editable fields.");
  for (const [key, value] of Object.entries(body)) {
    if (!allowed.includes(key) || typeof value !== "string")
      fail("Unexpected field or field type.");
    if (choices[key] && !choices[key].includes(value)) fail("Invalid " + key);
  }
  if (statusOnly && !body.status) fail("Choose a status.");
  return body;
}
export function filters(query) {
  const where = {};
  for (const [key, value] of Object.entries(query)) {
    if (typeof value !== "string" || value.length > 120) fail("Invalid query.");
    if (Object.hasOwn(choices, key) && choices[key].includes(value))
      where[key] = value;
    else if (key === "search") {
      const pattern = new RegExp(
        value.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i",
      );
      where.$or = [{ title: pattern }, { complaintId: pattern }];
    } else if (key !== "sort" || !["newest", "oldest"].includes(value))
      fail("Invalid filter or sort.");
  }
  return where;
}
