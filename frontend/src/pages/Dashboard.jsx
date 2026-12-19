import { Link } from "react-router-dom";
import {
  ClipboardList,
  Clock3,
  LoaderCircle,
  CircleCheck,
  Flag,
  ChartPie,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Header, Rows, Wait } from "../components/Common";
import { useData } from "../services/api";
const colors = ["#dc8709", "#3368ed", "#079878"];
const cards = [
  ["Total complaints", "total", ClipboardList, "#2359d6"],
  ["Pending", "pending", Clock3, colors[0]],
  ["In Progress", "inProgress", LoaderCircle, colors[1]],
  ["Resolved", "resolved", CircleCheck, colors[2]],
  ["High priority", "high", Flag, "#d34854"],
  ["Resolution rate", "rate", ChartPie, "#7850cf"],
];
export default function Dashboard() {
  const { data: d, error } = useData("/dashboard/stats");
  if (!d) return <Wait error={error} />;
  return (
    <>
      <Header
        title="Dashboard"
        subtitle="An overview of campus complaints and resolutions."
      />
      <div className="cards">
        {cards.map(([label, key, Icon, color]) => (
          <section key={key}>
            <Icon size={20} style={{ color, background: color + "14" }} />
            <strong>
              {d[key]}
              {key === "rate" ? "%" : ""}
            </strong>
            {label}
          </section>
        ))}
      </div>
      {d.total > 0 ? (
        <div className="charts">
          <section>
            <h2>Complaints by category</h2>
            <ResponsiveContainer width="100%" height={245}>
              <BarChart
                layout="vertical"
                data={d.category}
                margin={{ right: 25 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={137}
                  tickFormatter={(v) =>
                    v
                      .replace(" and Network", "")
                      .replace(" and Cleanliness", "")
                      .replace("Classroom Maintenance", "Classrooms")
                  }
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                />
                <Tooltip />
                <Bar
                  dataKey="count"
                  fill="#3869e8"
                  radius={4}
                  barSize={13}
                  label={{ position: "right", fontSize: 12 }}
                />
              </BarChart>
            </ResponsiveContainer>
          </section>
          <section>
            <h2>Status breakdown</h2>
            <div className="ring">
              <PieChart width={166} height={166}>
                <Pie
                  data={d.status}
                  dataKey="count"
                  innerRadius={56}
                  outerRadius={76}
                  isAnimationActive={false}
                >
                  {colors.map((color) => (
                    <Cell key={color} fill={color} />
                  ))}
                </Pie>
              </PieChart>
              <strong>{d.total}</strong>
            </div>
            {d.status.map(({ name, count }, i) => (
              <div className="legend" key={name}>
                <i style={{ background: colors[i] }} />
                {name}
                <b>{count}</b>
              </div>
            ))}
          </section>
        </div>
      ) : (
        <section className="empty">
          <h2>No complaints yet</h2>Register your first complaint to see
          category and status charts.
        </section>
      )}
      <section>
        <div className="actions">
          <h2>Recent complaints</h2>
          <Link to="/complaints">View all →</Link>
        </div>
        <Rows items={d.recent} />
      </section>
    </>
  );
}
