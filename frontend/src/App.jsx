import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  GraduationCap,
  LayoutDashboard,
  SquarePlus,
  ListChecks,
  Info,
  Menu,
} from "lucide-react";
import { lazy, Suspense } from "react";
const Dashboard = lazy(() => import("./pages/Dashboard"));
import List from "./pages/List";
import Editor from "./pages/Editor";
import Detail from "./pages/Detail";
import { useData } from "./services/api";
import { Wait } from "./components/Common";
const links = [
  ["/", "Dashboard", LayoutDashboard],
  ["/register", "Register Complaint", SquarePlus],
  ["/complaints", "All Complaints", ListChecks],
  ["/about", "About CampusFix", Info],
];
export default function App() {
  const [open, toggle] = useState(false);
  const { data, error } = useData("/options");
  const { key, state } = useLocation();
  const [message, notify] = useState("");
  useEffect(() => {
    toggle(false);
    window.scrollTo(0, 0);
    notify(state?.message);
    const timer = setTimeout(() => notify(""), 4500);
    return () => clearTimeout(timer);
  }, [key, state]);
  return (
    <>
      <aside>
        <div className="brand">
          <GraduationCap size={33} />
          CampusFix
          <button
            aria-label="Navigation"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            <Menu />
          </button>
        </div>
        <nav className={open ? "show" : ""}>
          {links.map(([path, label, Icon]) => (
            <NavLink key={path} to={path}>
              <Icon size={19} />
              {label}
            </NavLink>
          ))}
        </nav>
        <footer>Report. Track. Resolve.</footer>
      </aside>
      <main>
        {message && (
          <div className="toast" role="status">
            {message}
          </div>
        )}
        {!data ? (
          <Wait error={error} />
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <Suspense fallback={<Wait />}>
                  <Dashboard />
                </Suspense>
              }
            />
            <Route path="/complaints" element={<List {...data} />} />
            <Route path="/register" element={<Editor {...data} />} />
            <Route path="/complaints/:id" element={<Detail {...data} />} />
            <Route path="/complaints/:id/edit" element={<Editor {...data} />} />
            <Route
              path="/about"
              element={
                <section>
                  <h1>About CampusFix</h1>
                  <p>Report. Track. Resolve.</p>
                  <h2>One shared campus workspace</h2>
                  <p>
                    Register a facilities issue, keep its reference and search
                    All Complaints to follow progress. Open a record to change
                    its priority or leave a resolution note.
                  </p>
                  <p>
                    Anyone with access can read, edit and delete records. Use
                    fictional student details only.
                  </p>
                </section>
              }
            />
            <Route path="*" element={<p>Page not found.</p>} />
          </Routes>
        )}
      </main>
    </>
  );
}
