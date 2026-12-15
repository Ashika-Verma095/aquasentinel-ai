
import { useEffect, useState } from "react";
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, CarFront,
  ChevronDown, ChevronLeft, ChevronRight, CloudDrizzle, Compass,
  ExternalLink, MapPin, Menu, Navigation, PhoneCall, ShieldAlert,
  ShieldCheck, Waves, X
} from "lucide-react";

import { fetchAllFloodLocations } from "./services/inventory";
import type { FloodLocation } from "./services/inventory";
import FloodMap from "./components/FloodMap";

const slides = [
  {
    eyebrow: "SCENARIO EXPLORATION",
    line1: "See how",
    line2: "conditions",
    line3: "can change",
    accent: "the picture.",
    copy: "Select a Bengaluru destination to see forecast times and rainfall context, separately from verified flood reports.",
    caption: "Urban water and landscape · Illustrative visual"
  },
  {
    eyebrow: "LOCAL FLOOD CONTEXT",
    line1: "Understand",
    line2: "the places",
    line3: "that need",
    accent: "attention.",
    copy: "Explore mapped vulnerability locations and keep historical exposure separate from current incident reports.",
    caption: "Bengaluru urban landscape · Illustrative visual"
  },
  {
    eyebrow: "ROUTE AWARENESS",
    line1: "Plan ahead",
    line2: "with a little",
    line3: "more local",
    accent: "context.",
    copy: "Compare journey options with available weather and verified incident information.",
    caption: "Urban roads and waterways · Illustrative visual"
  },
  {
    eyebrow: "WEATHER INTELLIGENCE",
    line1: "Rainfall is",
    line2: "one part of",
    line3: "the bigger",
    accent: "picture.",
    copy: "Bring forecast context together with location history, terrain and infrastructure information.",
    caption: "Monsoon conditions · Illustrative visual"
  },
  {
    eyebrow: "DECISION SUPPORT",
    line1: "Make room",
    line2: "for better",
    line3: "informed",
    accent: "decisions.",
    copy: "A clearer view of potential flood exposure can help people ask better questions before travelling.",
    caption: "Flood resilience · Illustrative visual"
  }
];

function FloodIllustration() {
  return (
    <svg
      viewBox="0 0 760 490"
      role="img"
      aria-label="Illustration of an urban neighbourhood beside floodwater"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#cfe8e8" />
          <stop offset="1" stopColor="#f4f0df" />
        </linearGradient>
        <linearGradient id="water" x2="0" y2="1">
          <stop stopColor="#8dbbb0" />
          <stop offset="1" stopColor="#4e8980" />
        </linearGradient>
        <linearGradient id="land" x2="0" y2="1">
          <stop stopColor="#779a76" />
          <stop offset="1" stopColor="#405f4e" />
        </linearGradient>
      </defs>
      <rect width="760" height="490" fill="url(#sky)" />
      <circle cx="590" cy="90" r="48" fill="#fff9df" opacity=".65" />
      <path d="M0 240 Q120 190 240 230 T480 210 T760 220 V490 H0Z" fill="#759778" />
      <path d="M0 285 Q150 250 280 280 T520 260 T760 280 V490 H0Z" fill="url(#land)" />
      <g fill="#315d49">
        <circle cx="65" cy="220" r="56" />
        <circle cx="115" cy="215" r="44" />
        <circle cx="680" cy="205" r="68" />
        <circle cx="730" cy="235" r="58" />
        <circle cx="540" cy="218" r="36" />
      </g>
      <g fill="#e9e5d5" stroke="#a7a99a" strokeWidth="3">
        <path d="M255 190 350 130 450 190 V330 H255Z" />
        <path d="M365 215 445 165 520 215 V340 H365Z" fill="#e6e4d9" />
        <path d="M90 250 150 210 210 250 V335 H90Z" fill="#d9d7c9" />
      </g>
      <g fill="#8e9c98">
        <rect x="280" y="220" width="22" height="32" />
        <rect x="322" y="220" width="22" height="32" />
        <rect x="390" y="245" width="24" height="34" />
        <rect x="438" y="245" width="24" height="34" />
        <rect x="115" y="272" width="20" height="26" />
        <rect x="165" y="272" width="20" height="26" />
      </g>
      <path d="M0 340 Q100 305 190 345 T370 350 T560 330 T760 355 V490 H0Z" fill="url(#water)" />
      <path d="M0 370 Q140 340 250 380 T470 370 T760 385" fill="none" stroke="#c4e0d3" strokeWidth="5" opacity=".7" />
      <path d="M0 420 Q130 395 260 425 T500 420 T760 435" fill="none" stroke="#c4e0d3" strokeWidth="3" opacity=".5" />
      <g fill="#456f55">
        <circle cx="40" cy="325" r="32" />
        <circle cx="80" cy="315" r="24" />
        <circle cx="625" cy="315" r="34" />
        <circle cx="690" cy="320" r="40" />
      </g>
      <path d="M0 465 Q180 435 330 465 T760 455 V490 H0Z" fill="#3c756d" opacity=".65" />
    </svg>
  );
}

