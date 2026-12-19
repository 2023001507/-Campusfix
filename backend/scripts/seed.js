import { connect, disconnect } from "../config/db.js";
import Complaint, { choices } from "../models/Complaint.js";
const titles = [
  "Network drops during lectures",
  "Projector screen jammed",
  "Flickering corridor lights",
  "Drinking fountain leaking",
  "Window latch broken",
  "Waste bins overflowing",
  "Reading lamps out",
  "Bicycle rack loose",
];
const locations = [
  "Lab 2",
  "Room B14",
  "North wing",
  "Sports hall",
  "Maple Hall",
  "Food court",
  "Reading room",
  "East gate",
];
try {
  await connect();
  await Complaint.insertMany(
    titles.map((title, i) => {
      const status = choices.status[i % 3];
      return {
        title,
        location: locations[i],
        description:
          title +
          " at " +
          locations[i] +
          ". Please inspect during campus hours.",
        studentName: "Demo Student " + i,
        studentId: "DEMO-" + i,
        email: "demo" + i + "@example.org",
        category: choices.category[i],
        priority: choices.priority[(i * 2 + Math.floor(i / 3)) % 3],
        status,
        resolvedAt: status === "Resolved" ? new Date() : null,
        resolutionRemarks: status === "Resolved" ? "Repair verified." : "",
      };
    }),
  );
  console.log("Added eight fictional complaints.");
} finally {
  await disconnect();
}
