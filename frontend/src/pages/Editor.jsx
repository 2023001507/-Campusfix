import { useNavigate, useParams, Link } from "react-router-dom";
import { useState } from "react";
import { api, useData } from "../services/api";
import { Header, Wait } from "../components/Common";
const labels = {
  studentName: "Student name",
  studentId: "Student ID",
  email: "Email address",
  title: "Complaint title",
  category: "Category",
  location: "Campus location",
  priority: "Priority",
  description: "Description",
};
export default function Editor(props) {
  const { id } = useParams();
  return id ? <Edit id={id} {...props} /> : <Form {...props} />;
}
function Edit({ id, ...props }) {
  const { data, error } = useData("/complaints/" + id);
  return data ? <Form record={data} {...props} /> : <Wait error={error} />;
}
function Form({ record = {}, choices, limits }) {
  const navigate = useNavigate();
  const [busy, set] = useState(false),
    [error, warn] = useState("");
  const editing = !!record._id;
  async function save(e) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    if (Object.values(fields).some((v) => !v.trim()))
      return warn("Complete every field.");
    set(true);
    try {
      const saved = await (editing
        ? api.put("/complaints/" + record._id, fields)
        : api.post("/complaints", fields));
      navigate("/complaints/" + saved._id, {
        state: {
          message: editing
            ? "Changes saved"
            : "Registered " + saved.complaintId,
        },
      });
    } catch (e) {
      warn(e.message);
      set(false);
    }
  }
  return (
    <>
      <Header
        title={editing ? "Edit complaint" : "Register Complaint"}
        subtitle="All fields are required. Use fictional student details only."
        action={false}
      />
      <section>
        <form className="grid" onSubmit={save}>
          {Object.entries(labels).map(([name, label]) => {
            const attrs = {
              name,
              required: true,
              defaultValue:
                record[name] ?? (name === "priority" ? "Medium" : ""),
              maxLength: limits[name],
            };
            return (
              <label
                key={name}
                className={
                  ["description", "title"].includes(name) ? "wide" : ""
                }
              >
                {label}
                {choices[name] ? (
                  <select {...attrs}>
                    <option disabled value="">
                      Select {label}
                    </option>
                    {choices[name].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                ) : name === "description" ? (
                  <textarea rows={5} {...attrs} />
                ) : (
                  <input
                    {...attrs}
                    type={name === "email" ? "email" : "text"}
                    pattern={
                      name === "email" ? ".+@[^ @]+[.][^ @]+" : undefined
                    }
                  />
                )}
              </label>
            );
          })}
          {error && <p role="alert">{error}</p>}
          <div className="actions wide">
            <button className="primary" disabled={busy}>
              {busy ? "Saving…" : editing ? "Save changes" : "Submit complaint"}
            </button>
            <Link to={editing ? "/complaints/" + record._id : "/complaints"}>
              Cancel
            </Link>
          </div>
        </form>
      </section>
    </>
  );
}
