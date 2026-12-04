
import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Cpu, AlertTriangle, Wrench, ClipboardList,
  PlayCircle, Power, Search, RefreshCw, Plus, X, CheckCircle2,
  Clock3, Activity, Menu, ChevronRight, Image as ImageIcon,
  ShieldCheck, Info, CircleHelp, Sparkles, ArrowUpRight, Gauge
} from "lucide-react";
import { api } from "./services/api";
import { componentImages } from "./data/componentImages";
import "./styles.css";

const NAVIGATION = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "components", label: "Machine Components", icon: Cpu },
  { id: "errors", label: "Error Library", icon: AlertTriangle },
  { id: "troubleshooting", label: "Troubleshooting", icon: Wrench },
  { id: "workflows", label: "Machine Workflows", icon: PlayCircle },
  { id: "incidents", label: "Incident Records", icon: ClipboardList }
];

const EMPTY_SUMMARY = {
  total_incidents: 0,
  open_incidents: 0,
  in_progress_incidents: 0,
  resolved_incidents: 0
};

function getStatusClass(status = "") {
  const value = String(status).toLowerCase();
  if (value.includes("resolved") || value.includes("closed")) return "status-resolved";
  if (value.includes("progress")) return "status-progress";
  if (value.includes("open")) return "status-open";
  return "status-neutral";
}

function getWorkflowSteps(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.steps)) return data.steps;
  if (Array.isArray(data?.startup_steps)) return data.startup_steps;
  if (Array.isArray(data?.shutdown_steps)) return data.shutdown_steps;
  return [];
}

function EmptyState({ icon, title, description }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function AnimatedNumber({ value = 0 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    let frame = 0;
    const frames = 28;

    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / frames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplay(Math.round(target * eased));

      if (frame >= frames) {
        window.clearInterval(timer);
      }
    }, 22);

    return () => window.clearInterval(timer);
  }, [value]);

  return <>{display.toLocaleString()}</>;
}

function Modal({ title, onClose, children }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="modal-content"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="detail-row">
      <span>{label}</span>
      <strong>{value || "Not documented"}</strong>
    </div>
  );
}

