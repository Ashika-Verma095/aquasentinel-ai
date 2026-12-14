import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bell, ChevronDown,
  CloudRain, Compass, Droplets, ExternalLink, LayoutDashboard, MapPin,
  Menu, Navigation, Search, ShieldCheck, Siren, Waves, Wind, X
} from "lucide-react";

type Page = "Overview" | "Explore" | "Smart Routes" | "Alerts";

const navItems: { label: Page; icon: LucideIcon }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Explore", icon: Compass },
  { label: "Smart Routes", icon: Navigation },
  { label: "Alerts", icon: Bell },
];

function App() {
  const [page, setPage] = useState<Page>("Overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Waves size={23} strokeWidth={2.2} /></div>
          <div><div className="brand-name">AquaSentinel<span> AI</span></div><div className="brand-caption">URBAN FLOOD INTELLIGENCE</div></div>
          <button className="icon-button mobile-close" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={19}/></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${page === label ? "active" : ""}`} onClick={() => { setPage(label); setMobileNav(false); }}>
              <Icon size={18}/><span>{label}</span>{label === "Alerts" && <span className="nav-count">2</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-spacer"/>
        <div className="city-card">
          <div className="city-card-top"><span className="live-dot"/> SERVICE AREA</div>
          <div className="city-name">Bengaluru, India</div>
          <div className="city-sub">Karnataka · IST (UTC+5:30)</div>
          <div className="city-rule"/>
          <div className="coverage-row"><span>Coverage status</span><span className="coverage-value">Pilot area</span></div>
        </div>
        <div className="sidebar-footer"><div className="avatar">AS</div><div className="profile-copy"><strong>AquaSentinel</strong><span>Project workspace</span></div><ChevronDown size={15} className="muted-icon"/></div>
      </aside>

      {mobileNav && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileNav(false)}/>} 
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={20}/></button>
            <div className="breadcrumb">Workspace <span>/</span> <strong>{page}</strong></div>
          </div>
          <div className="topbar-right">
            <div className="system-status"><span className="status-dot"/> Systems operational</div>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18}/><i/></button>
            <div className="top-avatar">AS</div>
          </div>
        </header>

        <div className="page-content">
          {page === "Overview" && <Overview onNavigate={setPage} />}
          {page === "Explore" && <Explore query={query} setQuery={setQuery}/>} 
          {page === "Smart Routes" && <Routes />}
          {page === "Alerts" && <Alerts />}
          <footer className="page-footer"><span>© 2026 AquaSentinel AI</span><span>Decision-support prototype · Not an official emergency warning service</span></footer>
        </div>
      </main>
    </div>
  );
}

function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action && <div className="heading-action">{action}</div>}</div>;
}

function Overview({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <>
    <PageHeading eyebrow="MONDAY, 14 DECEMBER 2026" title="Bengaluru overview" description="A clear view of rainfall conditions, vulnerable locations and route awareness." action={<button className="button button-secondary" onClick={() => onNavigate("Explore")}><MapPin size={16}/> Explore locations</button>}/>
    <div className="notice notice-info"><div className="notice-icon"><ShieldCheck size={18}/></div><div><strong>Prototype data environment</strong><span>Live risk predictions are not connected yet. Values below are interface placeholders and must not be used for travel or emergency decisions.</span></div><span className="notice-tag">PREVIEW</span></div>
    <section className="metric-grid">
      <Metric icon={CloudRain} label="Rainfall · next 6 hours" value="—" note="Awaiting weather connection" tone="blue"/>
      <Metric icon={MapPin} label="Mapped vulnerable places" value="~200" note="Static inventory · not live incidents" tone="teal"/>
      <Metric icon={Activity} label="Verified active incidents" value="—" note="No live incident feed connected" tone="amber"/>
      <Metric icon={Bell} label="Your saved alerts" value="0" note="Alerts will appear here" tone="violet"/>
    </section>
    <section className="dashboard-grid">
      <div className="panel map-panel">
        <div className="panel-header"><div><h2>Bengaluru risk map</h2><p>Geographic overview · data connection pending</p></div><button className="text-button" onClick={() => onNavigate("Explore")}>Explore map <ExternalLink size={14}/></button></div>
        <div className="map-preview">
          <div className="map-grid-lines"/>
          <svg className="map-river" viewBox="0 0 700 390" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 280 C100 210 110 320 220 245 S340 100 420 170 S540 290 720 105" /><path d="M-20 292 C100 222 110 332 220 257 S340 112 420 182 S540 302 720 117"/></svg>
          <div className="map-road road-one"/><div className="map-road road-two"/><div className="map-road road-three"/>
          <div className="map-label label-center">BENGALURU</div><div className="map-label label-north">YELAHANKA</div><div className="map-label label-east">WHITEFIELD</div><div className="map-label label-south">ELECTRONIC CITY</div>
          <div className="map-pin pin-a"><span/></div><div className="map-pin pin-b"><span/></div><div className="map-pin pin-c"><span/></div>
          <div className="map-attribution">Illustrative map preview · not live GIS data</div>
          <div className="map-legend"><span><i className="legend-dot blue-dot"/> Area</span><span><i className="legend-dot gray-dot"/> Map preview</span></div>
        </div>
        <div className="map-bottom"><span><MapPin size={15}/> Bengaluru service area</span><span className="muted-text">Live map layers will be connected in a later phase</span></div>
      </div>
      <div className="right-stack">
        <div className="panel weather-panel">
          <div className="panel-header"><div><h2>Weather snapshot</h2><p>Forecast connection pending</p></div><div className="weather-icon"><CloudRain size={21}/></div></div>
          <div className="weather-empty"><div className="weather-value">—<small>°C</small></div><div><strong>Awaiting forecast</strong><span>Connect weather service to display current conditions.</span></div></div>
          <div className="weather-details"><div><Droplets size={16}/><span>Precipitation</span><strong>—</strong></div><div><Wind size={16}/><span>Wind speed</span><strong>—</strong></div></div>
        </div>
        <div className="panel readiness-panel">
          <div className="panel-header"><div><h2>Platform readiness</h2><p>Frontend development status</p></div><span className="soft-pill">IN PROGRESS</span></div>
          <div className="readiness-list"><Readiness label="Dashboard interface" status="Ready" good/><Readiness label="Bengaluru map layer" status="Pending"/><Readiness label="Weather integration" status="Pending"/><Readiness label="ML risk predictions" status="Planned"/></div>
          <button className="button button-light full-button" onClick={() => onNavigate("Smart Routes")}>Open route planner <Navigation size={15}/></button>
        </div>
      </div>
    </section>
    <section className="panel activity-panel">
      <div className="panel-header"><div><h2>Flood intelligence feed</h2><p>Verified incident updates will be listed here.</p></div><span className="soft-pill neutral-pill">NO LIVE FEED</span></div>
      <div className="empty-state"><div className="empty-icon"><Waves size={21}/></div><div><strong>No verified updates to display</strong><span>This does not mean that all roads or locations are flood-free.</span></div></div>
    </section>
  </>;
}

function Metric({ icon: Icon, label, value, note, tone }: { icon: LucideIcon; label: string; value: string; note: string; tone: string }) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><div className={`metric-icon ${tone}`}><Icon size={18}/></div></div><div className="metric-value">{value}</div><div className="metric-note">{note}</div></div>;
}
function Readiness({ label, status, good }: { label: string; status: string; good?: boolean }) {
  return <div className="readiness-item"><span className={`readiness-bullet ${good ? "good" : ""}`}/><span>{label}</span><strong className={good ? "ready-text" : ""}>{status}</strong></div>;
}
function Explore({ query, setQuery }: { query: string; setQuery: (value: string) => void }) {
  return <><PageHeading eyebrow="LOCATION INTELLIGENCE" title="Explore Bengaluru" description="Search mapped flood-vulnerable locations and inspect their geographic context."/><div className="panel explore-panel"><div className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by location, ward or area…" aria-label="Search locations"/><kbd>⌘ K</kbd></div><div className="empty-state explore-empty"><div className="empty-icon"><MapPin size={21}/></div><div><strong>Location search will be connected next</strong><span>The existing Bengaluru vulnerability inventory will populate this page after the data API is integrated.</span></div></div></div></>;
}
function Routes() {
  return <><PageHeading eyebrow="JOURNEY AWARENESS" title="Smart route planner" description="Compare journeys with location-specific flood exposure information."/><div className="route-layout"><div className="panel route-form"><h2>Plan your journey</h2><p className="panel-description">Choose your starting point and destination in Bengaluru.</p><label className="field-label">FROM</label><div className="field"><span className="origin-dot"/><input placeholder="Enter starting location"/></div><label className="field-label">TO</label><div className="field"><span className="destination-pin"><MapPin size={16}/></span><input placeholder="Enter destination"/></div><label className="field-label">TRAVEL MODE</label><div className="mode-select"><Navigation size={16}/> Driving <ChevronDown size={16}/></div><button className="button button-primary full-button" disabled>Compare routes <ArrowUpRight size={16}/></button><p className="disabled-note">Route comparison will be enabled after routing and risk APIs are connected.</p></div><div className="panel route-map"><div className="route-map-placeholder"><Compass size={34}/><strong>Route map preview</strong><span>Map and route alternatives will appear here.</span></div></div></div></>;
}
function Alerts() {
  return <><PageHeading eyebrow="PROACTIVE AWARENESS" title="Smart alerts" description="Set up location-based rainfall and flood-risk notifications." action={<button className="button button-primary" disabled><Bell size={16}/> Create alert</button>}/><div className="panel alerts-empty"><div className="empty-icon"><Bell size={21}/></div><h2>No alerts configured</h2><p>Your saved locations and alert thresholds will appear here once the alerts service is connected.</p><span className="soft-pill">ALERT ENGINE PLANNED</span></div></>;
}
export default App;