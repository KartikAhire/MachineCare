
import React, { useState } from "react";
import { componentImages } from "../data/componentImages";
import { componentKnowledge } from "../data/componentKnowledge";
import { componentConnections } from "../data/componentConnections";

export default function ComponentDetail({
  component,
  components = [],
  onSelectComponent,
  onClose
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [speaking, setSpeaking] = useState(false);

  if (!component) return null;

  const id = component.component_id;
  const imageData = componentImages[id] || {};
  const knowledge = componentKnowledge[id] || {};
  const connections = componentConnections[id] || {};

  const title =
    imageData.title || component.component_name || "Machine Component";

  const image = imageData.image;

  const speakText = [
    title,
    knowledge.purpose,
    knowledge.working,
    ...(knowledge.problems || []),
    ...(knowledge.safety || []),
    ...(connections.connectedTo || []),
    ...(connections.receives || []),
    ...(connections.sends || []),
    connections.note
  ]
    .filter(Boolean)
    .join(". ");

  const speak = () => {
    if (!("speechSynthesis" in window)) {
      alert("Speech is not supported in this browser.");
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(speakText);
    utterance.lang = "en-IN";
    utterance.rate = 0.9;

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  const stopSpeech = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setSpeaking(false);
  };

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "working", label: "Working Principle" },
    { id: "connections", label: "Connections" },
    { id: "problems", label: "Common Problems" },
    { id: "checks", label: "Inspection Checks" },
    { id: "safety", label: "Safety" }
  ];

  const renderList = (items, emptyMessage) => {
    if (!items || items.length === 0) {
      return <p className="detail-empty">{emptyMessage}</p>;
    }

    return (
      <ul className="detail-list">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    );
  };

  return (
    <div
      className="component-detail-overlay"
      onClick={() => {
        stopSpeech();
        onClose();
      }}
    >
      <div
        className="component-detail-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="component-detail-header">
          <div>
            <span className="detail-id">{id}</span>
            <h2>{title}</h2>
            <p>{component.category || "Machine Component"}</p>
          </div>

          <button
            className="detail-close"
            onClick={() => {
              stopSpeech();
              onClose();
            }}
            aria-label="Close details"
          >
            ×
          </button>
        </div>

        <div className="component-detail-body">
          <div className="detail-image-panel">
            {image ? (
              <img
                src={image}
                alt={title}
                className="detail-main-image"
                onError={(event) => {
                  event.currentTarget.style.display = "none";

                  if (event.currentTarget.nextElementSibling) {
                    event.currentTarget.nextElementSibling.style.display =
                      "flex";
                  }
                }}
              />
            ) : null}

            <div
              className="detail-image-placeholder"
              style={{ display: image ? "none" : "flex" }}
            >
              <span>Image not available</span>
            </div>

            <div className="detail-image-caption">
              <strong>{title}</strong>
              <span>
                {imageData.description || "Machine component photograph"}
              </span>
            </div>
          </div>

          <div className="detail-action-row">
            <button
              className={`detail-voice-button ${speaking ? "active" : ""}`}
              onClick={speak}
            >
              {speaking ? "Stop Voice Guide" : "Listen to Explanation"}
            </button>

            <span className="detail-status">
              {component.status || "Information available"}
            </span>
          </div>

          <div className="detail-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={activeTab === tab.id ? "active" : ""}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="detail-content">
            {activeTab === "overview" && (
              <>
                <section className="detail-section">
                  <h3>Purpose of this component</h3>
                  <p>
                    {knowledge.purpose || "Purpose information is pending."}
                  </p>
                </section>

                <section className="detail-section">
                  <h3>Where is it located?</h3>
                  <p>
                    {knowledge.location ||
                      "Location information is pending verification."}
                  </p>
                </section>

                <section className="detail-section">
                  <h3>Input Signals</h3>
                  {renderList(
                    knowledge.inputs,
                    "Input information is not available."
                  )}
                </section>

                <section className="detail-section">
                  <h3>Output Signals</h3>
                  {renderList(
                    knowledge.outputs,
                    "Output information is not available."
                  )}
                </section>
              </>
            )}

            {activeTab === "working" && (
              <section className="detail-section">
                <h3>How does it work?</h3>
                <p>
                  {knowledge.working ||
                    "Working principle information is pending."}
                </p>
              </section>
            )}

            {activeTab === "connections" && (
              <div className="machine-flow-wrapper">
                <div className="machine-flow-heading">
                  <div>
                    <span className="machine-flow-eyebrow">
                      MACHINE ARCHITECTURE
                    </span>
                    <h3>Component Connection Map</h3>
                    <p>
                      Explore the documented input, output and component
                      relationships for this machine component.
                    </p>
                  </div>

                  <span className="machine-flow-id">{id}</span>
                </div>

                <div className="machine-flow-legend">
                  <span>
                    <i className="legend-dot input-dot"></i>
                    Input
                  </span>
                  <span>
                    <i className="legend-dot output-dot"></i>
                    Output
                  </span>
                  <span>
                    <i className="legend-dot connection-dot"></i>
                    Connected component
                  </span>
                </div>

                <div className="machine-flow-layout">
                  <section className="machine-flow-column input-column">
                    <div className="flow-column-heading">
                      <span className="flow-icon">↓</span>
                      <div>
                        <h4>Input</h4>
                        <small>Receives</small>
                      </div>
                    </div>

                    <div className="flow-items">
                      {connections.receives?.length ? (
                        connections.receives.map((item, index) => (
                          <div className="flow-item input-flow-item" key={index}>
                            <span className="flow-item-number">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </div>
                        ))
                      ) : (
                        <p className="detail-empty">
                          No input information available.
                        </p>
                      )}
                    </div>
                  </section>

                  <div className="flow-center-column">
                    <div className="flow-connector input-connector">
                      <span>INPUT FLOW</span>
                      <div className="flow-connector-line">
                        <i></i>
                      </div>
                    </div>

                    <div className="flow-main-node">
                      <div className="flow-node-top">
                        <span className="flow-node-symbol">⚙</span>
                        <span className="flow-node-status">
                          SELECTED COMPONENT
                        </span>
                      </div>

                      {image && (
                        <img
                          src={image}
                          alt={title}
                          className="flow-node-image"
                        />
                      )}

                      <h3>{title}</h3>
                      <span className="flow-node-id">{id}</span>

                      <p>
                        {knowledge.purpose ||
                          "Component purpose information is pending."}
                      </p>
                    </div>

                    <div className="flow-connector output-connector">
                      <span>OUTPUT FLOW</span>
                      <div className="flow-connector-line">
                        <i></i>
                      </div>
                    </div>
                  </div>

                  <section className="machine-flow-column output-column">
                    <div className="flow-column-heading">
                      <span className="flow-icon">↑</span>
                      <div>
                        <h4>Output</h4>
                        <small>Sends</small>
                      </div>
                    </div>

                    <div className="flow-items">
                      {connections.sends?.length ? (
                        connections.sends.map((item, index) => (
                          <div
                            className="flow-item output-flow-item"
                            key={index}
                          >
                            <span className="flow-item-number">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </div>
                        ))
                      ) : (
                        <p className="detail-empty">
                          No output information available.
                        </p>
                      )}
                    </div>
                  </section>
                </div>

                <section className="connected-components-section">
                  <div className="connected-section-heading">
                    <div>
                      <span className="machine-flow-eyebrow">
                        COMPONENT RELATIONSHIPS
                      </span>
                      <h4>Connected Components</h4>
                    </div>

                    <span className="connected-count">
                      {connections.connectedTo?.length || 0} Connections
                    </span>
                  </div>

                  <div className="connected-component-list">
                    {connections.connectedTo?.length ? (
                      connections.connectedTo.map((item, index) => (
                        <div className="connected-component-chip" key={index}>
                          <span className="connected-chip-icon">◈</span>
                          <span>{item}</span>
                        </div>
                      ))
                    ) : (
                      <p className="detail-empty">
                        Connection information is not available.
                      </p>
                    )}
                  </div>
                </section>

                {connections.note && (
                  <div className="connection-verification-note">
                    <span className="verification-icon">ⓘ</span>
                    <div>
                      <strong>Connection verification</strong>
                      <p>{connections.note}</p>
                    </div>
                  </div>
                )}

                <div className="machine-flow-disclaimer">
                  This is an informational component relationship map. It
                  does not represent verified electrical wiring, PLC logic,
                  safety circuits or actual signal routing.
                </div>
              </div>
            )}

            {activeTab === "problems" && (
              <section className="detail-section">
                <h3>Common Problems</h3>
                {renderList(
                  knowledge.problems,
                  "No problems documented yet."
                )}
              </section>
            )}

            {activeTab === "checks" && (
              <section className="detail-section">
                <h3>Inspection and Checking Steps</h3>
                {renderList(
                  knowledge.checks,
                  "No checking steps documented yet."
                )}
              </section>
            )}

            {activeTab === "safety" && (
              <section className="detail-section detail-safety">
                <h3>Safety Precautions</h3>
                {renderList(
                  knowledge.safety,
                  "No safety information documented yet."
                )}

                <div className="detail-warning">
                  Follow your approved machine procedures. This page is an
                  informational training guide, not permission to operate,
                  reset, repair or bypass machine safety systems.
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
