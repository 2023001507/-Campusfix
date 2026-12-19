import app from "./app.js";
import { connect, disconnect } from "./config/db.js";
import Complaint from "./models/Complaint.js";
const port = Number(process.env.PORT || 4000);
try {
  await connect();
  await Complaint.init();
  const server = app.listen(port, "127.0.0.1", () =>
    console.log("CampusFix API listening on " + port),
  );
  for (const signal of ["SIGTERM", "SIGINT"])
    process.once(signal, () => server.close(disconnect));
} catch {
  console.error(
    "Startup failed. Check MongoDB, download access and local ports.",
  );
  await disconnect();
  process.exitCode = 1;
}
