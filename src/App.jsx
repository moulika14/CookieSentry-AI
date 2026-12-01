import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, Shield, ShieldCheck, ShieldAlert, Cookie, Radar, Search,
  Bell, Settings, ChevronRight, ArrowUpRight, CircleDot, Clock3,
  Globe2, AlertTriangle, CheckCircle2, Fingerprint, Network,
  RefreshCw, Download, FileText, Menu, X, Zap, Maximize2,
  Minimize2, Info, ExternalLink
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, Tooltip
} from "recharts";
import "./App.css";

const nodes = [
  { id: "gateway", name: "Web Gateway", type: "Gateway", status: "healthy", x: 50, y: 48, detail: "Traffic routing and request inspection", ip: "192.168.1.10", risk: "Low" },
  { id: "cookies", name: "Cookie Layer", type: "Privacy", status: "warning", x: 25, y: 26, detail: "Cookie attributes and privacy exposure", ip: "192.168.1.24", risk: "Medium" },
  { id: "session", name: "Session Core", type: "Authentication", status: "critical", x: 76, y: 24, detail: "Authentication and session activity", ip: "192.168.1.42", risk: "High" },
  { id: "api", name: "API Node", type: "API", status: "healthy", x: 24, y: 76, detail: "Application API security", ip: "192.168.1.30", risk: "Low" },
  { id: "identity", name: "Identity Hub", type: "Identity", status: "healthy", x: 77, y: 75, detail: "Identity and access events", ip: "192.168.1.18", risk: "Low" }
];

const events = [
  { time: "14:32:08", title: "Multiple failed login attempts", detail: "5 unsuccessful attempts detected", level: "critical", source: "203.0.113.42", destination: "sessions" },
  { time: "14:32:14", title: "Successful authentication", detail: "Login succeeded after repeated failures", level: "warning", source: "203.0.113.42", destination: "sessions" },
  { time: "14:33:02", title: "New session established", detail: "Session created from an unfamiliar source", level: "warning", source: "203.0.113.42", destination: "sessions" },
  { time: "14:35:41", title: "Session activity observed", detail: "Unusual activity flagged for review", level: "critical", source: "203.0.113.42", destination: "sessions" }
];

const cookieData = [
  { name: "session_id", secure: true, httpOnly: true, sameSite: "Strict", purpose: "Session management", risk: "Low" },
  { name: "user_token", secure: true, httpOnly: false, sameSite: "None", purpose: "Authentication", risk: "High" },
  { name: "analytics_id", secure: false, httpOnly: false, sameSite: "Lax", purpose: "Analytics tracking", risk: "Medium" },
  { name: "preferences", secure: true, httpOnly: false, sameSite: "Lax", purpose: "User preferences", risk: "Low" }
];

const activityData = [
  { time: "09:00", events: 12 },
  { time: "10:00", events: 18 },
  { time: "11:00", events: 14 },
  { time: "12:00", events: 25 },
  { time: "13:00", events: 19 },
  { time: "14:00", events: 36 },
  { time: "15:00", events: 22 }
];

const initialReports = [
  { id: "INV-2026-041", title: "Suspicious session sequence", category: "Session investigation", severity: "Critical", time: "Today, 14:35", status: "Open", destination: "sessions" },
  { id: "INV-2026-040", title: "Cookie attribute exposure", category: "Cookie analysis", severity: "Medium", time: "Today, 13:12", status: "Review", destination: "cookies" },
  { id: "INV-2026-039", title: "Unusual authentication pattern", category: "Session investigation", severity: "High", time: "Today, 11:48", status: "Resolved", destination: "sessions" }
];

function StatusTag({ status, children }) {
  return <span className={`status-tag ${status.toLowerCase()}`}>{children || status}</span>;
}

function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