function DetailList({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return (
      <div className="detail-section">
        <h3>{title}</h3>
        <p className="muted-text">Not documented yet.</p>
      </div>
    );
  }

  return (
    <div className="detail-section">
      <h3>{title}</h3>
      <ul>
        {items.map((item, index) => (
          <li key={`${title}-${index}`}>
            {typeof item === "string"
              ? item
              : item.description || item.title || JSON.stringify(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [components, setComponents] = useState([]);
  const [errors, setErrors] = useState([]);
  const [guides, setGuides] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [incidentSummary, setIncidentSummary] = useState(EMPTY_SUMMARY);
  const [startupSteps, setStartupSteps] = useState([]);
  const [shutdownSteps, setShutdownSteps] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [backendConnected, setBackendConnected] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedComponent, setSelectedComponent] = useState(null);
  const [selectedError, setSelectedError] = useState(null);
  const [selectedGuide, setSelectedGuide] = useState(null);

  const [workflowType, setWorkflowType] = useState("startup");
  const [completedSteps, setCompletedSteps] = useState({});

  const [showIncidentForm, setShowIncidentForm] = useState(false);
  const [savingIncident, setSavingIncident] = useState(false);
  const [updatingIncidentId, setUpdatingIncidentId] = useState(null);

  const [incidentForm, setIncidentForm] = useState({
    error_id: "",
    component_id: "",
    reported_by: "Operator",
    description: ""
  });

  const loadDashboardData = async (showLoader = true) => {
    if (showLoader) setLoading(true);
    setErrorMessage("");

    try {
      const [
        componentData,
        errorData,
        guideData,
        incidentData,
        startupData,
        shutdownData
      ] = await Promise.all([
        api.getComponents(),
        api.getErrors(),
        api.getGuides(),
        api.getIncidents(),
        api.getStartupWorkflow(),
        api.getShutdownWorkflow()
      ]);

      setBackendConnected(true);

      setComponents(Array.isArray(componentData) ? componentData : []);
      setErrors(Array.isArray(errorData) ? errorData : []);
      setGuides(Array.isArray(guideData) ? guideData : []);
      setIncidents(Array.isArray(incidentData) ? incidentData : []);

      setStartupSteps(getWorkflowSteps(startupData));
      setShutdownSteps(getWorkflowSteps(shutdownData));

      const all = Array.isArray(incidentData) ? incidentData : [];

      try {
        const summary = await api.getIncidentSummary();
        setIncidentSummary({ ...EMPTY_SUMMARY, ...(summary || {}) });
      } catch {
        setIncidentSummary({
          total_incidents: all.length,
          open_incidents: all.filter((x) => x.status === "Open").length,
          in_progress_incidents: all.filter((x) => x.status === "In Progress").length,
          resolved_incidents: all.filter((x) => x.status === "Resolved").length
        });
      }
    } catch (error) {
      setBackendConnected(false);
      setErrorMessage(
        error?.message ||
        "Cannot connect to the backend. Check that the backend server is running."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const refreshData = () => {
    setRefreshing(true);
    loadDashboardData(false);
  };

  const selectPage = (page) => {
    setActivePage(page);
    setSearchTerm("");
    setSelectedComponent(null);
    setSelectedError(null);
    setSelectedGuide(null);
    setSidebarOpen(false);
  };

  const filteredComponents = useMemo(() => {
    const q = searchTerm.toLowerCase();

    return components.filter((item) =>
      `${item.component_name || ""} ${item.component_id || ""} ${item.category || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [components, searchTerm]);

  const filteredErrors = useMemo(() => {
    const q = searchTerm.toLowerCase();

    return errors.filter((item) =>
      `${item.error_name || ""} ${item.error_id || ""} ${item.category || ""} ${item.component || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [errors, searchTerm]);

  const filteredGuides = useMemo(() => {
    const q = searchTerm.toLowerCase();

    return guides.filter((item) =>
      JSON.stringify(item).toLowerCase().includes(q)
    );
  }, [guides, searchTerm]);

  const filteredIncidents = useMemo(() => {
    const q = searchTerm.toLowerCase();

    return incidents.filter((item) =>
      `${item.incident_id || ""} ${item.error_id || ""} ${item.component_id || ""} ${item.reported_by || ""} ${item.description || ""} ${item.status || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [incidents, searchTerm]);

  const openIncidentForm = () => {
    setIncidentForm({
      error_id: errors[0]?.error_id || "",
      component_id: components[0]?.component_id || "",
      reported_by: "Operator",
      description: ""
    });

    setShowIncidentForm(true);
  };

  const handleCreateIncident = async (event) => {
    event.preventDefault();

    if (
      !incidentForm.error_id ||
      !incidentForm.component_id ||
      !incidentForm.description.trim()
    ) {
      alert("Please complete all required fields.");
      return;
    }

    setSavingIncident(true);

    try {
      await api.createIncident(incidentForm);
      setShowIncidentForm(false);
      await loadDashboardData(false);
      setActivePage("incidents");
    } catch (error) {
      alert(error?.message || "Unable to save incident.");
    } finally {
      setSavingIncident(false);
    }
  };

  const handleIncidentStatus = async (incident, status) => {
    let resolutionNotes = incident.resolution_notes || "";

    if (status === "Resolved") {
      const answer = window.prompt(
        "Enter resolution notes:",
        resolutionNotes
      );

      if (answer === null) return;
      resolutionNotes = answer;
    }

    setUpdatingIncidentId(incident.incident_id);

    try {
      await api.updateIncident(incident.incident_id, {
        status,
        resolution_notes: resolutionNotes
      });

      await loadDashboardData(false);
    } catch (error) {
      alert(error?.message || "Unable to update incident.");
    } finally {
      setUpdatingIncidentId(null);
    }
  };

  const SearchBox = ({ placeholder }) => (
    <div className="search-box">
      <Search size={18} />
      <input
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder={placeholder}
      />

      {searchTerm && (
        <button
          className="clear-search"
          onClick={() => setSearchTerm("")}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );

  const PageIntro = ({ title, description, action }) => (
    <div className="section-intro">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );

  const StatCard = ({ icon, label, value, color = "blue" }) => (
    <article className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div className="stat-content">
        <p>{label}</p>
        <h2><AnimatedNumber value={value} /></h2>
      </div>
    </article>
  );

  // PREMIUM OVERVIEW DASHBOARD

  const renderOverview = () => (
    <div className="overview-page page-enter">

      <section className="welcome-section welcome-section-premium">
        <div className="welcome-copy">
          <span className="eyebrow">
            <Sparkles size={14} /> MACHINE SUPPORT CENTER
          </span>

          <h2>
            Machine Knowledge <span>&amp; Troubleshooting</span>
          </h2>

          <p>
            Your central workspace to explore machine components,
            understand documented errors, and follow verified
            troubleshooting guidance.
          </p>

          <div className="welcome-actions">
            <button
              className="hero-primary-button"
              onClick={() => selectPage("components")}
            >
              <Cpu size={18} />
              Explore Machine
              <ArrowUpRight size={16} />
            </button>

            <button
              className="hero-secondary-button"
              onClick={() => selectPage("troubleshooting")}
            >
              <Wrench size={18} />
              Troubleshooting Guides
            </button>
          </div>
        </div>

        <div className="welcome-visual" aria-hidden="true">
          <div className="welcome-orbit orbit-one" />
          <div className="welcome-orbit orbit-two" />

          <div className="welcome-icon">
            <Cpu size={48} />
          </div>

          <span className="visual-chip chip-top">
            <Activity size={14} /> Smart workspace
          </span>

          <span className="visual-chip chip-bottom">
            <ShieldCheck size={14} /> Guidance only
          </span>
        </div>

        <div className="welcome-glow" />
      </section>

      <div className="overview-section-heading">
        <div>
          <span className="section-kicker">AT A GLANCE</span>
          <h3>MachineCare overview</h3>
          <p>A live snapshot of your documentation workspace</p>
        </div>

        <span className="overview-updated">
          <span className="live-dot" /> Workspace summary
        </span>
      </div>

      <section className="stats-grid stats-grid-premium">

        <button
          type="button"
          className="stat-card stat-card-clickable stat-blue"
          onClick={() => selectPage("components")}
          aria-label="Open machine components"
        >
          <div className="stat-icon blue"><Cpu size={23} /></div>

          <div className="stat-content">
            <p>Machine Components</p>
            <h2><AnimatedNumber value={components.length} /></h2>
            <span className="stat-footnote">
              Explore component library <ArrowUpRight size={13} />
            </span>
          </div>

          <span className="stat-decoration" />
        </button>

        <button
          type="button"
          className="stat-card stat-card-clickable stat-orange"
          onClick={() => selectPage("errors")}
          aria-label="Open documented errors"
        >
          <div className="stat-icon orange">
            <AlertTriangle size={23} />
          </div>

          <div className="stat-content">
            <p>Documented Errors</p>
            <h2><AnimatedNumber value={errors.length} /></h2>
            <span className="stat-footnote">
              Browse error library <ArrowUpRight size={13} />
            </span>
          </div>

          <span className="stat-decoration" />
        </button>

        <button
          type="button"
          className="stat-card stat-card-clickable stat-purple"
          onClick={() => selectPage("troubleshooting")}
          aria-label="Open troubleshooting guides"
        >
          <div className="stat-icon purple"><Wrench size={23} /></div>

          <div className="stat-content">
            <p>Troubleshooting Guides</p>
            <h2><AnimatedNumber value={guides.length} /></h2>
            <span className="stat-footnote">
              View step-by-step guides <ArrowUpRight size={13} />
            </span>
          </div>

          <span className="stat-decoration" />
        </button>

        <button
          type="button"
          className="stat-card stat-card-clickable stat-green"
          onClick={() => selectPage("incidents")}
          aria-label="Open incident records"
        >
          <div className="stat-icon green">
            <ClipboardList size={23} />
          </div>

          <div className="stat-content">
            <p>Total Incidents</p>
            <h2>
              <AnimatedNumber value={incidentSummary.total_incidents} />
            </h2>
            <span className="stat-footnote">
              Track reported issues <ArrowUpRight size={13} />
            </span>
          </div>

          <span className="stat-decoration" />
        </button>

      </section>

      <section className="overview-main-grid">

        <div className="panel panel-premium incident-overview-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">ISSUE TRACKER</span>
              <h3>Incident Overview</h3>
              <p>Current machine issue records</p>
            </div>

            <div className="panel-heading-icon">
              <ClipboardList size={22} />
            </div>
          </div>

          <div className="incident-summary-list">
            <div>
              <span className="summary-label">
                <i className="summary-dot open" />Open
              </span>
              <strong>{incidentSummary.open_incidents}</strong>
            </div>

            <div>
              <span className="summary-label">
                <i className="summary-dot progress" />In Progress
              </span>
              <strong>{incidentSummary.in_progress_incidents}</strong>
            </div>

            <div>
              <span className="summary-label">
                <i className="summary-dot resolved" />Resolved
              </span>
              <strong>{incidentSummary.resolved_incidents}</strong>
            </div>
          </div>

          <button
            className="primary-button incident-create-button"
            onClick={openIncidentForm}
          >
            <Plus size={17} /> Report New Incident
          </button>
        </div>

        <div className="panel panel-premium quick-access-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">SHORTCUTS</span>
              <h3>Quick Access</h3>
              <p>Jump directly into a workspace</p>
            </div>

            <div className="panel-heading-icon">
              <Gauge size={22} />
            </div>
          </div>

          <div className="quick-links quick-links-premium">
            {[
              [
                "components",
                "Explore Components",
                "Browse machine parts and their functions",
                <Cpu size={20} />,
                "blue"
              ],
              [
                "errors",
                "View Error Library",
                "Understand recorded machine errors",
                <AlertTriangle size={20} />,
                "orange"
              ],
              [
                "troubleshooting",
                "Troubleshooting Guides",
                "Review documented checking steps",
                <Wrench size={20} />,
                "purple"
              ],
              [
                "workflows",
                "Machine Workflows",
                "Open reference checklists",
                <PlayCircle size={20} />,
                "green"
              ]
            ].map(([id, label, description, icon, color]) => (
              <button
                className={`quick-link-card quick-link-${color}`}
                key={id}
                onClick={() => selectPage(id)}
              >
                <span className="quick-link-icon">{icon}</span>

                <span className="quick-link-copy">
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>

                <span className="quick-link-arrow">
                  <ArrowUpRight size={17} />
                </span>
              </button>
            ))}
          </div>
        </div>

      </section>

      <section className="panel panel-premium recent-panel">
        <div className="panel-heading">
          <div>
            <span className="section-kicker">LATEST ACTIVITY</span>
            <h3>Recent Incidents</h3>
            <p>Latest reported machine issues</p>
          </div>

          <button
            className="text-button"
            onClick={() => selectPage("incidents")}
          >
            View All <ChevronRight size={16} />
          </button>
        </div>

        {incidents.length === 0 ? (
          <EmptyState
            icon={<ClipboardList size={25} />}
            title="No incidents recorded"
            description="Reported machine issues will appear here."
          />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Incident ID</th>
                  <th>Error ID</th>
                  <th>Reported By</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {incidents.slice(0, 5).map((item) => (
                  <tr key={item.incident_id}>
                    <td>{item.incident_id}</td>
                    <td>{item.error_id}</td>
                    <td>{item.reported_by}</td>
                    <td>
                      <span className={`status-badge ${getStatusClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="dashboard-note">
        <ShieldCheck size={17} />
        <span>
          MachineCare provides informational guidance only.
          Always follow approved site procedures and authorised instructions.
        </span>
      </div>

    </div>
  );

  const renderComponents = () => (
    <>
      <PageIntro
        title="Machine Components"
        description="Explore machine parts and understand their functions."
      />

      <div className="toolbar">
        <SearchBox placeholder="Search machine components..." />
        <span className="result-count">
          {filteredComponents.length} components
        </span>
      </div>

      {filteredComponents.length === 0 ? (
        <EmptyState
          icon={<Cpu size={26} />}
          title="No components found"
          description="Try another search."
        />
      ) : (
        <div className="component-grid">
          {filteredComponents.map((item) => (
            <article
              className="component-card interactive-card"
              key={item.component_id}
            >
              {componentImages[item.component_id]?.image ? (
                <div className="component-image-wrapper">
                  <img
                    className="component-photo"
                    src={componentImages[item.component_id].image}
                    alt={
                      componentImages[item.component_id].title ||
                      item.component_name
                    }
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      const fallback = event.currentTarget.nextElementSibling;
                      if (fallback) fallback.style.display = "flex";
                    }}
                  />

                  <div
                    className="component-image-placeholder image-fallback"
                    style={{ display: "none" }}
                  >
                    <ImageIcon size={34} />
                    <span>Image could not be loaded</span>
                  </div>
                </div>
              ) : (
                <div className="component-image-placeholder">
                  <ImageIcon size={34} />
                  <span>Image not added yet</span>
                </div>
              )}

              <div className="component-card-content">
                <span className="component-id">{item.component_id}</span>
                <h3>{item.component_name}</h3>
                <p>{item.category || "Machine Component"}</p>

                <span className="status-badge status-neutral">
                  {item.status || "Needs confirmation"}
                </span>

                <button
                  className="secondary-button full-width"
                  onClick={() => setSelectedComponent(item)}
                >
                  View Component Details <ChevronRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );

  const renderErrors = () => (
    <>
      <PageIntro
        title="Error Library"
        description="Search and understand the machine errors recorded in the error catalog."
      />

      <div className="toolbar">
        <SearchBox placeholder="Search error name or ID..." />
        <span className="result-count">{filteredErrors.length} errors</span>
      </div>

      {filteredErrors.length === 0 ? (
        <EmptyState
          icon={<AlertTriangle size={26} />}
          title="No errors found"
          description="No matching error records are available."
        />
      ) : (
        <div className="error-list">
          {filteredErrors.map((item) => (
            <article
              className="error-card interactive-card"
              key={item.error_id}
            >
              <div className="error-card-icon">
                <AlertTriangle size={22} />
              </div>

              <div className="error-card-content">
                <span className="component-id">{item.error_id}</span>
                <h3>{item.error_name}</h3>
                <p>Component: {item.component || "Not specified"}</p>

                <span className="status-badge status-neutral">
                  {item.status || "Documentation pending"}
                </span>
              </div>

              <button
                className="secondary-button"
                onClick={() => setSelectedError(item)}
              >
                View Details <ChevronRight size={16} />
              </button>
            </article>
          ))}
        </div>
      )}
    </>
  );

  const renderTroubleshooting = () => (
    <>
      <PageIntro
        title="Troubleshooting Guides"
        description="Review available guides for checking and resolving machine problems."
      />

      <div className="toolbar">
        <SearchBox placeholder="Search troubleshooting guides..." />
        <span className="result-count">{filteredGuides.length} guides</span>
      </div>

      {filteredGuides.length === 0 ? (
        <EmptyState
          icon={<Wrench size={26} />}
          title="No troubleshooting guides available"
          description="Guides will appear when added to the catalog."
        />
      ) : (
        <div className="guide-grid">
          {filteredGuides.map((guide) => (
            <article
              className="guide-card interactive-card"
              key={guide.guide_id}
            >
              <div className="guide-icon">
                <Wrench size={22} />
              </div>

              <span className="component-id">{guide.guide_id}</span>
              <h3>{guide.error_id || "Machine Troubleshooting"}</h3>

              <p>
                {guide.meaning ||
                  "Detailed troubleshooting documentation is pending."}
              </p>

              <span className="status-badge status-neutral">
                {guide.documentation_status || "Pending"}
              </span>

              <button
                className="secondary-button full-width"
                onClick={() => setSelectedGuide(guide)}
              >
                Open Guide <ChevronRight size={16} />
              </button>
            </article>
          ))}
        </div>
      )}
    </>
  );

  const renderWorkflows = () => {
    const steps =
      workflowType === "startup" ? startupSteps : shutdownSteps;

    return (
      <>
        <PageIntro
          title="Machine Workflows"
          description="Reference checklists for machine startup and shutdown."
        />

        <div className="workflow-tabs">
          <button
            className={workflowType === "startup" ? "active" : ""}
            onClick={() => setWorkflowType("startup")}
          >
            <PlayCircle size={18} /> Startup Workflow
          </button>

          <button
            className={workflowType === "shutdown" ? "active" : ""}
            onClick={() => setWorkflowType("shutdown")}
          >
            <Power size={18} /> Shutdown Workflow
          </button>
        </div>

        <div className="workflow-warning">
          <ShieldCheck size={21} />
          <div>
            <strong>Reference checklist only</strong>
            <p>
              Verify every step against approved machine instructions.
              This application does not operate or control machine hardware.
            </p>
          </div>
        </div>

        {steps.length === 0 ? (
          <EmptyState
            icon={<PlayCircle size={26} />}
            title="Workflow steps not available"
            description="Check the workflow JSON structure."
          />
        ) : (
          <div className="workflow-list">
            {steps.map((step, index) => {
              const text =
                typeof step === "string"
                  ? step
                  : step.description ||
                    step.step_name ||
                    step.title ||
                    step.instruction ||
                    `Step ${index + 1}`;

              const key = `${workflowType}-${index}`;

              return (
                <div className="workflow-step" key={key}>
                  <button
                    className={`workflow-check ${
                      completedSteps[key] ? "checked" : ""
                    }`}
                    onClick={() =>
                      setCompletedSteps((old) => ({
                        ...old,
                        [key]: !old[key]
                      }))
                    }
                    aria-label="Mark step complete"
                  >
                    {completedSteps[key] && <CheckCircle2 size={17} />}
                  </button>

                  <div className="workflow-step-number">
                    {index + 1}
                  </div>

                  <div className="workflow-step-content">
                    <h3>{text}</h3>

                    {typeof step === "object" && step.status && (
                      <span className="status-badge status-neutral">
                        {step.status}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </>
    );
  };

  const renderIncidents = () => (
    <>
      <PageIntro
        title="Incident Records"
        description="Record machine problems and track their resolution status."
        action={
          <button className="primary-button" onClick={openIncidentForm}>
            <Plus size={17} /> New Incident
          </button>
        }
      />

      <div className="toolbar">
        <SearchBox placeholder="Search incident records..." />
        <span className="result-count">
          {filteredIncidents.length} records
        </span>
      </div>

      <section className="stats-grid compact-stats">
        <StatCard
          icon={<ClipboardList size={21} />}
          label="Total"
          value={incidentSummary.total_incidents}
        />

        <StatCard
          icon={<Clock3 size={21} />}
          label="Open"
          value={incidentSummary.open_incidents}
          color="orange"
        />

        <StatCard
          icon={<Activity size={21} />}
          label="In Progress"
          value={incidentSummary.in_progress_incidents}
          color="purple"
        />

        <StatCard
          icon={<CheckCircle2 size={21} />}
          label="Resolved"
          value={incidentSummary.resolved_incidents}
          color="green"
        />
      </section>

      {filteredIncidents.length === 0 ? (
        <EmptyState
          icon={<ClipboardList size={26} />}
          title="No incident records found"
          description="Create a new incident to record a machine issue."
        />
      ) : (
        <div className="panel table-panel">
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Incident ID</th>
                  <th>Error ID</th>
                  <th>Component ID</th>
                  <th>Reported By</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredIncidents.map((item) => (
                  <tr key={item.incident_id}>
                    <td>{item.incident_id}</td>
                    <td>{item.error_id}</td>
                    <td>{item.component_id}</td>
                    <td>{item.reported_by}</td>
                    <td className="description-cell">
                      {item.description}
                    </td>

                    <td>
                      <span
                        className={`status-badge ${getStatusClass(item.status)}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <select
                        className="status-select"
                        value={item.status}
                        disabled={
                          updatingIncidentId === item.incident_id
                        }
                        onChange={(event) =>
                          handleIncidentStatus(item, event.target.value)
                        }
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );

  const currentPage = NAVIGATION.find(
    (item) => item.id === activePage
  );

  return (
    <div className="app-shell app-shell-premium">

      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-logo">
            <Cpu size={25} />
          </div>

          <div>
            <h2>MachineCare</h2>
            <p>Industrial Support</p>
          </div>

          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-navigation">
          {NAVIGATION.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item nav-item-${item.id} ${
                  activePage === item.id ? "active" : ""
                }`}
                title={`Open ${item.label}`}
                onClick={() => selectPage(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <Info size={18} />
          <div>
            <strong>Local Application</strong>
            <p>Machine guidance system</p>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div className="topbar-title">
            <button
              className="menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>

            <div>
              <h1>{currentPage?.label || "Overview"}</h1>
              <p>Industrial Machine Support System</p>
            </div>
          </div>

          <div className="topbar-actions">
            <button
              className="icon-button"
              onClick={refreshData}
              disabled={refreshing}
              title="Refresh data"
            >
              <RefreshCw
                size={18}
                className={refreshing ? "spin" : ""}
              />
            </button>

            <div
              className={`system-status ${
                backendConnected ? "system-online" : "system-offline"
              }`}
            >
              <span className="live-dot" />
              {backendConnected ? "Backend Connected" : "Local View"}
            </div>
          </div>
        </header>

        <div className="page-content page-content-animated">

          {errorMessage && (
            <div className="error-alert">
              <AlertTriangle size={20} />

              <div>
                <strong>Backend connection problem</strong>
                <p>{errorMessage}</p>

                <button
                  className="text-button"
                  onClick={() => loadDashboardData()}
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {loading ? (
            <div className="loading-state">
              <RefreshCw size={27} className="spin" />
              <p>Loading machine support data...</p>
            </div>
          ) : (
            <>
              {activePage === "overview" && renderOverview()}
              {activePage === "components" && renderComponents()}
              {activePage === "errors" && renderErrors()}
              {activePage === "troubleshooting" && renderTroubleshooting()}
              {activePage === "workflows" && renderWorkflows()}
              {activePage === "incidents" && renderIncidents()}
            </>
          )}

        </div>

        <footer className="app-footer">
          <span>MachineCare · Industrial Machine Support</span>
          <span>
            Informational guidance only — not a machine control system
          </span>
        </footer>

      </main>

      {selectedComponent && (
        <Modal
          title="Component Details"
          onClose={() => setSelectedComponent(null)}
        >
          <span className="component-id">
            {selectedComponent.component_id}
          </span>

          <h2>{selectedComponent.component_name}</h2>

          {componentImages[selectedComponent.component_id]?.image ? (
            <img
              className="modal-component-image"
              src={componentImages[selectedComponent.component_id].image}
              alt={
                componentImages[selectedComponent.component_id].title ||
                selectedComponent.component_name
              }
              onError={(event) => {
                event.currentTarget.style.display = "none";

                const fallback = event.currentTarget.nextElementSibling;
                if (fallback) fallback.style.display = "flex";
              }}
            />
          ) : null}

          {!componentImages[selectedComponent.component_id]?.image && (
            <div className="component-image-placeholder modal-image">
              <ImageIcon size={34} />
              <span>Image not added yet</span>
            </div>
          )}

          {componentImages[selectedComponent.component_id]?.image && (
            <div
              className="component-image-placeholder modal-image"
              style={{ display: "none" }}
            >
              <ImageIcon size={34} />
              <span>Image could not be loaded</span>
            </div>
          )}

          <DetailRow
            label="Component ID"
            value={selectedComponent.component_id}
          />

          <DetailRow
            label="Component Name"
            value={selectedComponent.component_name}
          />

          <DetailRow
            label="Category"
            value={selectedComponent.category}
          />

          <DetailRow
            label="Documentation Status"
            value={selectedComponent.status}
          />

          <div className="information-note">
            <Info size={18} />
            <p>
              Operating principles, connections, location and maintenance
              instructions must be confirmed from actual machine documentation.
            </p>
          </div>
        </Modal>
      )}

      {selectedError && (
        <Modal
          title="Error Details"
          onClose={() => setSelectedError(null)}
        >
          <span className="component-id">
            {selectedError.error_id}
          </span>

          <h2>{selectedError.error_name}</h2>

          <DetailRow
            label="Error ID"
            value={selectedError.error_id}
          />

          <DetailRow
            label="Category"
            value={selectedError.category}
          />

          <DetailRow
            label="Related Component"
            value={selectedError.component}
          />

          <DetailRow
            label="Documentation Status"
            value={selectedError.status}
          />

          <div className="information-note">
            <CircleHelp size={18} />
            <p>
              Verify the meaning, causes and resolution against the actual
              machine error message and approved documentation.
            </p>
          </div>

          <button
            className="primary-button full-width"
            onClick={() => {
              setSelectedError(null);
              selectPage("troubleshooting");
            }}
          >
            Open Troubleshooting <ChevronRight size={17} />
          </button>
        </Modal>
      )}

      {selectedGuide && (
        <Modal
          title="Troubleshooting Guide"
          onClose={() => setSelectedGuide(null)}
        >
          <span className="component-id">
            {selectedGuide.guide_id}
          </span>

          <h2>{selectedGuide.error_id}</h2>

          <DetailRow
            label="Meaning"
            value={selectedGuide.meaning}
          />

          <DetailList title="Symptoms" items={selectedGuide.symptoms} />
          <DetailList
            title="Related Components"
            items={selectedGuide.related_components}
          />
          <DetailList
            title="Possible Causes"
            items={selectedGuide.possible_causes}
          />
          <DetailList
            title="Checking Steps"
            items={selectedGuide.checking_steps}
          />
          <DetailList
            title="Resolution Steps"
            items={selectedGuide.resolution_steps}
          />
          <DetailList
            title="Verification Steps"
            items={selectedGuide.verification_steps}
          />
          <DetailList
            title="Safety Precautions"
            items={selectedGuide.safety_precautions}
          />

          <div className="information-note">
            <ShieldCheck size={18} />
            <p>
              Follow only verified and approved machine procedures.
              Never bypass safety interlocks or perform electrical or
              robot interventions without authorization.
            </p>
          </div>
        </Modal>
      )}

      {showIncidentForm && (
        <Modal
          title="Report New Incident"
          onClose={() => setShowIncidentForm(false)}
        >
          <form
            className="incident-form"
            onSubmit={handleCreateIncident}
          >
            <label>
              Error

              <select
                required
                value={incidentForm.error_id}
                onChange={(e) =>
                  setIncidentForm((old) => ({
                    ...old,
                    error_id: e.target.value
                  }))
                }
              >
                <option value="">Select error</option>

                {errors.map((item) => (
                  <option key={item.error_id} value={item.error_id}>
                    {item.error_id} - {item.error_name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Machine Component

              <select
                required
                value={incidentForm.component_id}
                onChange={(e) =>
                  setIncidentForm((old) => ({
                    ...old,
                    component_id: e.target.value
                  }))
                }
              >
                <option value="">Select component</option>

                {components.map((item) => (
                  <option
                    key={item.component_id}
                    value={item.component_id}
                  >
                    {item.component_id} - {item.component_name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Reported By

              <input
                required
                value={incidentForm.reported_by}
                onChange={(e) =>
                  setIncidentForm((old) => ({
                    ...old,
                    reported_by: e.target.value
                  }))
                }
                placeholder="Operator or engineer name"
              />
            </label>

            <label>
              Incident Description

              <textarea
                required
                rows="4"
                value={incidentForm.description}
                onChange={(e) =>
                  setIncidentForm((old) => ({
                    ...old,
                    description: e.target.value
                  }))
                }
                placeholder="Describe what happened..."
              />
            </label>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowIncidentForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-button"
                disabled={savingIncident}
              >
                {savingIncident ? "Saving..." : "Save Incident"}
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
}
