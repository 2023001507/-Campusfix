import { Link } from "react-router-dom";
import { ArrowUpRight, Plus } from "lucide-react";
export function Header({ title, subtitle, action }) {
  return (
    <header>
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action ?? (
        <Link className="primary" to="/register">
          <Plus size={18} />
          Register Complaint
        </Link>
      )}
    </header>
  );
}
export function Wait({ error }) {
  return error ? (
    <p role="alert">
      {error} <button onClick={() => location.reload()}>Retry</button>
    </p>
  ) : (
    <p role="status">Loading…</p>
  );
}
export function Badge({ value }) {
  return <span className={"badge " + value.split(" ")[0]}>{value}</span>;
}
export const date = (value) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export function Rows({ items }) {
  if (!items.length) return <p className="empty">No complaints to show.</p>;
  return items.map((d) => (
    <Link className="row" key={d._id} to={"/complaints/" + d._id}>
      <div>
        <small>
          {d.complaintId} · {date(d.createdAt)}
        </small>
        <strong>{d.title}</strong>
      </div>
      <div>
        {d.category}
        <small>{d.location}</small>
      </div>
      <Badge value={d.priority} />
      <Badge value={d.status} />
      <ArrowUpRight size={18} aria-label="View details" />
    </Link>
  ));
}