function Observatory({ selected, onSelect }) {
  return (
    <div className="observatory">
      <div className="orbit-label orbit-label-one">EXTERNAL NETWORK</div>
      <div className="orbit-label orbit-label-two">INTERNAL SYSTEMS</div>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="orbit orbit-four" />

      <div className="orbit-center">
        <div className="core-ring">
          <div className="core-inner"><Shield size={27} /></div>
        </div>
        <span>CORE</span>
        <small>SECURITY ENGINE</small>
      </div>

      <svg className="orbit-connections" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.map((node) => (
          <line key={node.id} x1="50" y1="48" x2={node.x} y2={node.y} />
        ))}
      </svg>

      {nodes.map((node) => (
        <button
          key={node.id}
          className={`orbit-node ${node.status} ${selected === node.id ? "selected" : ""}`}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          onClick={() => onSelect(node.id)}
          aria-label={`Select ${node.name}`}
          aria-pressed={selected === node.id}
          title={`Inspect ${node.name}`}
        >
          <span className="node-pulse" />
          <span className="node-dot" />
          <span className="node-label">{node.name}</span>
        </button>
      ))}

      <div className="observatory-bottom">
        <div className="observatory-legend">
          <span><i className="legend-dot healthy" /> Healthy</span>
          <span><i className="legend-dot warning" /> Warning</span>
          <span><i className="legend-dot critical" /> Critical</span>
        </div>
        <div className="observatory-coordinates">LAT 12.9716° N · LONG 77.5946° E</div>
      </div>
    </div>
  );
}

