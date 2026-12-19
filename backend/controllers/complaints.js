import Complaint, { choices, limits } from "../models/Complaint.js";
import { input, filters, fail } from "../validators/input.js";
export async function record(req) {
  const { id } = req.params;
  if (!/^[a-f\d]{24}$/i.test(id)) fail("Invalid document ID.");
  const doc = await Complaint.findById(id);
  if (!doc) fail("Complaint not found.", 404);
  return doc;
}
export const create = (req) => Complaint.create(input(req.body));
export function list(req) {
  const direction = req.query.sort === "oldest" ? 1 : -1;
  return Complaint.find(filters(req.query)).sort({
    createdAt: direction,
    _id: direction,
  });
}
export async function edit(req) {
  const doc = await record(req);
  return doc.set(input(req.body)).save();
}
export async function updateStatus(req) {
  const doc = await record(req);
  const { status, resolutionRemarks } = input(req.body, true);
  if (status === "Resolved") doc.resolvedAt ??= new Date();
  else doc.resolvedAt = null;
  doc.resolutionRemarks =
    resolutionRemarks ?? (doc.status === status ? doc.resolutionRemarks : "");
  doc.status = status;
  return doc.save();
}
export async function remove(req) {
  const doc = await record(req);
  await doc.deleteOne();
  return { deleted: doc.complaintId };
}
export const options = () => ({ choices, limits });
export async function stats() {
  const counts = (key) => [{ $group: { _id: "$" + key, count: { $sum: 1 } } }];
  const [result] = await Complaint.aggregate([
    { $sort: { createdAt: -1, _id: -1 } },
    {
      $facet: {
        recent: [{ $limit: 5 }],
        category: counts("category"),
        status: counts("status"),
        priority: counts("priority"),
      },
    },
  ]);
  const distribution = (key) =>
    choices[key].map((name) => ({
      name,
      count: result[key].find((row) => row._id === name)?.count ?? 0,
    }));
  const status = distribution("status");
  const total = status.reduce((sum, row) => sum + row.count, 0);
  const count = (name) => status.find((row) => row.name === name).count;
  return {
    total,
    pending: count("Pending"),
    inProgress: count("In Progress"),
    resolved: count("Resolved"),
    high: result.priority.find((row) => row._id === "High")?.count ?? 0,
    rate: total ? Math.round((100 * count("Resolved")) / total) : 0,
    status,
    category: distribution("category"),
    recent: result.recent,
  };
}
