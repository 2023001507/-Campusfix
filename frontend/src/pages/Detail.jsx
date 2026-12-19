import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Header, Wait, Badge } from "../components/Common";
import { api, useData } from "../services/api";
export default function Detail(props) {
  const { id } = useParams();
  const { data, error } = useData("/complaints/" + id);
  return data ? <Record initial={data} {...props} /> : <Wait error={error} />;
}
function Record({ initial, choices, limits }) {
  const [d, set] = useState(initial),
    [status, choose] = useState(d.status),
    [remarks, note] = useState(d.resolutionRemarks),
    [busy, lock] = useState(false),
    [error, warn] = useState(""),
    [saved, mark] = useState(false);
  const navigate = useNavigate();
  const path = "/complaints/" + d._id;
  async function change(remove) {
    if (remove && !window.confirm("Delete " + d.complaintId + " permanently?"))
      return;
    lock(true);
    warn("");
    mark(false);
    try {
      if (remove) {
        await api.delete(path);
        navigate("/complaints", {
          replace: true,
          state: { message: "Complaint deleted" },
        });
      } else {
        set(
          await api.patch(path + "/status", {
            status,
            resolutionRemarks: remarks,
          }),
        );
        mark(true);
      }
    } catch (e) {
      warn(e.message);
    } finally {
      lock(false);
    }
  }
  return (
    <>
      <Header
        title={d.title}
        subtitle={d.complaintId}
        action={
          <Link className="primary" to={path + "/edit"}>
            Edit complaint
          </Link>
        }
      />
      <section>
        <div className="actions">
          <Badge value={d.status} />
          <Badge value={d.priority} />
        </div>
        <p style={{ whiteSpace: "pre-wrap" }}>{d.description}</p>
        <dl className="grid">
          {Object.entries({
            Category: d.category,
            Location: d.location,
            Student: d.studentName + " · " + d.studentId,
            Email: d.email,
            Created: d.createdAt,
            Updated: d.updatedAt,
            Resolved: d.resolvedAt,
          }).map(
            ([k, v]) =>
              v && (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>
                    {["Created", "Updated", "Resolved"].includes(k)
                      ? new Date(v).toLocaleString()
                      : v}
                  </dd>
                </div>
              ),
          )}
        </dl>
      </section>
      <section>
        <h2>Resolution</h2>
        <label>
          Status
          <select
            value={status}
            onChange={(e) => {
              choose(e.target.value);
              note(e.target.value === d.status ? d.resolutionRemarks : "");
              mark(false);
            }}
          >
            {choices.status.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Resolution remarks
          <textarea
            rows={3}
            maxLength={limits.resolutionRemarks}
            value={remarks}
            onChange={(e) => {
              note(e.target.value);
              mark(false);
            }}
          />
        </label>
        {saved && <p role="status">Status saved</p>}
        {error && <p role="alert">{error}</p>}
        <div className="actions">
          <button
            className="primary"
            disabled={busy}
            onClick={() => change(false)}
          >
            Update status
          </button>
          <button
            disabled={busy}
            className="danger"
            onClick={() => change(true)}
          >
            Delete complaint
          </button>
        </div>
      </section>
    </>
  );
}