function Dashboard({ selectedNode, setSelectedNode, setPage, refreshKey, onRefresh }) {
  const selected = nodes.find((node) => node.id === selectedNode) || nodes[0];

  const investigate = (destination) => setPage(destination);

  return (
    <>
      <div className="page-intro">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> NETWORK OBSERVATORY / 01</div>
          <h1>The <span>Watchtower.</span></h1>
          <p>Monitor your digital universe. Investigate every signal.</p>
        </div>
        <div className="intro-actions">
          <StatusTag status="demo">DEMO ENVIRONMENT</StatusTag>
          <button className="icon-button" title="Refresh overview" aria-label="Refresh overview" onClick={onRefresh}>
            <RefreshCw size={16} className={refreshKey ? "refresh-icon" : ""} />
          </button>
        </div>
      </div>

      {refreshKey > 0 && (
        <div className="refresh-notice">
          <CheckCircle2 size={14} /> Demo overview refreshed · Sample data remains unchanged
        </div>
      )}

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-top"><span>MONITORED NODES</span><Network size={17} /></div>
          <div className="stat-value">05 <small>/ 05</small></div>
          <div className="stat-foot"><span className="mint-text"><CircleDot size={11} /> All connected</span></div>
        </div>
        <div className="stat-card">
          <div className="stat-top"><span>SECURITY ALERTS</span><ShieldAlert size={17} /></div>
          <div className="stat-value">03</div>
          <div className="stat-foot"><span className="red-text">02 critical signals</span><span>Demo data</span></div>
        </div>
        <div className="stat-card">
          <div className="stat-top"><span>COOKIE EXPOSURES</span><Cookie size={17} /></div>
          <div className="stat-value">02</div>
          <div className="stat-foot"><span className="amber-text">Requires review</span><span>4 cookies scanned</span></div>
        </div>
        <div className="stat-card">
          <div className="stat-top"><span>SESSION EVENTS</span><Activity size={17} /></div>
          <div className="stat-value">36</div>
          <div className="stat-foot"><span className="cyan-text">Activity peak</span><span>Sample timeline</span></div>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="panel observatory-panel">
          <div className="panel-header">
            <div><div className="panel-title">NETWORK OBSERVATORY</div><div className="panel-subtitle">Interactive system topology</div></div>
            <span className="live-indicator"><i /> SIMULATED</span>
          </div>
          <Observatory selected={selectedNode} onSelect={setSelectedNode} />
        </section>

        <section className="panel node-panel">
          <div className="panel-header">
            <div><div className="panel-title">NODE INTELLIGENCE</div><div className="panel-subtitle">Selected system details</div></div>
            <Radar size={18} className="muted-icon" />
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={selected.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="node-details">
              <div className="node-detail-icon"><Globe2 size={23} /></div>
              <h3>{selected.name}</h3>
              <p>{selected.detail}</p>
              <div className="detail-list">
                <div><span>NODE ID</span><strong>{selected.id.toUpperCase()}-01</strong></div>
                <div><span>CLASSIFICATION</span><strong>{selected.type}</strong></div>
                <div><span>NETWORK ADDRESS</span><strong>{selected.ip}</strong></div>
                <div><span>RISK LEVEL</span><StatusTag status={selected.status}>{selected.risk}</StatusTag></div>
              </div>
              <button className="text-button" onClick={() => investigate(selected.id === "cookies" ? "cookies" : selected.id === "session" ? "sessions" : "reports")}>
                Investigate node <ArrowUpRight size={15} />
              </button>
            </motion.div>
          </AnimatePresence>
        </section>
      </div>

      <div className="bottom-grid">
        <section className="panel chart-panel">
          <div className="panel-header">
            <div><div className="panel-title">NETWORK ACTIVITY</div><div className="panel-subtitle">Event volume · Sample hourly data</div></div>
            <span className="chart-period">TODAY <ChevronRight size={13} /></span>
          </div>
          <div className="chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#50E6FF" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#50E6FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" tick={{ fill: "#71829d", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#101A2C", border: "1px solid #26344A", borderRadius: 8, color: "#EAF3FF" }} />
                <Area type="monotone" dataKey="events" stroke="#50E6FF" strokeWidth={2} fill="url(#activityGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel alerts-panel">
          <div className="panel-header">
            <div><div className="panel-title">PRIORITY SIGNALS</div><div className="panel-subtitle">Select a signal to investigate</div></div>
            <button className="text-button compact" onClick={() => setPage("reports")}>View all <ArrowUpRight size={14} /></button>
          </div>
          <div className="signal-list">
            {events.slice(0, 3).map((event, i) => (
              <button className="signal-item" key={i} onClick={() => investigate(event.destination)}>
                <span className={`signal-icon ${event.level}`}><AlertTriangle size={15} /></span>
                <span className="signal-copy"><strong>{event.title}</strong><small>{event.time} · {event.source}</small></span>
                <ChevronRight size={15} className="signal-arrow" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function CookieAnalyzer() {
  const [selectedCookie, setSelectedCookie] = useState("user_token");
  const [filter, setFilter] = useState("All");
  const [scanned, setScanned] = useState(false);
  const [scanCount, setScanCount] = useState(0);

  const visible = useMemo(
    () => cookieData.filter((cookie) => filter === "All" || cookie.risk === filter),
    [filter]
  );

  const current = visible.find((cookie) => cookie.name === selectedCookie) || visible[0] || null;

  const runAnalysis = () => {
    setScanned(true);
    setScanCount((count) => count + 1);
    if (visible.length) setSelectedCookie(visible[0].name);
  };

  const findings = {
    High: {
      title: "High-risk configuration",
      message: "HttpOnly is disabled and SameSite is set to None. JavaScript may be able to access this cookie. Review whether cross-site usage is necessary and apply appropriate protections.",
      fix: "Enable HttpOnly where JavaScript access is not required. Confirm Secure is enabled and validate cross-site requirements."
    },
    Medium: {
      title: "Configuration needs review",
      message: "One or more protective attributes need attention. Confirm that the cookie is served over HTTPS and that its access requirements are appropriate.",
      fix: "Review the Secure and SameSite settings based on the cookie's purpose and application behavior."
    },
    Low: {
      title: "No major attribute issue detected",
      message: "The sample configuration has protective attributes enabled. Continue reviewing cookie scope, expiry, and purpose.",
      fix: "Maintain Secure and HttpOnly where applicable. Set an appropriate expiry and narrow the cookie path and domain."
    }
  };

  return (
    <>
      <SectionHeading eyebrow="PRIVACY INTELLIGENCE / 02" title="Cookie Analyzer" description="Inspect cookie attributes, identify privacy weaknesses, and understand exposure." action={<StatusTag status="demo">SAMPLE DATA</StatusTag>} />

      <div className="cookie-summary-grid">
        <div className="mini-stat"><Cookie /><div><strong>04</strong><span>Cookies identified</span></div></div>
        <div className="mini-stat"><ShieldCheck /><div><strong>02</strong><span>Secure configurations</span></div></div>
        <div className="mini-stat danger"><ShieldAlert /><div><strong>01</strong><span>High-risk cookie</span></div></div>
      </div>

      <section className="panel table-panel">
        <div className="panel-header table-toolbar">
          <div><div className="panel-title">COOKIE INVENTORY</div><div className="panel-subtitle">Select a cookie to inspect its configuration</div></div>
          <div className="toolbar-actions">
            <select aria-label="Filter cookies by risk" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All</option><option>High</option><option>Medium</option><option>Low</option>
            </select>
            <button className="primary-button" onClick={runAnalysis}><Search size={15} /> Run analysis</button>
          </div>
        </div>

        {scanned && (
          <div className="inline-notice">
            <CheckCircle2 size={15} /> Sample analysis completed · {visible.length} visible cookie(s) reviewed · Scan #{scanCount}
          </div>
        )}

        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>COOKIE NAME</th><th>SECURE</th><th>HTTPONLY</th><th>SAMESITE</th><th>RISK</th><th>DETAIL</th></tr>
            </thead>
            <tbody>
              {visible.map((cookie) => (
                <tr
                  key={cookie.name}
                  className={current?.name === cookie.name ? "selected-row" : ""}
                  onClick={() => setSelectedCookie(cookie.name)}
                  onKeyDown={(e) => e.key === "Enter" && setSelectedCookie(cookie.name)}
                  tabIndex={0}
                  aria-selected={current?.name === cookie.name}
                >
                  <td><strong className="cookie-name">{cookie.name}</strong><small>{cookie.purpose}</small></td>
                  <td><StatusTag status={cookie.secure ? "healthy" : "critical"}>{cookie.secure ? "Yes" : "No"}</StatusTag></td>
                  <td><StatusTag status={cookie.httpOnly ? "healthy" : "warning"}>{cookie.httpOnly ? "Yes" : "No"}</StatusTag></td>
                  <td><span className="mono">{cookie.sameSite}</span></td>
                  <td><StatusTag status={cookie.risk}>{cookie.risk}</StatusTag></td>
                  <td><ChevronRight size={15} /></td>
                </tr>
              ))}
              {visible.length === 0 && <tr><td colSpan="6" className="empty-state">No cookies match this filter.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {current && (
        <section className="panel cookie-detail">
          <div className="panel-header">
            <div><div className="panel-title">COOKIE INSPECTION</div><div className="panel-subtitle">Configuration details · {current.name}</div></div>
            <StatusTag status={current.risk}>{current.risk} risk</StatusTag>
          </div>
          <div className="cookie-detail-grid">
            <div className="cookie-attributes">
              <div><span>Secure</span><strong className={current.secure ? "mint-text" : "red-text"}>{current.secure ? "Enabled" : "Disabled"}</strong></div>
              <div><span>HttpOnly</span><strong className={current.httpOnly ? "mint-text" : "amber-text"}>{current.httpOnly ? "Enabled" : "Disabled"}</strong></div>
              <div><span>SameSite</span><strong>{current.sameSite}</strong></div>
              <div><span>Purpose</span><strong>{current.purpose}</strong></div>
            </div>
            <div className="finding-box">
              <div className="finding-heading"><AlertTriangle size={16} /> {findings[current.risk].title.toUpperCase()}</div>
              <p>{findings[current.risk].message}</p>
              <div className="fix-note"><strong>RECOMMENDED FIX</strong><p>{findings[current.risk].fix}</p></div>
              <small>Recommendations are illustrative and should be validated against application requirements.</small>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function SessionInvestigator() {
  const [expanded, setExpanded] = useState(0);

  return (
    <>
      <SectionHeading eyebrow="BEHAVIORAL INTELLIGENCE / 03" title="Session Investigator" description="Trace authentication patterns and investigate suspicious session behavior." action={<StatusTag status="demo">SIMULATED LOGS</StatusTag>} />

      <div className="session-summary">
        <div className="session-score panel">
          <div className="eyebrow">THREAT ASSESSMENT</div>
          <div className="score-value">HIGH</div>
          <StatusTag status="critical">Suspicious sequence</StatusTag>
          <p>Repeated failed attempts followed by successful authentication.</p>
        </div>
        <div className="session-metric panel"><span>FAILED LOGINS</span><strong>05</strong><small className="red-text">Repeated attempts</small></div>
        <div className="session-metric panel"><span>SUCCESSFUL LOGIN</span><strong>01</strong><small className="amber-text">After failures</small></div>
        <div className="session-metric panel"><span>FLAGGED EVENTS</span><strong>04</strong><small>Sample investigation</small></div>
      </div>

      <div className="investigation-grid">
        <section className="panel timeline-panel">
          <div className="panel-header">
            <div><div className="panel-title">EVENT TIMELINE</div><div className="panel-subtitle">Authentication sequence · Sample log</div></div>
            <Clock3 size={17} className="muted-icon" />
          </div>
          <div className="timeline">
            {events.map((event, index) => (
              <button
                className={`timeline-event ${expanded === index ? "active" : ""}`}
                key={index}
                onClick={() => setExpanded(index)}
                aria-expanded={expanded === index}
              >
                <span className={`timeline-marker ${event.level}`} />
                <span className="timeline-content">
                  <span className="timeline-time">{event.time}</span>
                  <strong>{event.title}</strong>
                  <small>{event.detail}</small>
                  {expanded === index && (
                    <span className="timeline-expanded">Source: {event.source} · Event {String(index + 1).padStart(2, "0")}</span>
                  )}
                </span>
                <ChevronRight size={15} />
              </button>
            ))}
          </div>
        </section>

        <section className="panel investigation-panel">
          <div className="panel-header">
            <div><div className="panel-title">AI INVESTIGATION NOTES</div><div className="panel-subtitle">Illustrative analysis</div></div>
            <Zap size={17} className="violet-text" />
          </div>
          <div className="ai-note">
            <div className="ai-note-icon"><Fingerprint size={21} /></div>
            <h3>Unusual authentication sequence detected</h3>
            <p>The sample event sequence shows repeated unsuccessful login attempts from the same source, followed by a successful login and subsequent unusual session activity.</p>
            <div className="recommendation">
              <strong>RECOMMENDED RESPONSE</strong>
              <ul>
                <li>Verify the successful login with the account owner.</li>
                <li>Review the session and revoke it if unauthorized.</li>
                <li>Check for related authentication events.</li>
                <li>Consider additional authentication controls.</li>
              </ul>
            </div>
            <small className="disclaimer">This is a demonstration explanation, not a live AI inference.</small>
          </div>
        </section>
      </div>
    </>
  );
}

function Reports({ onNavigate }) {
  const [activeReport, setActiveReport] = useState(initialReports[0]);

  return (
    <>
      <SectionHeading
        eyebrow="SECURITY CASE FILES / 04"
        title="Investigation Reports"
        description="Review findings from cookie analysis and session investigations."
        action={<button className="secondary-button" onClick={() => window.print()}><Download size={15} /> Export view</button>}
      />

      <div className="report-layout">
        <section className="panel report-list">
          <div className="panel-header">
            <div><div className="panel-title">CASE REGISTER</div><div className="panel-subtitle">{initialReports.length} sample investigations</div></div>
          </div>
          {initialReports.map((report) => (
            <button
              key={report.id}
              className={`report-row ${activeReport.id === report.id ? "active" : ""}`}
              onClick={() => setActiveReport(report)}
              aria-pressed={activeReport.id === report.id}
            >
              <span className={`report-severity ${report.severity.toLowerCase()}`} />
              <span className="report-row-content">
                <strong>{report.title}</strong>
                <small>{report.id} · {report.time}</small>
              </span>
              <ChevronRight size={15} />
            </button>
          ))}
        </section>

        <section className="panel report-detail">
          <div className="panel-header">
            <div><div className="panel-title">INVESTIGATION SUMMARY</div><div className="panel-subtitle">{activeReport.id}</div></div>
            <StatusTag status={activeReport.severity}>{activeReport.severity}</StatusTag>
          </div>
          <div className="report-document">
            <FileText size={25} className="cyan-text" />
            <h2>{activeReport.title}</h2>
            <p>{activeReport.category}</p>
            <div className="detail-list">
              <div><span>CASE REFERENCE</span><strong>{activeReport.id}</strong></div>
              <div><span>DETECTED</span><strong>{activeReport.time}</strong></div>
              <div><span>SEVERITY</span><strong>{activeReport.severity}</strong></div>
              <div><span>CASE STATUS</span><strong>{activeReport.status}</strong></div>
            </div>
            <div className="finding-box">
              <div className="finding-heading"><ShieldAlert size={16} /> FINDING OVERVIEW</div>
              <p>This is a demonstration report record. The final report will contain the analysis results, evidence, investigation explanation, and response recommendations returned by the connected backend.</p>
              <button className="text-button report-investigate" onClick={() => onNavigate(activeReport.destination)}>
                Open related investigation <ExternalLink size={14} />
              </button>
            </div>
            <small className="disclaimer">Sample records only · Not generated from live monitoring.</small>
          </div>
        </section>
      </div>
    </>
  );
}

export default function App() {
  const [page, setPage] = useState("overview");
  const [selectedNode, setSelectedNode] = useState("session");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const navigation = [
    { id: "overview", label: "Overview", icon: Radar },
    { id: "cookies", label: "Cookie Analyzer", icon: Cookie },
    { id: "sessions", label: "Session Investigator", icon: Fingerprint },
    { id: "reports", label: "Investigation Reports", icon: FileText }
  ];

  const pageTitles = {
    overview: "Overview",
    cookies: "Cookie Analyzer",
    sessions: "Session Investigator",
    reports: "Investigation Reports"
  };

  const navigate = (destination) => {
    setPage(destination);
    setSidebarOpen(false);
    setNotificationsOpen(false);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setFullscreen(true);
      } else {
        await document.exitFullscreen();
        setFullscreen(false);
      }
    } catch {
      setFullscreen(Boolean(document.fullscreenElement));
    }
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Shield size={21} /></div>
          <div>
            <strong>COOKIE<span>SENTRY</span></strong>
            <small>CYBER INTELLIGENCE SYSTEM</small>
          </div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><X size={19} /></button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button key={id} className={page === id ? "nav-item active" : "nav-item"} onClick={() => navigate(id)} aria-current={page === id ? "page" : undefined}>
              <Icon size={18} /><span>{label}</span>{page === id && <span className="nav-active-line" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-card">
            <div className="system-card-top"><span className="system-dot" /> SYSTEM STATUS</div>
            <strong>Observatory active</strong>
            <small>Demo environment · v1.0</small>
          </div>
          <div className="profile">
            <div className="profile-avatar">CS</div>
            <div><strong>Security Analyst</strong><small>Local workspace</small></div>
            <Settings size={16} />
          </div>
        </div>
      </aside>

      {sidebarOpen && <button className="sidebar-overlay" onClick={() => setSidebarOpen(false)} aria-label="Close navigation overlay" />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <span className="breadcrumb">WORKSPACE</span>
            <ChevronRight size={14} />
            <strong>{pageTitles[page]}</strong>
          </div>

          <div className="topbar-right">
            <span className="environment-label"><i /> DEMO MODE</span>

            <div className="notification-wrap">
              <button
                className={`icon-button notification-button ${notificationsOpen ? "active" : ""}`}
                title="Notifications"
                aria-label="Toggle notifications"
                aria-expanded={notificationsOpen}
                onClick={() => setNotificationsOpen((open) => !open)}
              >
                <Bell size={17} /><i />
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div className="notification-popover" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                    <div className="notification-heading">
                      <strong>Security notifications</strong>
                      <span>DEMO</span>
                    </div>
                    <button onClick={() => navigate("sessions")}>
                      <span className="notification-dot critical" />
                      <span><strong>Suspicious session sequence</strong><small>Repeated login failures · 14:35</small></span>
                      <ChevronRight size={14} />
                    </button>
                    <button onClick={() => navigate("cookies")}>
                      <span className="notification-dot warning" />
                      <span><strong>Cookie exposure detected</strong><small>Attribute review required · 13:12</small></span>
                      <ChevronRight size={14} />
                    </button>
                    <p>Notifications use sample investigation data.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {page === "overview" && (
              <button className="icon-button fullscreen-button" title={fullscreen ? "Exit fullscreen" : "Enter fullscreen"} aria-label="Toggle fullscreen" onClick={toggleFullscreen}>
                {fullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </button>
            )}
            <div className="top-avatar">CS</div>
          </div>
        </header>

        <div className="content-area">
          <AnimatePresence mode="wait">
            <motion.div key={page} className="page-content" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
              {page === "overview" && (
                <Dashboard
                  selectedNode={selectedNode}
                  setSelectedNode={setSelectedNode}
                  setPage={navigate}
                  refreshKey={refreshKey}
                  onRefresh={() => setRefreshKey((key) => key + 1)}
                />
              )}
              {page === "cookies" && <CookieAnalyzer />}
              {page === "sessions" && <SessionInvestigator />}
              {page === "reports" && <Reports onNavigate={navigate} />}
            </motion.div>
          </AnimatePresence>

          <footer className="app-footer">
            <span>COOKIE SENTRY AI <span className="footer-divider">/</span> CYBER INTELLIGENCE SYSTEM</span>
            <span>DEMO DATA · NOT LIVE MONITORING</span>
          </footer>
        </div>
      </main>
    </div>
  );
}