export default function App() {
  const [slide, setSlide] = useState(2);
  const [page, setPage] = useState<"home" | "explore">("home");
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedMapLocationId, setSelectedMapLocationId] = useState("");
  const [dark, setDark] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [expanded, setExpanded] = useState(0);
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  const [locations, setLocations] = useState<FloodLocation[]>([]);
  const [inventoryLoading, setInventoryLoading] = useState(true);
  const [inventoryError, setInventoryError] = useState("");

  const active = slides[slide];

  // Fetch the Bengaluru inventory from the backend.
  useEffect(() => {
    let cancelled = false;

    async function loadInventory() {
      try {
        setInventoryLoading(true);
        setInventoryError("");

        const data = await fetchAllFloodLocations();

        if (!cancelled) {
          setLocations(data);
        }
      } catch (error) {
        if (!cancelled) {
          setInventoryError(
            error instanceof Error
              ? error.message
              : "Unable to load location inventory."
          );
        }
      } finally {
        if (!cancelled) {
          setInventoryLoading(false);
        }
      }
    }

    loadInventory();

    return () => {
      cancelled = true;
    };
  }, []);

  // Search by location name, area or vulnerability category.
  const filteredLocations = locations.filter((location) => {
    const query = locationSearch.trim().toLowerCase();

    if (!query) return true;

    return (
      location.name.toLowerCase().includes(query) ||
      location.area.toLowerCase().includes(query) ||
      location.vulnerability_type.toLowerCase().includes(query)
    );
  });

  const selectedDestination = locations.find(
    (location) => location.id === destination
  );

  const selectedMapLocation = filteredLocations.find(
    (location) => location.id === selectedMapLocationId
  );

  const lowLyingCount = locations.filter((location) =>
    location.vulnerability_type.toLowerCase().includes("low-lying")
  ).length;

  const floodProneCount = locations.filter((location) =>
    location.vulnerability_type.toLowerCase().includes("flood-prone")
  ).length;

  const scrollTo = (id: string) => {
    if (page !== "home") setPage("home");
    setMobileMenu(false);

    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth"
      });
    }, 50);
  };

  const openExplore = () => {
    setPage("explore");
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setPage("home");
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={dark ? "site dark" : "site"}>
      <header className="site-header">
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            goHome();
          }}
          aria-label="AquaSentinel AI home"
        >
          <span className="logo-mark"><Waves size={23} /></span>
          <span className="wordmark-copy">
            <strong>AquaSentinel</strong>
            <small>URBAN FLOOD INTELLIGENCE</small>
          </span>
        </a>

        <button
          className="mobile-nav-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenu ? "main-nav nav-open" : "main-nav"}>
          <button
            className={page === "explore" ? "active-nav" : ""}
            onClick={openExplore}
          >
            Explore
          </button>
          <button onClick={() => scrollTo("alerts")}>Smart Alerts</button>
          <button onClick={() => scrollTo("safety-guidance")}>Safety Guidance</button>
          <button onClick={() => scrollTo("about")}>About</button>
        </nav>

        <div className="header-actions">
          <div className="theme-switch">
            <button
              className={!dark ? "selected" : ""}
              onClick={() => setDark(false)}
            >
              Light Mode
            </button>
            <button
              className={dark ? "selected" : ""}
              onClick={() => setDark(true)}
            >
              Dark Mode
            </button>
          </div>
          <button
            className="emergency-button"
            onClick={() => setEmergencyOpen(true)}
          >
            <ShieldAlert size={17} /> Emergency Mode
          </button>
          <button className="profile-button" aria-label="Profile">
            <span>AS</span>
          </button>
        </div>
      </header>

      <main id={page === "home" ? "home" : "explore-page"}>
        {page === "explore" ? (
          <section className="explore-page-shell page-width">
            <div className="explore-topline">
              <div className="eyebrow">
                AQUASENTINEL AI <span className="crumb-dot">/</span> BENGALURU
              </div>
              <button className="back-home" onClick={goHome}>
                <ArrowLeft size={16} /> Back to Home
              </button>
            </div>

            <div className="explore-heading">
              <div className="eyebrow">LOCATION DIRECTORY</div>
              <h1>Flood-vulnerable <em>locations.</em></h1>
              <p>
                Search Bengaluru’s mapped flood-vulnerability inventory by
                location or vulnerability type. These are reference
                locations—not confirmed active flood incidents or road closures.
              </p>
            </div>

            <div className="explore-filter-card">
              <label className="explore-search-field">
                <span>Search locations</span>
                <div className="explore-input-wrap">
                  <MapPin size={18} />
                  <input
                    value={locationSearch}
                    onChange={(e) => {
                      setLocationSearch(e.target.value);
                      setSelectedMapLocationId("");
                    }}
                    placeholder="Search by location or vulnerability type"
                  />
                </div>
              </label>

              <div className="explore-count">
                <strong>
                  {inventoryLoading ? "..." : filteredLocations.length}
                </strong>
                <span>of {locations.length} locations</span>
              </div>

              {locationSearch && (
                <button
                  className="clear-filters"
                  onClick={() => setLocationSearch("")}
                >
                  Clear search
                </button>
              )}
            </div>

            {inventoryLoading ? (
              <div className="inventory-status-card" role="status">
                <div className="inventory-status-icon">
                  <CloudDrizzle size={21} />
                </div>
                <div className="inventory-status-copy">
                  <strong>Loading Bengaluru locations...</strong>
                  <p>Fetching vulnerability inventory from the backend.</p>
                </div>
              </div>
            ) : inventoryError ? (
              <div className="inventory-status-card" role="alert">
                <div className="inventory-status-icon">
                  <CloudDrizzle size={21} />
                </div>
                <div className="inventory-status-copy">
                  <strong>Unable to load location inventory</strong>
                  <p>{inventoryError}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="retry-inventory"
                  >
                    <ArrowUpRight size={15} /> Retry loading inventory
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="inventory-summary">
                  <div className="inventory-summary-card">
                    <strong>{locations.length}</strong>
                    <span>Total mapped locations</span>
                  </div>
                  <div className="inventory-summary-card">
                    <strong>{lowLyingCount}</strong>
                    <span>Low-lying areas</span>
                  </div>
                  <div className="inventory-summary-card">
                    <strong>{floodProneCount}</strong>
                    <span>Flood-prone locations</span>
                  </div>
                </div>

                <FloodMap locations={filteredLocations} />

                <section className="data-transparency" aria-labelledby="data-transparency-title">
                  <div className="data-transparency-heading">
                    <div>
                      <span className="eyebrow">DATA STATUS</span>
                      <h2 id="data-transparency-title">What these signals mean</h2>
                    </div>
                    <p>Each source is shown separately so reference data is never mistaken for a live warning.</p>
                  </div>
                  <div className="data-status-grid">
                    <article className="data-status-card reference-data">
                      <span className="data-status-marker" aria-hidden="true" />
                      <div>
                        <span className="data-status-label">Historical reference</span>
                        <h3>Mapped vulnerability locations</h3>
                        <p>BBMP / KSRSAC reference points identify low-lying and flood-prone locations. They do not indicate flooding now.</p>
                        <small className="data-status-state">Inventory connected · {locations.length} locations</small>
                      </div>
                    </article>
                    <article className="data-status-card incident-data">
                      <span className="data-status-marker" aria-hidden="true" />
                      <div>
                        <span className="data-status-label">Verified incidents</span>
                        <h3>Active flood reports</h3>
                        <p>No verified incident feed is connected. This page does not show active flood incidents or road closures.</p>
                        <small className="data-status-state">Feed not connected</small>
                      </div>
                    </article>
                    <article className="data-status-card forecast-data">
                      <span className="data-status-marker" aria-hidden="true" />
                      <div>
                        <span className="data-status-label">Weather forecasts</span>
                        <h3>Provider forecast</h3>
                        <p>Forecast data is separate from the vulnerability inventory and is not available in this view yet.</p>
                        <small className="data-status-state">Forecast feed not connected</small>
                      </div>
                    </article>
                    <article className="data-status-card model-data">
                      <span className="data-status-marker" aria-hidden="true" />
                      <div>
                        <span className="data-status-label">Modelled risk</span>
                        <h3>Flood risk estimate</h3>
                        <p>No validated flood-risk model output is connected. Reference locations are not model predictions.</p>
                        <small className="data-status-state">Model not connected</small>
                      </div>
                    </article>
                  </div>
                </section>

                <div className="inventory-results">
                  <div className="inventory-results-heading">
                    <div>
                      <h2>Mapped locations</h2>
                      <span>{filteredLocations.length} results</span>
                    </div>
                  </div>

                  {filteredLocations.length > 0 ? (
                    <>
                      <label className="mapped-location-picker">
                        <span>Select a mapped location</span>
                        <div className="mapped-location-select-wrap">
                          <MapPin size={18} aria-hidden="true" />
                          <select
                            value={selectedMapLocationId}
                            onChange={(e) => setSelectedMapLocationId(e.target.value)}
                            aria-label="Select a mapped location"
                          >
                            <option value="">Choose from {filteredLocations.length} locations</option>
                            {filteredLocations.map((location) => (
                              <option key={location.id} value={location.id}>
                                {location.name} — {location.vulnerability_type}
                              </option>
                            ))}
                          </select>
                          <ChevronDown size={17} aria-hidden="true" />
                        </div>
                        <small>
                          Choose one location to view its mapped details.
                        </small>
                      </label>

                      {selectedMapLocation && (
                        <article className="mapped-location-detail">
                          <div className="mapped-location-detail-heading">
                            <div>
                              <strong>{selectedMapLocation.name}</strong>
                              <span>{selectedMapLocation.vulnerability_type}</span>
                            </div>
                            <span className="inventory-source-label">
                              {selectedMapLocation.provenance.source_publisher || "BBMP / KSRSAC"}
                            </span>
                          </div>
                          <div className="mapped-location-coordinates">
                            <MapPin size={15} />
                            <span>
                              {selectedMapLocation.latitude.toFixed(5)},{" "}
                              {selectedMapLocation.longitude.toFixed(5)}
                            </span>
                          </div>
                        </article>
                      )}
                    </>
                  ) : (
                    <div className="inventory-status-card">
                      <div className="inventory-status-copy">
                        <strong>No matching locations found</strong>
                        <p>Try another location name or search term.</p>
                      </div>
                    </div>
                  )}
                </div>

                <p className="inventory-data-note">
                  Source: BBMP / KSRSAC. These are mapped vulnerability
                  reference locations, not confirmed active flood incidents.
                </p>
              </>
            )}

            <div className="explore-help">
              <ShieldCheck size={17} />
              <p>
                <strong>How to read this directory</strong>
                <span>
                  Vulnerability inventory identifies places that may need
                  attention. It does not confirm flooding now, and an empty
                  result does not mean an area is safe.
                </span>
              </p>
            </div>
          </section>
        ) : (
          <>
            <section className="hero-section page-width">
              <div className="hero-copy">
                <div className="eyebrow">
                  <i /> {active.eyebrow}
                </div>
                <h1>
                  {active.line1}<br />
                  {active.line2}<br />
                  {active.line3}<br />
                  <em>{active.accent}</em>
                </h1>
                <p>{active.copy}</p>

                <div className="hero-actions">
                  <button className="primary-button" onClick={openExplore}>
                    Explore flood locations <ArrowRight size={18} />
                  </button>
                  <button
                    className="secondary-button"
                    onClick={() => scrollTo("about")}
                  >
                    How it works <ArrowDownRight size={17} />
                  </button>
                </div>

                <div className="hero-rule" />
                <div className="hero-footnote">
                  <span>01</span>
                  <span>BUILT FOR BENGALURU</span>
                  <span>·</span>
                  <span>DECISION SUPPORT, NOT AN EMERGENCY SERVICE</span>
                </div>
              </div>

              <div className="hero-visual-card">
                <div className="hero-image">
                  <FloodIllustration />
                  <div className="image-chip">
                    <span /> FLOOD RESILIENCE IN FOCUS
                  </div>
                </div>
                <div className="image-caption">
                  <span>{active.caption}</span>
                  <span>Illustrative visual</span>
                </div>
                <div className="carousel-controls">
                  <div className="carousel-bars">
                    {slides.map((s, i) => (
                      <button
                        key={s.eyebrow}
                        className={i === slide ? "current" : ""}
                        onClick={() => setSlide(i)}
                        aria-label={`Show slide ${i + 1}`}
                      />
                    ))}
                  </div>
                  <span className="slide-count">
                    0{slide + 1} <i>/</i> 05
                  </span>
                  <button
                    className="round-control"
                    onClick={() => setSlide((slide + 4) % 5)}
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={19} />
                  </button>
                  <button
                    className="round-control"
                    onClick={() => setSlide((slide + 1) % 5)}
                    aria-label="Next slide"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>
            </section>

            <section className="route-section page-width" id="explore">
              <div className="section-intro">
                <div className="eyebrow">BENGALURU FLOOD INTELLIGENCE</div>
                <h2>Plan a route with <em>local context.</em></h2>
                <p>
                  Select a Bengaluru source and an inventory-backed destination
                  to review its vulnerability information.
                </p>
              </div>

              <div className="route-card">
                <div className="route-card-heading">
                  <div>
                    <div className="eyebrow">FLOOD INTELLIGENCE</div>
                    <h3>Bengaluru route planner</h3>
                    <p>
                      Choose an origin and an actual inventory destination.
                      Vulnerability points are not current incident reports.
                    </p>
                  </div>
                  <span className="service-pill">Bengaluru service area</span>
                </div>

                <div className="route-fields">
                  <label>
                    Source (Bengaluru only)
                    <div className="input-wrap">
                      <MapPin size={16} />
                      <input
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        placeholder="Enter a starting location"
                      />
                    </div>
                  </label>

                  <label>
                    Destination (mapped inventory)
                    <div className="input-wrap">
                      <MapPin size={16} />
                      <select
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        disabled={inventoryLoading || locations.length === 0}
                      >
                        <option value="">
                          {inventoryLoading
                            ? "Loading destinations..."
                            : inventoryError
                              ? "Inventory unavailable"
                              : "Select an inventory location"}
                        </option>
                        {locations.map((location) => (
                          <option key={location.id} value={location.id}>
                            {location.name} — {location.vulnerability_type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </label>

                  <button
                    className="find-route-button"
                    disabled
                    title="A routing service has not been connected yet."
                  >
                    Routing not connected <Navigation size={15} />
                  </button>
                </div>

                {selectedDestination && (
                  <div className="selected-destination-card">
                    <strong>{selectedDestination.name}</strong>
                    <span>{selectedDestination.vulnerability_type}</span>
                    <small>
                      Coordinates: {selectedDestination.latitude.toFixed(5)},
                      {" "}{selectedDestination.longitude.toFixed(5)}
                    </small>
                    <small>
                      Source: {selectedDestination.provenance.source_publisher}
                    </small>
                  </div>
                )}

                <p className="map-instruction">
                  The inventory map displays reference vulnerability
                  locations. Route calculation and live road conditions
                  require separate services.
                </p>

                <div className="data-warning">
                  Route calculation, live weather and verified incident
                  services are not connected yet.
                </div>

                <div className="route-insights">
                  <div className="insight-card">
                    <div className="eyebrow">
                      <CloudDrizzle size={14} /> WEATHER OUTLOOK
                    </div>
                    <div className="empty-insight">
                      Weather forecast will appear after connecting the
                      weather service.
                    </div>
                  </div>
                  <div className="insight-card">
                    <div className="eyebrow">DESTINATION INFORMATION</div>
                    <div className="empty-insight">
                      {selectedDestination
                        ? `${selectedDestination.name} is listed as ${selectedDestination.vulnerability_type}. This is reference information, not a live risk assessment.`
                        : "Select an inventory destination to view its reference information."}
                    </div>
                  </div>
                </div>

                <div className="safety-panel" id="alerts">
                  <h3>What should I do?</h3>
                  {[
                    {
                      icon: <CarFront size={17} />,
                      title: "Move vehicles away from low-lying parking",
                      desc: "If authorities issue a local flood warning, move vehicles only when safe. Never drive or walk through floodwater.",
                      more: "Do not enter rising water to retrieve a vehicle. This app does not have verified parking-site closure data."
                    },
                    {
                      icon: <ArrowDownRight size={17} />,
                      title: "Avoid driving through floodwater",
                      desc: "Turn around when water covers the road or its depth is uncertain.",
                      more: "Even shallow moving water can be dangerous. Follow road closures and instructions from local authorities."
                    },
                    {
                      icon: <Compass size={17} />,
                      title: "Choose a route using official updates",
                      desc: "Check road closures and emergency updates before travelling.",
                      more: "Use official government and disaster-management channels. A route without a mapped hazard is not confirmed safe."
                    }
                  ].map((item, i) => (
                    <div
                      className={expanded === i ? "safety-item expanded" : "safety-item"}
                      key={item.title}
                    >
                      <button
                        onClick={() =>
                          setExpanded(expanded === i ? -1 : i)
                        }
                      >
                        <span className={`safety-icon safety-${i}`}>
                          {item.icon}
                        </span>
                        <span className="safety-copy">
                          <strong>{item.title}</strong>
                          <small>{item.desc}</small>
                          {expanded === i && (
                            <span className="safety-more">{item.more}</span>
                          )}
                        </span>
                        <ChevronDown size={17} className="safety-chevron" />
                      </button>
                    </div>
                  ))}
                  <div className="immediate-danger">
                    <strong>Immediate danger?</strong>
                    <span>
                      Contact local emergency services and follow official
                      government and disaster-management guidance.
                    </span>
                  </div>
                </div>

                <p className="route-disclaimer">
                  Risk-aware routing only, not a safety guarantee. Locations
                  without reports are not verified safe. Follow official
                  emergency guidance.
                </p>
              </div>
            </section>

            <section className="safety-guidance-section page-width" id="safety-guidance">
              <div className="safety-guidance-intro">
                <div className="eyebrow">PRACTICAL FLOOD PREPAREDNESS</div>
                <h2>Safety guidance for <em>high water.</em></h2>
                <p>Use official alerts and local authority instructions first. These steps are general preparedness guidance, not live incident information.</p>
              </div>

              <div className="safety-guidance-grid">
                <article className="safety-guidance-card">
                  <span className="safety-guidance-step">01 · PREPARE</span>
                  <h3>Get ready before flooding</h3>
                  <ul>
                    <li>Keep drinking water, essential medicines, a torch and emergency contacts ready.</li>
                    <li>Store important documents in a waterproof bag and move valuables to a higher level.</li>
                    <li>Follow official local weather and evacuation updates.</li>
                  </ul>
                </article>
                <article className="safety-guidance-card">
                  <span className="safety-guidance-step">02 · DURING</span>
                  <h3>Move away from floodwater</h3>
                  <ul>
                    <li>Move to higher ground and evacuate promptly when authorities instruct you to leave.</li>
                    <li>Do not walk, swim or drive through floodwater. Keep children away from it.</li>
                    <li>Avoid electrical equipment and downed wires in wet areas.</li>
                  </ul>
                </article>
                <article className="safety-guidance-card">
                  <span className="safety-guidance-step">03 · AFTER</span>
                  <h3>Return only when it is cleared</h3>
                  <ul>
                    <li>Wait for official permission before returning to an affected area.</li>
                    <li>Do not use electrical appliances until they have been checked.</li>
                    <li>Use safe drinking water and clean affected areas carefully.</li>
                  </ul>
                </article>
              </div>

              <div className="safety-guidance-footer">
                <p><strong>Immediate danger?</strong> Call 112 and follow emergency responders’ instructions.</p>
                <a href="https://ndrf.gov.in/sites/default/files/English%20CAP.pdf" target="_blank" rel="noreferrer">
                  Read NDRF flood preparedness guidance <ExternalLink size={14} />
                </a>
              </div>
            </section>

            <section className="about-section page-width" id="about">
              <div className="about-rule" />
              <div className="eyebrow">ABOUT AQUASENTINEL AI</div>
              <h2>A clearer view of local flood<br />risk.</h2>
              <p className="about-copy">
                AquaSentinel AI is being designed to help people explore
                urban flood exposure, understand potential waterlogging
                hotspots, and compare routes using weather, geospatial
                and verified incident context.
              </p>
              <div className="about-cards">
                <article>
                  <MapPin size={19} />
                  <h3>Explore locations</h3>
                  <p>
                    Browse source-backed flood-vulnerability locations and
                    understand their geographic context.
                  </p>
                </article>
                <article>
                  <Compass size={19} />
                  <h3>Compare routes</h3>
                  <p>
                    Review journey options with available routing information
                    and relevant flood exposure context.
                  </p>
                </article>
                <article>
                  <CloudDrizzle size={19} />
                  <h3>Check forecast context</h3>
                  <p>
                    See provider-returned weather information for a selected
                    destination. Rainfall does not prove flooding.
                  </p>
                </article>
              </div>
              <div className="disclaimer-strip">
                <ShieldCheck size={17} />
                <span>
                  <strong>Decision support, not an emergency service.</strong>
                  {" "}Model predictions require validation. Inventory
                  locations are not current flood reports, and route
                  candidates cannot confirm road safety.
                </span>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer page-width">
        <div className="footer-columns">
          <div>
            <h4>System</h4>
            <a href="#about">About AquaSentinel</a>
            <a href="#explore">Explore flood inventory</a>
            <a href="#about">How it works</a>
          </div>
          <div>
            <h4>Intelligence</h4>
            <a href="#explore">Risk indicators</a>
            <a href="#explore">Route comparison</a>
            <a href="#alerts">Safety guidance</a>
          </div>
          <div>
            <h4>Workspace</h4>
            <a href="#home">Open dashboard</a>
            <a href="#explore">Route planner</a>
            <a href="#alerts">Smart alerts</a>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="footer-brand" href="#home">
            <Waves size={19} />
            <strong>AquaSentinel AI</strong>
            <span>A clearer view of local flood risk.</span>
          </a>
          <span>© 2026 AquaSentinel AI · Bengaluru pilot</span>
        </div>
      </footer>

      {emergencyOpen && (
        <div
          className="modal-backdrop emergency-backdrop"
          role="presentation"
          onClick={() => setEmergencyOpen(false)}
        >
          <div
            className="emergency-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="emergency-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="emergency-modal-header">
              <div className="emergency-title-wrap">
                <div className="emergency-badge">
                  <ShieldAlert size={23} />
                </div>
                <div>
                  <div className="eyebrow">
                    AQUASENTINEL AI · QUICK SAFETY GUIDE
                  </div>
                  <h2 id="emergency-title">Emergency Mode</h2>
                </div>
              </div>
              <button
                className="exit-emergency"
                onClick={() => setEmergencyOpen(false)}
              >
                <X size={17} /> Exit Emergency Mode
              </button>
            </div>

            <div className="emergency-modal-scroll">
              <div className="emergency-warning">
                <strong>
                  If you are in immediate danger, call emergency services.
                </strong>
                {" "}Follow instructions from local authorities. AquaSentinel
                AI is not an emergency service and does not replace official
                guidance.
              </div>

              <div className="emergency-content-grid">
                <section className="emergency-card emergency-steps">
                  <h3>Do these things first</h3>
                  {[
                    "If water is rising rapidly, move to higher ground and follow official evacuation instructions.",
                    "Never walk, swim, or drive through floodwater.",
                    "Stay away from drains, underpasses, submerged electrical equipment, and downed power lines.",
                    "If trapped by rising water, contact local emergency services and follow their instructions.",
                    "Do not enter floodwater to rescue another person. Seek trained emergency responders.",
                    "If driving, turn around rather than entering a flooded road when it is safe to do so."
                  ].map((tip, i) => (
                    <div className="emergency-step" key={i}>
                      <span>{i + 1}</span>
                      <p>{tip}</p>
                    </div>
                  ))}
                </section>

                <div className="emergency-side">
                  <section className="emergency-card contact-card">
                    <h3>Emergency contacts</h3>
                    <p>India's Emergency Response Support System (ERSS)</p>
                    <a className="emergency-call" href="tel:112">
                      <PhoneCall size={19} />
                      <span>
                        Call emergency services<strong>112</strong>
                      </span>
                    </a>
                    <a
                      className="official-link"
                      href="https://112.gov.in/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Official 112 information <ExternalLink size={14} />
                    </a>
                  </section>

                  <section className="emergency-card official-card">
                    <h3>Official updates</h3>
                    <a
                      className="official-link"
                      href="https://sachet.ndma.gov.in/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      NDMA SACHET alerts <ExternalLink size={14} />
                    </a>
                    <a
                      className="official-link"
                      href="https://ksndmc.org/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Karnataka State Disaster Management / Monitoring
                      <ExternalLink size={14} />
                    </a>
                    <p className="official-note">
                      Official websites need an internet connection. If a
                      link is unavailable, use your local authority's
                      verified channels.
                    </p>
                  </section>
                </div>
              </div>

              <section className="emergency-card selected-data">
                <h3>Your selected location and data</h3>
                <div className="selected-data-grid">
                  <div>
                    <strong>Selected source:</strong>{" "}
                    {origin.trim() || "No source selected"}
                  </div>
                  <div>
                    <strong>Selected destination:</strong>{" "}
                    {selectedDestination?.name || "No destination selected"}
                  </div>
                </div>
                <p>
                  Live weather, incident and route data will appear here
                  when the relevant services are connected.
                </p>
              </section>
            </div>

            <div className="emergency-modal-footer">
              <small>
                In immediate danger? Call <a href="tel:112">112</a> and
                follow official responder instructions.
              </small>
              <button
                className="return-button"
                onClick={() => setEmergencyOpen(false)}
              >
                <ArrowLeft size={16} /> Return to AquaSentinel AI
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
