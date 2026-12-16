import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  Bookmark,
  Compass,
  GitCompareArrows,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  MessageSquareText,
  Network,
  Search,
  Settings,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Toaster } from "sonner";
import { DEMO_DATA_NOTICE } from "@scholarmesh/shared-config";
import Pages from "./pages";

const links = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/profile", label: "My profile", icon: UserRound },
  { to: "/eligibility", label: "Eligibility", icon: ShieldCheck },
  { to: "/compare", label: "Compare", icon: GitCompareArrows },
  { to: "/planner", label: "Planner", icon: ListChecks },
  { to: "/network", label: "Agent network", icon: Network },
  { to: "/assistant", label: "Assistant", icon: MessageSquareText },
  { to: "/settings", label: "Settings", icon: Settings },
];

function Shell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const title = useMemo(
    () =>
      links.find((item) => item.to === location.pathname)?.label ??
      "Opportunity",
    [location.pathname],
  );

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <Link
          to="/"
          className="brand-lockup"
          onClick={() => setSidebarOpen(false)}
        >
          <span className="brand-mark">
            <GraduationCap size={21} />
          </span>
          <span>
            <strong>ScholarMesh</strong>
            <small>Education, connected</small>
          </span>
        </Link>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `nav-item ${isActive ? "nav-active" : ""}`
              }
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {label === "Assistant" && <span className="nav-indicator" />}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="privacy-card">
            <span className="privacy-icon">
              <ShieldCheck size={16} />
            </span>
            <div>
              <strong>Private by default</strong>
              <p>Your profile stays in this browser.</p>
            </div>
          </div>
          <div className="user-chip">
            <span className="avatar">S</span>
            <span>
              <b>Student workspace</b>
              <small>Local demo</small>
            </span>
            <Bell size={16} />
          </div>
        </div>
      </aside>
      {sidebarOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <main className="main-column">
        <header className="topbar">
          <button
            className="mobile-menu"
            aria-label="Open navigation"
            onClick={() => setSidebarOpen(true)}
          >
            <span>☰</span>
          </button>
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>{title}</strong>
          </div>
          <div className="topbar-actions">
            <Link className="topbar-search" to="/explore">
              <Search size={16} />
              <span>Search opportunities</span>
              <kbd>⌘ K</kbd>
            </Link>
            <Link
              className="icon-button"
              aria-label="Open profile"
              to="/profile"
            >
              <UserRound size={18} />
            </Link>
          </div>
        </header>
        <div className="demo-banner" role="note">
          <span className="demo-dot" />
          {DEMO_DATA_NOTICE}
        </div>
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Pages.Home />} />
            <Route path="/explore" element={<Pages.Explore />} />
            <Route path="/profile" element={<Pages.Profile />} />
            <Route path="/opportunity/:id" element={<Pages.Opportunity />} />
            <Route path="/eligibility" element={<Pages.Eligibility />} />
            <Route path="/compare" element={<Pages.Compare />} />
            <Route path="/planner" element={<Pages.Planner />} />
            <Route path="/network" element={<Pages.Network />} />
            <Route path="/assistant" element={<Pages.Assistant />} />
            <Route path="/settings" element={<Pages.Settings />} />
          </Routes>
        </div>
        <footer className="footer">
          <span>ScholarMesh · local-first demo</span>
          <span>Research prototype · no real funding claims</span>
          <Link to="/settings">
            Privacy & settings <ArrowUpRight size={13} />
          </Link>
        </footer>
      </main>
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Shell />
    </BrowserRouter>
  );
}
