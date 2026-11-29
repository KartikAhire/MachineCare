
import StationWorkflows from "./StationWorkflows";
import React, { useMemo, useState } from "react";
import {
  Search,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ShieldAlert,
  Info,
  Wrench,
  ClipboardList,
  Image as ImageIcon
} from "lucide-react";

const IMG = "/images/";

const guides = [
  {
    id: "TS-001",
    title: "Cobot Not Moving from Pickup",
    component: "Cobot / Robot",
    steps: [
      {
        title: "Open the HMI Directory and Settings",
        image: "hmi.jpg",
        role: "Operator observation",
        actions: [
          "Look at the HMI screen.",
          "Identify the Directory option.",
          "The documented navigation is Directory → Settings → Next.",
          "Locate Cycle Stop Mode. Do not change the setting unless authorised."
        ]
      },
      {
        title: "Identify the Reset and Start controls",
        image: "start-reset-emergency.jpg",
        role: "Authorised technician",
        actions: [
          "Identify the Reset, Start and Emergency Stop controls.",
          "Your notes mention pressing Reset during this recovery.",
          "Reset is not a substitute for identifying the cause of a robot fault.",
          "Use the site's approved recovery procedure."
        ]
      },
      {
        title: "Check the Auto / Manual selector",
        image: "main-electrical-switch.jpg",
        role: "Authorised technician only",
        actions: [
          "Identify the main electrical selector shown in the photograph.",
          "Your notes mention an Auto-to-Manual change.",
          "Do not change the operating mode unless the responsible technician has confirmed the station is safe.",
          "Part removal requires approved isolation and safeguarding."
        ]
      },
      {
        title: "Check the robot in Cobot Studio",
        image: "robot-cobot.jpg",
        role: "Robot technician",
        actions: [
          "Open the approved Cobot Studio application on the machine PC.",
          "Check the robot connection and displayed alarm.",
          "Your notes mention checking the robot Stop / Run state.",
          "Only an authorised robot technician may perform the recovery and return the machine to Auto."
        ]
      }
    ],
    note: "The original notes mention Cycle Stop Mode OFF, returning to Auto, Reset and Start. These are technician-controlled recovery actions. Follow the approved machine sequence; do not perform them from this guide alone."
  },
  {
    id: "TS-002",
    title: "Vertical Actuator Fault",
    component: "Vertical Actuator",
    steps: [
      {
        title: "Check the HMI alarm",
        image: "hmi.jpg",
        role: "Operator",
        actions: [
          "Open the HMI screen and record the exact vertical actuator alarm.",
          "Your notes identify Settings → Next → Cycle Stop Mode.",
          "Do not change the mode without the approved recovery procedure."
        ]
      },
      {
        title: "Identify the Reset controls",
        image: "start-reset-emergency.jpg",
        role: "Authorised technician",
        actions: [
          "Identify the Reset and Start controls.",
          "Your notes mention Reset as part of the recovery.",
          "Do not repeatedly reset an unexplained actuator fault."
        ]
      },
      {
        title: "Inspect the actuator and part position",
        image: "vertical-actuator.jpg",
        role: "Operator observation / Maintenance",
        actions: [
          "Observe the vertical actuator from a safe position.",
          "Your notes mention a short piece or part obstructing the movement.",
          "Your notes also mention checking whether the horizontal actuator has retained or transferred the part.",
          "Only authorised personnel may isolate the machine and remove an obstruction."
        ]
      }
    ],
    note: "The notes mention Cycle Stop Mode OFF followed by Reset and Start. This final recovery must be completed only under the approved site procedure."
  },
  {
    id: "TS-003",
    title: "Horizontal Actuator Fault",
    component: "Horizontal Actuator",
    steps: [
      {
        title: "Locate Cycle Stop Mode on the HMI",
        image: "hmi.jpg",
        role: "Operator observation",
        actions: [
          "Open the HMI Directory.",
          "Navigate to Settings → Next.",
          "Locate Cycle Stop Mode.",
          "Your notes mention switching this mode ON during the recovery."
        ]
      },
      {
        title: "Identify the Reset control",
        image: "start-reset-emergency.jpg",
        role: "Authorised technician",
        actions: [
          "Identify the Reset button.",
          "Your notes mention Reset after Cycle Stop Mode is enabled.",
          "Use only the approved recovery sequence."
        ]
      },
      {
        title: "Inspect the horizontal actuator",
        image: "horizontal-actuator.jpg",
        role: "Operator observation / Maintenance",
        actions: [
          "Observe the horizontal actuator and its position.",
          "Check for a visible obstruction from a safe location.",
          "Your notes mention removing the part from the station.",
          "Part removal must be performed by authorised personnel after approved isolation."
        ]
      },
      {
        title: "Verify the recovery",
        image: "start-reset-emergency.jpg",
        role: "Authorised technician",
        actions: [
          "Your notes mention Cycle Stop Mode OFF.",
          "They also mention Reset and Start.",
          "The responsible technician must verify the actuator area is clear and all safeguards are restored before any restart."
        ]
      }
    ],
    note: "Do not use Reset or Start to force an actuator through an unresolved obstruction."
  },
  {
    id: "TS-004",
    title: "Servo Motor Error",
    component: "Servo Motor",
    steps: [
      {
        title: "Locate Cycle Stop Mode",
        image: "hmi.jpg",
        role: "Operator observation",
        actions: [
          "Open HMI → Directory → Settings → Next.",
          "Locate Cycle Stop Mode.",
          "Your notes mention enabling Cycle Stop Mode and then Reset.",
          "Mode changes and reset actions are authorised-technician tasks."
        ]
      },
      {
        title: "Identify the Auto / Manual selector",
        image: "main-electrical-switch.jpg",
        role: "Authorised technician",
        actions: [
          "Identify the selector shown in the photograph.",
          "Your notes mention changing Auto to Manual.",
          "Only the responsible technician may change the mode under the approved procedure."
        ]
      },
      {
        title: "Find the Servo Motor menu",
        image: "hmi.jpg",
        role: "Authorised technician",
        actions: [
          "Your notes describe HMI → Directory → Manual.",
          "Find Servo Motor in the displayed list.",
          "Your notes identify Homing, Absolute Mode and Position options.",
          "Record the displayed alarm and values. Do not change them without the approved servo procedure."
        ]
      },
      {
        title: "Servo homing and position inspection",
        image: "servo-motor.jpg",
        role: "Qualified servo technician only",
        actions: [
          "Your notes mention checking the servo error and Homing.",
          "They also mention checking the motor wiring and position values.",
          "The written position range is unclear and must be verified against the approved machine parameter sheet.",
          "Never touch, hold or adjust moving motor wiring.",
          "Do not enter a test position or command motor movement using this guide."
        ]
      },
      {
        title: "Verify servo recovery",
        image: "rotary-mechanism.jpg",
        role: "Qualified servo technician",
        actions: [
          "Verify the servo alarm has cleared using the approved procedure.",
          "Confirm the mechanism is in its specified safe position.",
          "Your notes mention returning Manual to Auto, Reset and Start.",
          "The technician must verify safeguards and machine readiness before restart."
        ]
      }
    ],
    note: "Servo homing, Absolute Mode, position commands and wiring checks can cause unexpected movement. This guide deliberately does not provide unverified position values or movement commands."
  },
  {
    id: "TS-005",
    title: "Linear Feeder Error",
    component: "Linear Feeder",
    steps: [
      {
        title: "Observe the linear feeder",
        image: "linear-feeder.jpg",
        role: "Operator",
        actions: [
          "Observe whether parts are moving along the linear feeder.",
          "Check whether parts are accumulating or whether the track appears empty.",
          "Do not reach into the feeder."
        ]
      },
      {
        title: "Check the bowl feeder supply",
        image: "bowl-feeder.jpg",
        role: "Operator",
        actions: [
          "Observe whether parts are available in the bowl feeder.",
          "Check whether parts are reaching the linear feeder.",
          "Record whether the supply is continuous or interrupted."
        ]
      },
      {
        title: "Check the feeder sensor",
        image: "part-present-sensor.jpg",
        role: "Operator observation / Maintenance",
        actions: [
          "Identify the part detection sensor.",
          "Observe its indicator only if it is safely visible.",
          "A technician should inspect sensor operation and the configured signal."
        ]
      }
    ],
    note: "Your notes identify part availability in the bowl and linear feeder and checking whether the linear feeder sensor is working."
  },
  {
    id: "TS-006",
    title: "Part Not Reached in Linear Feeder",
    component: "Linear Feeder / Sensor",
    steps: [
      {
        title: "Check whether the part is present",
        image: "linear-feeder.jpg",
        role: "Operator",
        actions: [
          "Observe the expected part location.",
          "Record whether a part is present or missing.",
          "Do not reach into a moving feeder."
        ]
      },
      {
        title: "Identify the part-present sensor",
        image: "part-present-sensor.jpg",
        role: "Operator observation",
        actions: [
          "Locate the part-present sensor.",
          "Observe its indicator if safely visible.",
          "Do not move, adjust or bypass the sensor."
        ]
      },
      {
        title: "Check upstream part supply",
        image: "bowl-feeder.jpg",
        role: "Operator",
        actions: [
          "Observe whether parts are available in the bowl feeder.",
          "Record whether the part is missing at the source or further along the track.",
          "Ask maintenance to inspect a sensor or feeder fault."
        ]
      }
    ],
    note: "Your notes mention checking part availability and the sensor. They also mention that a short piece may be lying on the way."
  },
  {
    id: "TS-007",
    title: "Vertical Actuator Dropping Part",
    component: "Vertical Actuator / Gripper",
    steps: [
      {
        title: "Observe the dropped part",
        image: "vertical-actuator.jpg",
        role: "Operator",
        actions: [
          "Observe whether the part has fallen or is missing.",
          "Record the stage at which the part was dropped.",
          "Do not reach into the machine to retrieve it."
        ]
      },
      {
        title: "Observe the gripping mechanism",
        image: "robot-cobot.jpg",
        role: "Operator observation",
        actions: [
          "Observe the gripper and part position from a safe location.",
          "Your notes mention checking whether the vertical actuator is gripping the part properly.",
          "Do not touch or adjust the gripper."
        ]
      },
      {
        title: "Technician inspection",
        image: "vertical-actuator.jpg",
        role: "Maintenance",
        actions: [
          "A qualified technician should inspect the holding mechanism.",
          "Check the approved grip and part-detection diagnostics.",
          "Use the approved isolation procedure before physical inspection."
        ]
      }
    ],
    note: "Your notes specifically say to check whether the vertical actuator is gripping the part properly."
  },
  {
    id: "TS-008",
    title: "Waiting for Signal / Camera",
    component: "Camera System / Inspection Software",
    steps: [
      {
        title: "Read the waiting message",
        image: "hmi.jpg",
        role: "Operator",
        actions: [
          "Record the exact waiting message shown on the HMI or dashboard.",
          "Identify which camera or signal is mentioned.",
          "Record the machine cycle stage."
        ]
      },
      {
        title: "Check the inspection dashboard",
        image: "industrial-camera.jpg",
        role: "Operator",
        actions: [
          "Observe whether the required camera image is visible.",
          "Check whether the dashboard displays a waiting or disconnected status.",
          "Do not change inspection settings."
        ]
      },
      {
        title: "Technician checks the signal",
        image: "part-present-sensor.jpg",
        role: "Automation / Vision technician",
        actions: [
          "Your notes mention checking the signal connection.",
          "They also mention checking the actual actuator position.",
          "A qualified technician must inspect the configured signal and feedback."
        ]
      }
    ],
    note: "Your notes mention checking the signal, camera and actual actuator position. The exact signal name is not specified."
  },
  {
    id: "TS-009",
    title: "Inspection Software License Error",
    component: "Inspection Software / Industrial PC",
    steps: [
      {
        title: "Identify the computer",
        image: "industrial-pc-advantech.jpg",
        role: "Operator",
        actions: [
          "Locate the Advantech Industrial Computer 510.",
          "Record the exact software licence warning.",
          "Do not open the PC enclosure."
        ]
      },
      {
        title: "Record the software message",
        image: "industrial-pc.jpg",
        role: "Operator",
        actions: [
          "Record the inspection application name.",
          "Note whether the application opens or refuses to start.",
          "Keep the error message for the software administrator."
        ]
      },
      {
        title: "Contact the responsible person",
        image: "industrial-pc-advantech.jpg",
        role: "Software administrator",
        actions: [
          "Your notes say to contact the responsible senior or software administrator.",
          "The authorised administrator should verify the licence.",
          "Do not use unofficial licence files or bypass licence protection."
        ]
      }
    ],
    note: "Your handwritten note says to contact the senior / responsible person when a licence error appears."
  },
  {
    id: "TS-010",
    title: "PC Automatic Shutdown",
    component: "Industrial PC",
    steps: [
      {
        title: "Observe the industrial PC",
        image: "industrial-pc-advantech.jpg",
        role: "Operator",
        actions: [
          "Check whether the PC is off, restarting or displaying an error.",
          "Record the time of shutdown.",
          "Do not open the PC or electrical panel."
        ]
      },
      {
        title: "Record the power condition",
        image: "industrial-pc.jpg",
        role: "Operator observation",
        actions: [
          "Record whether the display is blank.",
          "Note whether any indicator light is visible.",
          "Do not unplug or reconnect cables."
        ]
      },
      {
        title: "Electrical and PC inspection",
        image: "control-panel-buttons.jpg",
        role: "Qualified electrical / IT technician",
        actions: [
          "Your notes mention checking whether a wire has become loose.",
          "A qualified technician must inspect the PC supply and connections.",
          "Your notes also mention the PC Start button; follow the approved restart procedure only after the cause is checked."
        ]
      }
    ],
    note: "Electrical wiring inspection is technician-only. Never open or work inside an energised panel."
  },
  {
    id: "TS-011",
    title: "Storage Full",
    component: "Industrial PC / Storage",
    steps: [
      {
        title: "Identify the industrial PC",
        image: "industrial-pc-advantech.jpg",
        role: "Operator",
        actions: [
          "Locate the industrial PC.",
          "Record the storage-full warning.",
          "Note the time and application displaying the warning."
        ]
      },
      {
        title: "Check available storage",
        image: "industrial-pc.jpg",
        role: "Authorised IT user",
        actions: [
          "Your notes mention checking storage in the PC.",
          "An authorised user should identify which drive or storage location is full.",
          "Do not delete production images or inspection logs."
        ]
      },
      {
        title: "Review storage retention",
        image: "industrial-pc-advantech.jpg",
        role: "IT / Software administrator",
        actions: [
          "Review approved image and log retention rules.",
          "Archive or remove data only under the approved retention policy.",
          "Verify that the inspection application can save new records."
        ]
      }
    ],
    note: "Your notes say that when storage becomes full, the station may stop completely. Check the PC storage and escalate to IT."
  },
  {
    id: "TS-012",
    title: "Repeated NOK for 5 Parts",
    component: "Inspection System / Quality",
    steps: [
      {
        title: "Read the HMI warning",
        image: "hmi.jpg",
        role: "Operator",
        actions: [
          "Record the displayed alarm.",
          "Confirm whether five consecutive parts have been classified NOK.",
          "Do not bypass the quality rule."
        ]
      },
      {
        title: "Identify the rejected parts",
        image: "ok-nok-parts-output.jpg",
        role: "Operator",
        actions: [
          "Follow the site's OK / NOK separation procedure.",
          "Keep rejected parts traceable.",
          "Do not manually classify a NOK part as OK."
        ]
      },
      {
        title: "Review inspection images",
        image: "industrial-camera.jpg",
        role: "Quality / Vision technician",
        actions: [
          "Your notes mention checking the alarm and timing on the HMI.",
          "Compare the relevant inspection images.",
          "Ask Quality to confirm whether the parts are genuinely defective."
        ]
      }
    ],
    note: "Your notes mention five consecutive NOK parts and checking the alarm and timing on the HMI."
  },
  {
    id: "TS-013",
    title: "Only 6 of 7 Cameras Detected",
    component: "Seven-Camera Vision System",
    steps: [
      {
        title: "Identify all seven camera views",
        image: "industrial-camera.jpg",
        role: "Operator",
        actions: [
          "Compare the expected camera views.",
          "Camera 1: A-Hole.",
          "Camera 2: Body Face.",
          "Camera 3: Top Face.",
          "Camera 4: Seat.",
          "Camera 5: Z-Hole.",
          "Camera 6: Outer Surfaces.",
          "Camera 7: Bottom Face."
        ]
      },
      {
        title: "Find the missing camera view",
        image: "camera-7-bottom-face.jpg",
        role: "Operator",
        actions: [
          "Record which camera number is missing.",
          "Check whether its image is absent from the dashboard.",
          "Do not disable the missing camera."
        ]
      },
      {
        title: "Inspect the camera connection",
        image: "industrial-camera.jpg",
        role: "Vision / Electrical technician",
        actions: [
          "Your notes mention checking the wires of all cameras.",
          "They also mention checking the indicator light on each camera.",
          "Only an authorised technician may inspect or reconnect camera wiring using the approved isolation procedure."
        ]
      }
    ],
    note: "Your notes say that if only six cameras are detected, identify the missing camera and have the technician inspect the connections and indicator lights."
  },
  {
    id: "TS-014",
    title: "Python Communication Error",
    component: "Python Inspection Software / Industrial PC",
    steps: [
      {
        title: "Locate the industrial PC",
        image: "industrial-pc-advantech.jpg",
        role: "Operator",
        actions: [
          "Identify the Advantech Industrial Computer 510.",
          "Record the exact communication error.",
          "Do not open the PC enclosure."
        ]
      },
      {
        title: "Observe the inspection dashboard",
        image: "industrial-camera.jpg",
        role: "Operator",
        actions: [
          "Check whether the Vision Inspection Dashboard is visible.",
          "Observe whether the seven camera views are displayed.",
          "Record any waiting, disconnected or error message."
        ]
      },
      {
        title: "Check HMI status",
        image: "hmi.jpg",
        role: "Operator",
        actions: [
          "Observe the HMI status indicators.",
          "Your HMI photograph includes actuator, rotary indexer, servo and Python status indicators.",
          "Record which indicator or alarm is abnormal. A colour alone does not confirm the cause."
        ]
      },
      {
        title: "Software recovery",
        image: "industrial-pc.jpg",
        role: "Software / Automation technician",
        actions: [
          "Your handwritten notes mention Microsoft Edge and Python inspection software.",
          "They also mention checking Cobot Studio status.",
          "An authorised technician must follow the approved software recovery sequence.",
          "Do not terminate processes or restart machine services without authorisation."
        ]
      }
    ],
    note: "Your notes describe HMI Cycle Stop Mode, Reset, Auto / Manual, Microsoft Edge, Python inspection software and robot status. These machine recovery actions must be verified and performed only by authorised personnel."
  }
];

