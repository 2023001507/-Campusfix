import mongoose from "mongoose";
import { randomUUID } from "node:crypto";
export const choices = {
  category: [
    "Wi-Fi and Network",
    "Classroom Maintenance",
    "Electrical",
    "Water Supply",
    "Hostel Facilities",
    "Sanitation and Cleanliness",
    "Library",
    "Other",
  ],
  priority: ["Low", "Medium", "High"],
  status: ["Pending", "In Progress", "Resolved"],
};
export const limits = {
  studentName: 80,
  studentId: 40,
  email: 254,
  title: 120,
  description: 2000,
  location: 120,
  resolutionRemarks: 1000,
};
const fields = {};
for (const [key, maxlength] of Object.entries(limits)) {
  fields[key] = {
    type: String,
    trim: true,
    required: key !== "resolutionRemarks",
    maxlength,
  };
}
fields.email.match = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
fields.resolutionRemarks.default = "";
for (const [key, values] of Object.entries(choices)) {
  fields[key] = { type: String, required: true, enum: values, index: true };
}
fields.status.default = "Pending";
const schema = new mongoose.Schema(
  {
    ...fields,
    complaintId: {
      type: String,
      unique: true,
      default: () =>
        "CF-" + randomUUID().slice(0, 13).replace("-", "").toUpperCase(),
    },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true, optimisticConcurrency: true },
);
schema.index({ createdAt: -1, _id: -1 });
export default mongoose.model("Complaint", schema);
