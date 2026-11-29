import Troubleshooting from "./components/Troubleshooting";

import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Cpu,
  AlertTriangle,
  Wrench,
  ClipboardList,
  PlayCircle,
  Power,
  Search,
  RefreshCw,
  Plus,
  X,
  CheckCircle2,
  Clock3,
  Activity,
  Menu,
  ChevronRight,
  Image as ImageIcon,
  ShieldCheck,
  Info,
  CircleHelp
} from "lucide-react";

import { api } from "./services/api";
import { componentImages } from "./data/componentImages";
import ComponentDetail from "./components/ComponentDetail";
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

function statusClass(status = "") {
  const value = String(status).toLowerCase();

  if (value.includes("resolved") || value.includes("closed")) {
    return "status-resolved";
  }

  if (value.includes("progress")) {
    return "status-progress";
  }

  if (value.includes("open")) {
    return "status-open";
  }

  return "status-neutral";
}

function workflowSteps(data) {
  if (Array.isArray(data)) return data;

  return (
    data?.steps ||
    data?.startup_steps ||
    data?.shutdown_steps ||
    []
  );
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

function Modal({ title, onClose, children }) {
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="modal-content"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>

          <button className="icon-button" onClick={onClose}>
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
  return (
    <section className="detail-section">
      <h3>{title}</h3>

      {Array.isArray(items) && items.length ? (
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              {typeof item === "string"
                ? item
                : item.description || item.title || JSON.stringify(item)}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted-text">Not documented yet.</p>
      )}
    </section>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [components, setComponents] = useState([]);
  const [errors, setErrors] = useState([]);
  const [guides, setGuides] = useState([]);
  const [incidents, setIncidents] = useState([]);

  const [incidentSummary, setIncidentSummary] =
    useState(EMPTY_SUMMARY);

  const [startupSteps, setStartupSteps] = useState([]);
  const [shutdownSteps, setShutdownSteps] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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

  async function loadDashboardData(showLoader = true) {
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

      setComponents(Array.isArray(componentData) ? componentData : []);
      setErrors(Array.isArray(errorData) ? errorData : []);
      setGuides(Array.isArray(guideData) ? guideData : []);
      setIncidents(Array.isArray(incidentData) ? incidentData : []);

      setStartupSteps(workflowSteps(startupData));
      setShutdownSteps(workflowSteps(shutdownData));

      try {
        const summary = await api.getIncidentSummary();

        setIncidentSummary({
          ...EMPTY_SUMMARY,
          ...summary
        });
      } catch {
        const all = Array.isArray(incidentData)
          ? incidentData
          : [];

        setIncidentSummary({
          total_incidents: all.length,
          open_incidents: all.filter(
            item => item.status === "Open"
          ).length,
          in_progress_incidents: all.filter(
            item => item.status === "In Progress"
          ).length,
          resolved_incidents: all.filter(
            item => item.status === "Resolved"
          ).length
        });
      }
    } catch (error) {
      setErrorMessage(
        error?.message ||
        "Cannot connect to backend. Start the backend server and try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadDashboardData();
  }, []);

  function refreshData() {
    setRefreshing(true);
    loadDashboardData(false);
  }

  function selectPage(page) {
    setActivePage(page);
    setSearchTerm("");
    setSelectedComponent(null);
    setSelectedError(null);
    setSelectedGuide(null);
    setSidebarOpen(false);
  }

  const filteredComponents = useMemo(() => {
    return components.filter(item =>
      `${item.component_name || ""} ${item.component_id || ""} ${item.category || ""}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [components, searchTerm]);

  const filteredErrors = useMemo(() => {
    return errors.filter(item =>
      `${item.error_name || ""} ${item.error_id || ""} ${item.category || ""} ${item.component || ""}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [errors, searchTerm]);

  const filteredGuides = useMemo(() => {
    return guides.filter(item =>
      JSON.stringify(item)
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [guides, searchTerm]);

  const filteredIncidents = useMemo(() => {
    return incidents.filter(item =>
      `${item.incident_id || ""} ${item.error_id || ""} ${item.component_id || ""} ${item.reported_by || ""} ${item.description || ""} ${item.status || ""}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [incidents, searchTerm]);

  function openIncidentForm() {
    setIncidentForm({
      error_id: errors[0]?.error_id || "",
      component_id: components[0]?.component_id || "",
      reported_by: "Operator",
      description: ""
    });

    setShowIncidentForm(true);
  }

  async function handleCreateIncident(event) {
    event.preventDefault();

    if (
      !incidentForm.error_id ||
      !incidentForm.component_id ||
      !incidentForm.description.trim()
    ) {
      window.alert("Complete all required fields.");
      return;
    }

    setSavingIncident(true);

    try {
      await api.createIncident(incidentForm);

      setShowIncidentForm(false);

      await loadDashboardData(false);

      setActivePage("incidents");
    } catch (error) {
      window.alert(error?.message || "Unable to save incident.");
    } finally {
      setSavingIncident(false);
    }
  }

  async function handleIncidentStatus(incident, status) {
    let notes = incident.resolution_notes || "";

    if (status === "Resolved") {
      const answer = window.prompt(
        "Enter resolution notes:",
        notes
      );

      if (answer === null) return;

      notes = answer;
    }

    setUpdatingIncidentId(incident.incident_id);

    try {
      await api.updateIncident(incident.incident_id, {
        status,
        resolution_notes: notes
      });

      await loadDashboardData(false);
    } catch (error) {
      window.alert(error?.message || "Unable to update incident.");
    } finally {
      setUpdatingIncidentId(null);
    }
  }

  const SearchBox = ({ placeholder }) => (
    <div className="search-box">
      <Search size={18} />

      <input
        value={searchTerm}
        onChange={event => setSearchTerm(event.target.value)}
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
        <h2>{value}</h2>
      </div>
    </article>
  );

  function renderOverview() {
    return (
      <>
        <section className="welcome-section">
          <div>
            <span className="eyebrow">MACHINE SUPPORT CENTER</span>

            <h2>Machine Knowledge & Troubleshooting</h2>

            <p>
              Understand machine components, identify errors and
              review documented troubleshooting guidance.
            </p>
          </div>

          <div className="welcome-icon">
            <Cpu size={42} />
          </div>
        </section>

        <section className="stats-grid">
          <StatCard
            icon={<Cpu />}
            label="Machine Components"
            value={components.length}
          />

          <StatCard
            icon={<AlertTriangle />}
            label="Documented Errors"
            value={errors.length}
            color="orange"
          />

          <StatCard
            icon={<Wrench />}
            label="Troubleshooting Guides"
            value={guides.length}
            color="purple"
          />

          <StatCard
            icon={<ClipboardList />}
            label="Total Incidents"
            value={incidentSummary.total_incidents}
            color="green"
          />
        </section>

        <section className="content-grid">
          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Incident Overview</h3>
                <p>Current machine issue records</p>
              </div>

              <ClipboardList />
            </div>

            <div className="incident-summary-list">
              <div>
                <span className="summary-label">
                  <i className="summary-dot open" />
                  Open
                </span>
                <strong>{incidentSummary.open_incidents}</strong>
              </div>

              <div>
                <span className="summary-label">
                  <i className="summary-dot progress" />
                  In Progress
                </span>
                <strong>{incidentSummary.in_progress_incidents}</strong>
              </div>

              <div>
                <span className="summary-label">
                  <i className="summary-dot resolved" />
                  Resolved
                </span>
                <strong>{incidentSummary.resolved_incidents}</strong>
              </div>
            </div>

            <button
              className="primary-button"
              onClick={openIncidentForm}
            >
              <Plus size={17} />
              Report New Incident
            </button>
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h3>Quick Access</h3>
                <p>Frequently used sections</p>
              </div>

              <Activity />
            </div>

            <div className="quick-links">
              {[
                ["components", "Explore Components", <Cpu />],
                ["errors", "View Error Library", <AlertTriangle />],
                ["troubleshooting", "Troubleshooting Guides", <Wrench />],
                ["workflows", "Machine Workflows", <PlayCircle />]
              ].map(([id, label, icon]) => (
                <button
                  key={id}
                  onClick={() => selectPage(id)}
                >
                  {icon}
                  <span>{label}</span>
                  <ChevronRight size={17} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="panel recent-panel">
          <div className="panel-heading">
            <div>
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
              icon={<ClipboardList />}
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
                  {incidents.slice(0, 5).map(item => (
                    <tr key={item.incident_id}>
                      <td>{item.incident_id}</td>
                      <td>{item.error_id}</td>
                      <td>{item.reported_by}</td>
                      <td>
                        <span className={`status-badge ${statusClass(item.status)}`}>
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
      </>
    );
  }

  function renderComponents() {
    return (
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
            icon={<Cpu />}
            title="No components found"
            description="Try another search."
          />
        ) : (
          <div className="component-grid">
            {filteredComponents.map(item => (
              <article
                className="component-card"
                key={item.component_id}
              >
                {componentImages[item.component_id] ? (
                  <div className="component-image-wrapper">
                    <img
                      className="component-photo"
                      src={componentImages[item.component_id]?.image}
                      alt={item.component_name}
                      loading="lazy"
                      onError={event => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                ) : (
                  <div className="component-image-placeholder">
                    <ImageIcon size={34} />
                    <span>Image not added yet</span>
                  </div>
                )}

                <div className="component-card-content">
                  <span className="component-id">
                    {item.component_id}
                  </span>

                  <h3>{item.component_name}</h3>

                  <p>{item.category || "Machine Component"}</p>

                  <span className="status-badge status-neutral">
                    {item.status || "Needs confirmation"}
                  </span>

                  <button
                    className="secondary-button full-width"
                    onClick={() => setSelectedComponent(item)}
                  >
                    View Component Details
                    <ChevronRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </>
    );
  }

  function renderErrors() {
    return (
      <>
        <PageIntro
          title="Error Library"
          description="Search and understand the machine errors recorded in the error catalog."
        />

        <div className="toolbar">
          <SearchBox placeholder="Search error name or ID..." />
          <span className="result-count">
            {filteredErrors.length} errors
          </span>
        </div>

        {filteredErrors.length === 0 ? (
          <EmptyState
            icon={<AlertTriangle />}
            title="No errors found"
            description="No matching error records are available."
          />
        ) : (
          <div className="error-list">
            {filteredErrors.map(item => (
              <article className="error-card" key={item.error_id}>
                <div className="error-card-icon">
                  <AlertTriangle />
                </div>

                <div className="error-card-content">
                  <span className="component-id">{item.error_id}</span>

                  <h3>{item.error_name}</h3>

                  <p>
                    Component: {item.component || "Not specified"}
                  </p>

                  <span className="status-badge status-neutral">
                    {item.status || "Documentation pending"}
                  </span>
                </div>

                <button
                  className="secondary-button"
                  onClick={() => setSelectedError(item)}
                >
                  View Details
                  <ChevronRight size={16} />
                </button>
              </article>
            ))}
          </div>
        )}
      </>
    );
  }

  function renderWorkflows() {
    const steps =
      workflowType === "startup"
        ? startupSteps
        : shutdownSteps;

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
            <PlayCircle size={18} />
            Startup Workflow
          </button>

          <button
            className={workflowType === "shutdown" ? "active" : ""}
            onClick={() => setWorkflowType("shutdown")}
          >
            <Power size={18} />
            Shutdown Workflow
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

        {!steps.length ? (
          <EmptyState
            icon={<PlayCircle />}
            title="Workflow steps not available"
            description="Check the workflow JSON structure."
          />
        ) : (
          <div className="workflow-list">
            {steps.map((step, index) => {
              const label =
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
                      setCompletedSteps(old => ({
                        ...old,
                        [key]: !old[key]
                      }))
                    }
                    aria-label="Mark step complete"
                  >
                    {completedSteps[key] && (
                      <CheckCircle2 size={17} />
                    )}
                  </button>

                  <div className="workflow-step-number">
                    {index + 1}
                  </div>

                  <div className="workflow-step-content">
                    <h3>{label}</h3>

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
  }

  function renderIncidents() {
    return (
      <>
        <PageIntro
          title="Incident Records"
          description="Record machine problems and track their resolution status."
          action={
            <button
              className="primary-button"
              onClick={openIncidentForm}
            >
              <Plus size={17} />
              New Incident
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
            icon={<ClipboardList />}
            label="Total"
            value={incidentSummary.total_incidents}
          />

          <StatCard
            icon={<Clock3 />}
            label="Open"
            value={incidentSummary.open_incidents}
            color="orange"
          />

          <StatCard
            icon={<Activity />}
            label="In Progress"
            value={incidentSummary.in_progress_incidents}
            color="purple"
          />

          <StatCard
            icon={<CheckCircle2 />}
            label="Resolved"
            value={incidentSummary.resolved_incidents}
            color="green"
          />
        </section>

        {!filteredIncidents.length ? (
          <EmptyState
            icon={<ClipboardList />}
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
                  {filteredIncidents.map(item => (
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
                          className={`status-badge ${statusClass(item.status)}`}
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
                          onChange={event =>
                            handleIncidentStatus(
                              item,
                              event.target.value
                            )
                          }
                        >
                          <option>Open</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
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
  }

  const currentPage = NAVIGATION.find(
    item => item.id === activePage
  );

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <aside
        className={`sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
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
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-navigation">
          {NAVIGATION.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${
                  activePage === item.id ? "active" : ""
                }`}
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

            <div className="system-status">
              <span className="live-dot" />
              Local System
            </div>
          </div>
        </header>

        <div className="page-content">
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
              {activePage === "troubleshooting" && <Troubleshooting />}
              {activePage === "workflows" && renderWorkflows()}
              {activePage === "incidents" && renderIncidents()}
            </>
          )}
        </div>

        <footer className="app-footer">
          <span>
            MachineCare · Industrial Machine Support
          </span>

          <span>
            Informational guidance only — not a machine control system
          </span>
        </footer>
      </main>

      {selectedComponent && (
        <ComponentDetail
          component={selectedComponent}
          components={components}
          onSelectComponent={(nextComponent) =>
            setSelectedComponent(nextComponent)
          }
          onClose={() => setSelectedComponent(null)}
        />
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
              Verify the meaning, causes and resolution against
              the actual machine error message and approved documentation.
            </p>
          </div>

          <button
            className="primary-button full-width"
            onClick={() => {
              setSelectedError(null);
              selectPage("troubleshooting");
            }}
          >
            Open Troubleshooting
            <ChevronRight size={17} />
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

          <DetailList
            title="Symptoms"
            items={selectedGuide.symptoms}
          />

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
              Never bypass safety interlocks or perform electrical
              or robot interventions without authorization.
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
                onChange={event =>
                  setIncidentForm(old => ({
                    ...old,
                    error_id: event.target.value
                  }))
                }
              >
                <option value="">Select error</option>

                {errors.map(item => (
                  <option
                    key={item.error_id}
                    value={item.error_id}
                  >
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
                onChange={event =>
                  setIncidentForm(old => ({
                    ...old,
                    component_id: event.target.value
                  }))
                }
              >
                <option value="">Select component</option>

                {components.map(item => (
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
                onChange={event =>
                  setIncidentForm(old => ({
                    ...old,
                    reported_by: event.target.value
                  }))
                }
              />
            </label>

            <label>
              Incident Description

              <textarea
                required
                rows="4"
                value={incidentForm.description}
                onChange={event =>
                  setIncidentForm(old => ({
                    ...old,
                    description: event.target.value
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