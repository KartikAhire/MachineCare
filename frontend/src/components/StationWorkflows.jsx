
import React, { useState } from "react";
import {
  Power,
  PowerOff,
  ShieldAlert,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ClipboardCheck,
} from "lucide-react";

import "./StationWorkflows.css";

const IMAGE_PATH = "/images/";

const workflows = [
  {
    id: "startup",
    title: "Station Startup",
    subtitle: "Documented startup sequence",
    icon: Power,
    theme: "startup",
    steps: [
      {
        title: "Electrical Control Panel",
        image: "control-panel-buttons.jpg",
        instruction: "Identify the electrical control panel.",
        description:
          "Use this photograph to identify the station control panel. Check the panel condition and follow the approved startup checklist.",
        role: "Authorised personnel",
      },
      {
        title: "Main Electrical Switch",
        image: "main-electrical-switch.jpg",
        instruction: "Verify the main electrical switch.",
        description:
          "The control ON operation must be performed by authorised personnel according to the approved electrical startup procedure.",
        role: "Authorised personnel",
      },
      {
        title: "Industrial PC",
        image: "industrial-pc-advantech.jpg",
        instruction: "Check the industrial PC.",
        description:
          "Verify that the industrial PC has powered up and the display is available. Report any abnormal indication.",
        role: "Operator observation",
      },
      {
        title: "Python Inspection Software",
        image: "industrial-pc.jpg",
        instruction: "Open Python Inspection Software.",
        description:
          "Open the inspection application using the approved workstation procedure. Verify that the application loads correctly.",
        role: "Authorised software operator",
      },
      {
        title: "Vision Inspection Dashboard",
        image: "industrial-pc.jpg",
        instruction: "Open Microsoft Edge and the Vision Inspection URL.",
        description:
          "Wait for the dashboard to load. Verify that the inspection interface is visible before continuing.",
        role: "Operator observation",
      },
      {
        title: "Cobot Studio",
        image: "robot-cobot.jpg",
        instruction: "Check Cobot Studio.",
        description:
          "Verify that Cobot Studio is available. Enable, application selection, Blockly V3 and robot program operations must be handled by trained robot personnel.",
        role: "Authorised robot personnel",
      },
      {
        title: "Machine Mode Verification",
        image: "main-electrical-switch.jpg",
        instruction: "Verify the required machine mode.",
        description:
          "AUTO/MANUAL mode changes must follow the approved machine startup procedure and be performed by authorised personnel.",
        role: "Authorised personnel",
      },
      {
        title: "Reset and Start Controls",
        image: "start-reset-emergency.jpg",
        instruction: "Identify the Reset and Start controls.",
        description:
          "Verify that the machine is ready under the approved startup checklist. RESET and START operations require operator authorisation.",
        role: "Authorised operator",
      },
    ],
  },
  {
    id: "shutdown",
    title: "Station Shutdown",
    subtitle: "Documented station stopping sequence",
    icon: PowerOff,
    theme: "shutdown",
    steps: [
      {
        title: "HMI Cycle Stop Mode",
        image: "hmi.jpg",
        instruction: "Locate Cycle Stop Mode on the HMI.",
        description:
          "Documented navigation: Directory → Settings → Next → Cycle Stop Mode. Follow the approved controlled stopping procedure.",
        role: "Authorised operator",
      },
      {
        title: "Main Electrical Control",
        image: "main-electrical-switch.jpg",
        instruction: "Verify the main electrical control.",
        description:
          "Follow the approved shutdown sequence. Do not use electrical switching as a substitute for a controlled machine stop.",
        role: "Authorised personnel",
      },
      {
        title: "Industrial PC",
        image: "industrial-pc-advantech.jpg",
        instruction: "Check the industrial PC.",
        description:
          "Coordinate application closure with the machine shutdown process.",
        role: "Authorised software operator",
      },
      {
        title: "Inspection Applications",
        image: "industrial-pc.jpg",
        instruction:
          "Close the inspection applications according to the shutdown procedure.",
        description:
          "Your documented process includes stopping the Microsoft Edge dashboard and Python Inspection Software.",
        role: "Authorised software operator",
      },
      {
        title: "Cobot Status",
        image: "robot-cobot.jpg",
        instruction: "Verify the robot stopped condition.",
        description:
          "Robot stopping and program handling must follow the approved robot shutdown procedure.",
        role: "Authorised robot personnel",
      },
      {
        title: "Final Shutdown Verification",
        image: "main-electrical-switch.jpg",
        instruction: "Verify the final shutdown condition.",
        description:
          "AUTO/MANUAL selection and control OFF operations must be completed by authorised personnel under the approved shutdown and isolation procedure.",
        role: "Authorised personnel",
      },
    ],
  },
];