function Photo({ src, title }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="mc-photo-missing">
        <ImageIcon size={28} />
        <span>Photo not found</span>
        <small>{src}</small>
      </div>
    );
  }

  return (
    <img
      className="mc-guide-photo"
      src={`${IMG}${src}`}
      alt={title}
      onError={() => setFailed(true)}
    />
  );
}

export default function Troubleshooting() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState([]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();

    if (!q) return guides;

    return guides.filter(guide =>
      `${guide.id} ${guide.title} ${guide.component}`
        .toLowerCase()
        .includes(q)
    );
  }, [search]);

  function openGuide(guide) {
    setSelected(guide);
    setStepIndex(0);
    setCompleted([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeGuide() {
    setSelected(null);
    setStepIndex(0);
    setCompleted([]);
  }

  if (selected) {
    const total = selected.steps.length;
    const step = selected.steps[stepIndex];
    const percent = Math.round((completed.length / total) * 100);
    const isDone = completed.includes(stepIndex);

    return (
      <main className="mc-troubleshooting">
        <button className="mc-back" onClick={closeGuide}>
          <ArrowLeft size={17} />
          All troubleshooting topics
        </button>

        <header className="mc-guide-header">
          <span className="mc-eyebrow">
            {selected.id} · MACHINECARE GUIDE
          </span>
          <h1>{selected.title}</h1>
          <p>{selected.component}</p>
        </header>

        <section className="mc-progress-panel">
          <div className="mc-progress-top">
            <div>
              <span>YOUR PROGRESS</span>
              <h2>Step {stepIndex + 1} of {total}</h2>
            </div>
            <strong>{percent}%</strong>
          </div>

          <div className="mc-progress-track">
            <div style={{ width: `${percent}%` }} />
          </div>

          <div className="mc-step-dots">
            {selected.steps.map((s, i) => (
              <button
                key={i}
                className={`${i === stepIndex ? "active" : ""} ${
                  completed.includes(i) ? "done" : ""
                }`}
                onClick={() => setStepIndex(i)}
                title={s.title}
              >
                {completed.includes(i)
                  ? <CheckCircle2 size={18} />
                  : i + 1}
              </button>
            ))}
          </div>
        </section>

        <article className="mc-step-panel">
          <div className="mc-step-heading">
            <span>STEP {stepIndex + 1}</span>
            <span className="mc-role">{step.role}</span>
          </div>

          <h2>{step.title}</h2>

          <Photo src={step.image} title={step.title} />

          <div className="mc-instruction">
            <h3>
              <ClipboardList size={19} />
              What to do / what to check
            </h3>

            <ol>
              {step.actions.map((action, i) => (
                <li key={i}>{action}</li>
              ))}
            </ol>
          </div>

          <div className="mc-safety-note">
            <ShieldAlert size={20} />
            <p>
              Follow the approved site procedure. Never bypass a safety
              device or enter a hazardous machine area. Machine recovery,
              electrical work and motion commands require authorised personnel.
            </p>
          </div>

          <div className="mc-step-actions">
            <button
              className="mc-secondary"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex(v => v - 1)}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <button
              className="mc-primary"
              onClick={() => {
                if (!isDone) {
                  setCompleted(v => [...v, stepIndex]);
                }

                if (stepIndex < total - 1) {
                  setStepIndex(v => v + 1);
                }
              }}
            >
              {stepIndex === total - 1
                ? (isDone ? "Completed" : "Complete guide")
                : (isDone ? "Next step" : "Complete step")}

              <CheckCircle2 size={18} />
            </button>
          </div>

          {stepIndex === total - 1 && (
            <div className="mc-guide-note">
              <Info size={19} />
              <p>{selected.note}</p>
            </div>
          )}
        </article>

        <section className="mc-guide-summary">
          <h3>Guide completion</h3>
          <p>
            {completed.length} of {total} steps completed.
          </p>

          {completed.length === total && (
            <div className="mc-complete-message">
              <CheckCircle2 size={20} />
              All guide steps have been reviewed. This does not certify that
              the machine is safe or ready for production.
            </div>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="mc-troubleshooting">

      {/* Station Startup and Shutdown workflows */}
      <StationWorkflows />

      <header className="mc-guide-header">
        <span className="mc-eyebrow">
          MACHINECARE · OPERATOR SUPPORT
        </span>
        <h1>Troubleshooting Guides</h1>
        <p>
          Choose an error and follow its photograph-based instructions.
        </p>
      </header>

      <div className="mc-search">
        <Search size={20} />

        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search error, component or ID..."
        />

        <span>{filtered.length} topics</span>
      </div>

      <div className="mc-guide-grid">
        {filtered.map(guide => (
          <article className="mc-guide-card" key={guide.id}>
            <div className="mc-card-top">
              <span>{guide.id}</span>
              <Wrench size={20} />
            </div>

            <h3>{guide.title}</h3>
            <p>{guide.component}</p>

            <div className="mc-card-bottom">
              <span>{guide.steps.length} visual steps</span>

              <button onClick={() => openGuide(guide)}>
                Open guide
                <ChevronRight size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mc-empty">
          No matching topic found.
        </div>
      )}

      <div className="mc-footer-warning">
        <ShieldAlert size={20} />
        <p>
          MachineCare is an information and documentation tool only.
          It does not control the PLC, HMI, robot, servo or machine.
          Follow Bosch site procedures and authorised instructions.
        </p>
      </div>
    </main>
  );
}