function WorkflowCard({ workflow }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [reviewed, setReviewed] = useState([]);

  const step = workflow.steps[currentStep];
  const Icon = workflow.icon;

  const progress = Math.round(
    (reviewed.length / workflow.steps.length) * 100
  );

  const markReviewed = () => {
    setReviewed((previous) =>
      previous.includes(currentStep)
        ? previous
        : [...previous, currentStep]
    );

    if (currentStep < workflow.steps.length - 1) {
      setCurrentStep((previous) => previous + 1);
    }
  };

  const resetWorkflow = () => {
    setCurrentStep(0);
    setReviewed([]);
  };

  return (
    <section className={`sw-card sw-${workflow.theme}`}>
      <div className="sw-heading">
        <div className="sw-icon">
          <Icon size={24} />
        </div>

        <div className="sw-heading-text">
          <span className="sw-kicker">MACHINE WORKFLOW</span>
          <h3>{workflow.title}</h3>
          <p>{workflow.subtitle}</p>
        </div>
      </div>

      <div className="sw-progress-area">
        <div className="sw-progress-heading">
          <span>REVIEW PROGRESS</span>
          <strong>{progress}%</strong>
        </div>

        <div className="sw-progress">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="sw-step-navigation">
        {workflow.steps.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={[
              "sw-dot",
              index === currentStep ? "active" : "",
              reviewed.includes(index) ? "done" : "",
            ].join(" ")}
            onClick={() => setCurrentStep(index)}
            title={item.title}
          >
            {reviewed.includes(index) ? (
              <CheckCircle2 size={17} />
            ) : (
              index + 1
            )}
          </button>
        ))}
      </div>

      <div className="sw-step-content" key={step.title}>
        <div className="sw-step-top">
          <span className="sw-step-number">
            STEP {String(currentStep + 1).padStart(2, "0")}
            <span> / {workflow.steps.length}</span>
          </span>

          <span className="sw-permission">{step.role}</span>
        </div>

        <h4>{step.title}</h4>

        <div className="sw-photo-frame">
          <img
            src={`${IMAGE_PATH}${step.image}`}
            alt={step.title}
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.parentElement.classList.add(
                "sw-image-missing"
              );
            }}
          />

          <span className="sw-photo-caption">
            <ClipboardCheck size={13} />
            {step.image}
          </span>
        </div>

        <div className="sw-instruction">
          <span className="sw-instruction-label">WHAT TO DO</span>
          <strong>{step.instruction}</strong>
          <p>{step.description}</p>
        </div>

        <div className="sw-safety-note">
          <ShieldAlert size={19} />
          <p>
            Reference guide only. Follow the approved site SOP and safety
            authorisation before operating the machine.
          </p>
        </div>

        <div className="sw-actions">
          <button
            type="button"
            className="sw-secondary"
            disabled={currentStep === 0}
            onClick={() => setCurrentStep((previous) => previous - 1)}
          >
            <ChevronLeft size={18} />
            Previous
          </button>

          {currentStep < workflow.steps.length - 1 ? (
            <button
              type="button"
              className="sw-primary"
              onClick={markReviewed}
            >
              Mark Reviewed
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              type="button"
              className="sw-primary"
              onClick={markReviewed}
            >
              <CheckCircle2 size={18} />
              Complete Review
            </button>
          )}
        </div>

        {progress === 100 && (
          <div className="sw-finished">
            <CheckCircle2 size={21} />
            <span>All workflow steps reviewed!</span>

            <button type="button" onClick={resetWorkflow}>
              <RotateCcw size={15} />
              Review Again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default function StationWorkflows() {
  return (
    <section className="sw-page">
      <div className="sw-page-heading">
        <div className="sw-heading-label">
          INDUSTRIAL MACHINE DOCUMENTATION
        </div>

        <h2>Station Operating Procedures</h2>

        <p>
          Follow the documented startup and shutdown workflow references
          before reviewing individual machine faults.
        </p>
      </div>

      <div className="sw-warning">
        <ShieldAlert size={23} />

        <div>
          <strong>Important Safety Notice</strong>
          <p>
            This application is an informational guide. It does not control
            the machine or replace approved operating procedures. Only
            authorised personnel may perform machine operations.
          </p>
        </div>
      </div>

      {workflows.map((workflow) => (
        <WorkflowCard key={workflow.id} workflow={workflow} />
      ))}
    </section>
  );
}
