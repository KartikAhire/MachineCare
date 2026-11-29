
export const componentKnowledge = {
  "COMP-001": {
    purpose: "Distributes and manages electrical power for machine systems.",
    working: "Electrical power is supplied to the machine through the electrical distribution and control system. Individual circuits supply connected equipment.",
    location: "Electrical control cabinet. Exact location and internal layout require machine verification.",
    inputs: [
      "Incoming electrical power",
      "Control signals from connected systems"
    ],
    outputs: [
      "Power distribution to connected equipment",
      "Electrical control signals"
    ],
    problems: [
      "Machine does not power ON",
      "Power supply interruption",
      "Electrical protection device trips",
      "Control circuit does not respond"
    ],
    checks: [
      "Observe external power and status indicators.",
      "Check the HMI for displayed electrical or system alarms.",
      "Record any visible warning or fault indication.",
      "Ask authorized electrical maintenance personnel to inspect the panel."
    ],
    safety: [
      "Electrical panel inspection must be performed by authorized personnel.",
      "Never open an energized electrical panel without authorization.",
      "Never touch exposed electrical terminals.",
      "Follow the approved isolation and lockout/tagout procedure."
    ]
  },

  "COMP-002": {
    purpose: "Provides the operator with a graphical interface to monitor and interact with the machine.",
    working: "The HMI displays information received from the machine control system. It may show machine status, alarms, operating modes and process information.",
    location: "Operator-facing machine display.",
    inputs: [
      "Operator touch or button selections",
      "Machine status information",
      "Controller communication"
    ],
    outputs: [
      "Displayed machine information",
      "Operator commands to the control system"
    ],
    problems: [
      "HMI screen is blank",
      "HMI application does not respond",
      "Communication error",
      "Machine status is not updating"
    ],
    checks: [
      "Observe whether the display has power.",
      "Check whether the HMI application has loaded.",
      "Record any communication or system error.",
      "Compare displayed status with the actual machine condition.",
      "Report persistent communication problems to authorized maintenance personnel."
    ],
    safety: [
      "Read the displayed machine status before requesting an operation.",
      "Do not select unknown controls.",
      "Do not change machine parameters without authorization.",
      "Never assume a displayed status proves the machine is safe."
    ]
  },

  "COMP-003": {
    purpose: "Runs the computer applications used for machine inspection and supporting operations.",
    working: "The industrial PC executes configured software. The inspection application and related software are part of the computer-based workflow.",
    location: "Industrial computer or machine control cabinet. Confirm the exact installation location.",
    inputs: [
      "Power supply",
      "Camera data",
      "Operator input",
      "Network or device communication"
    ],
    outputs: [
      "Inspection software results",
      "Application status",
      "Data and communication signals"
    ],
    problems: [
      "PC does not start",
      "Inspection software does not open",
      "Application freezes",
      "Camera connection is missing",
      "Communication failure"
    ],
    checks: [
      "Observe the PC power and status indicators.",
      "Check whether the operating system has started.",
      "Check whether the inspection application is running.",
      "Record the exact application error message.",
      "Check the camera connection status in the approved software."
    ],
    safety: [
      "Do not disconnect industrial communication cables during operation without authorization.",
      "Do not terminate critical machine processes without approval.",
      "Do not modify application configuration or network settings without authorization."
    ]
  },

  "COMP-004": {
    purpose: "Performs programmed robotic movements for automated part handling.",
    working: "A collaborative robot follows its configured program and movement instructions. Its exact tasks, positions and sequence depend on the installed robot program.",
    location: "Robot installation area inside the machine enclosure.",
    inputs: [
      "Robot program",
      "Controller commands",
      "Sensor and system signals"
    ],
    outputs: [
      "Robot joint movement",
      "Tool movement",
      "Part handling actions"
    ],
    problems: [
      "Robot communication error",
      "Robot program stops",
      "Robot does not reach the expected position",
      "Robot reports an alarm",
      "Part is not picked correctly"
    ],
    checks: [
      "Observe the robot controller status.",
      "Record the exact robot alarm code.",
      "Check whether the robot application reports a communication problem.",
      "Observe whether the tool and part are correctly positioned.",
      "Refer the issue to an authorized robot programmer or maintenance engineer."
    ],
    safety: [
      "Keep clear of the robot working area.",
      "Never enter the robot operating area while automatic operation is active.",
      "Never bypass robot safety devices or interlocks.",
      "Robot recovery and program changes require authorized personnel."
    ]
  },

  "COMP-005": {
    purpose: "Captures images of parts for automated visual inspection.",
    working: "An industrial camera captures images when triggered by the configured inspection system. The software processes the captured image according to its inspection configuration.",
    location: "Camera mounting positions around the inspection station.",
    inputs: [
      "Power",
      "Trigger signals",
      "Part image and lighting conditions"
    ],
    outputs: [
      "Captured image data",
      "Camera connection and status information"
    ],
    problems: [
      "Camera is not detected",
      "No image is captured",
      "Image is blurred",
      "Image is too dark or too bright",
      "Camera communication error"
    ],
    checks: [
      "Check the camera count shown in the inspection software.",
      "Compare the detected camera count with the expected seven cameras.",
      "Record the camera number that is missing.",
      "Check visible cable or connector damage without touching live connections.",
      "Check image quality using the approved inspection interface."
    ],
    safety: [
      "Do not adjust camera mounts during machine operation.",
      "Do not disconnect camera cables without authorization.",
      "Do not change inspection parameters without approval."
    ]
  },

  "COMP-006": {
    purpose: "Organizes and feeds small parts into the machine process.",
    working: "A bowl feeder uses a configured feeding mechanism to orient and move parts toward its output track. The actual feeding mechanism depends on the installed design.",
    location: "Part feeding section of the machine.",
    inputs: [
      "Parts loaded into the bowl",
      "Electrical power or feeder drive",
      "Configured feeding control"
    ],
    outputs: [
      "Oriented parts",
      "Parts transferred toward the linear feeder"
    ],
    problems: [
      "Parts are not feeding",
      "Parts are stuck inside the bowl",
      "Incorrect part orientation",
      "Feeder stops unexpectedly",
      "Part supply becomes irregular"
    ],
    checks: [
      "Observe whether parts are available in the bowl.",
      "Observe whether parts are moving toward the outlet.",
      "Check for visible part accumulation or obstruction.",
      "Record whether the feeder has stopped or is feeding irregularly.",
      "Report unusual vibration or mechanical noise."
    ],
    safety: [
      "Never put fingers inside a running feeder.",
      "Do not remove jammed parts while the equipment is operating.",
      "Follow the approved isolation procedure before clearing a jam."
    ]
  },

  "COMP-007": {
    purpose: "Transfers parts from the bowl feeder toward the next machine station.",
    working: "The linear feeder moves parts along a track. Its movement and part-transfer timing depend on the installed feeder and machine control sequence.",
    location: "Track section after the bowl feeder.",
    inputs: [
      "Parts from bowl feeder",
      "Feeder drive or vibration",
      "Control signals"
    ],
    outputs: [
      "Parts transferred toward the next station"
    ],
    problems: [
      "Part does not move along the track",
      "Part gets stuck",
      "Feeding is irregular",
      "Part orientation changes",
      "Track becomes blocked"
    ],
    checks: [
      "Observe whether parts are reaching the linear track.",
      "Check for visible obstructions.",
      "Observe whether parts move consistently.",
      "Record the location where the part stops.",
      "Report abnormal feeder movement or noise."
    ],
    safety: [
      "Do not put fingers into a moving track.",
      "Do not clear a jam while the feeder is running.",
      "Do not change feeder settings without authorization."
    ]
  },

  "COMP-008": {
    purpose: "Provides vertical mechanical movement in the machine.",
    working: "An actuator converts its configured drive or control input into linear movement along its vertical axis. The exact actuator type and stroke must be confirmed from the installed hardware.",
    location: "Vertical movement assembly near the relevant machine station.",
    inputs: [
      "Actuator drive or supply",
      "Control signal",
      "Position feedback if installed"
    ],
    outputs: [
      "Vertical mechanical movement",
      "Position feedback if installed"
    ],
    problems: [
      "Vertical movement does not occur",
      "Movement is incomplete",
      "Actuator stops unexpectedly",
      "Position is incorrect",
      "Abnormal mechanical noise"
    ],
    checks: [
      "Observe the actuator's visible condition.",
      "Record whether the actuator moves fully or partially.",
      "Observe any related HMI alarm.",
      "Check for visible obstruction from a safe position.",
      "Ask authorized maintenance personnel to inspect its drive and feedback."
    ],
    safety: [
      "Keep hands away from moving actuator parts.",
      "Never stand under an unsupported moving assembly.",
      "Do not force actuator movement manually.",
      "Isolate the equipment according to approved procedures before maintenance."
    ]
  },

  "COMP-009": {
    purpose: "Provides horizontal mechanical movement for machine operations.",
    working: "The actuator produces linear movement along its horizontal axis. Its exact movement, stroke and control method depend on the installed actuator.",
    location: "Horizontal movement assembly near the relevant machine station.",
    inputs: [
      "Actuator drive or supply",
      "Control signal",
      "Position feedback if installed"
    ],
    outputs: [
      "Horizontal mechanical movement",
      "Position feedback if installed"
    ],
    problems: [
      "Horizontal movement does not occur",
      "Movement is incomplete",
      "Actuator stops unexpectedly",
      "Position is incorrect",
      "Mechanical obstruction"
    ],
    checks: [
      "Observe the actuator from a safe position.",
      "Record whether the movement is complete or incomplete.",
      "Check for related HMI alarms.",
      "Look for visible obstruction without entering the moving area.",
      "Report abnormal noise or movement to maintenance personnel."
    ],
    safety: [
      "Keep hands away from moving mechanisms.",
      "Do not manually force the actuator.",
      "Do not bypass sensors or safety interlocks.",
      "Use approved isolation procedures before maintenance."
    ]
  },

  "COMP-010": {
    purpose: "Provides controlled rotational movement and positioning.",
    working: "A servo system uses a motor and controller to achieve configured movement or position targets. The actual homing and positioning sequence depends on the machine configuration.",
    location: "Servo-driven machine mechanism. Confirm the exact motor mounting position.",
    inputs: [
      "Power supply",
      "Motion commands",
      "Position feedback"
    ],
    outputs: [
      "Controlled motor rotation",
      "Position and status feedback"
    ],
    problems: [
      "Servo alarm",
      "Motor does not move",
      "Positioning error",
      "Homing error",
      "Unexpected servo stop"
    ],
    checks: [
      "Record the exact servo alarm code.",
      "Observe the servo controller status.",
      "Check whether the HMI displays a position or homing alarm.",
      "Record when the problem occurs.",
      "Refer servo recovery and positioning checks to authorized personnel."
    ],
    safety: [
      "Servo systems can move unexpectedly.",
      "Keep clear of connected moving mechanisms.",
      "Do not change servo parameters without authorization.",
      "Do not perform homing or recovery without an approved procedure."
    ]
  },

  "COMP-011": {
    purpose: "Provides rotational movement or positioning within the machine process.",
    working: "A rotary mechanism moves a connected machine section or part around a rotational axis. The actual rotation sequence, direction and positioning method depend on the installed mechanism.",
    location: "Rotary mechanism assembly inside the machine station.",
    inputs: [
      "Drive or power supply, depending on the installed design",
      "Motion or control commands",
      "Position feedback, if installed"
    ],
    outputs: [
      "Rotational movement",
      "Position feedback, if installed"
    ],
    problems: [
      "Rotary mechanism does not rotate",
      "Rotation stops unexpectedly",
      "Positioning is incorrect",
      "Rotary movement is incomplete",
      "Abnormal noise or vibration"
    ],
    checks: [
      "Observe the rotary mechanism from a safe position.",
      "Record whether the mechanism completes its expected movement.",
      "Check the HMI for related alarms.",
      "Observe whether the mechanism appears obstructed without touching it.",
      "Refer drive and positioning faults to authorized maintenance personnel."
    ],
    safety: [
      "Keep hands and loose objects away from rotating parts.",
      "Never attempt to stop a moving mechanism by hand.",
      "Do not remove guards or bypass safety devices.",
      "Use the approved isolation procedure before maintenance."
    ]
  },

  "COMP-012": {
    purpose: "Provides dedicated operator controls for machine start, reset and emergency-related functions.",
    working: "These controls are used as part of the machine's configured operating and recovery interface. Their exact functions and sequence must be confirmed from the machine documentation.",
    location: "Operator control area of the machine. Refer to the start-reset-emergency photograph.",
    inputs: [
      "Operator button selection",
      "Machine control system status",
      "Safety and interlock signals, where configured"
    ],
    outputs: [
      "Start request, if configured",
      "Reset request, if configured",
      "Emergency stop signal, where applicable"
    ],
    problems: [
      "Start command does not respond",
      "Reset command does not clear an alarm",
      "Emergency stop remains active",
      "Button or indicator does not respond"
    ],
    checks: [
      "Identify each button using its physical label.",
      "Observe the corresponding indicator status.",
      "Record the machine alarm shown on the HMI.",
      "Check whether the machine is reporting an active safety condition.",
      "Refer persistent problems to authorized maintenance personnel."
    ],
    safety: [
      "Emergency Stop is a safety device, not a normal stopping method.",
      "Never bypass or disable emergency stop circuits.",
      "Do not repeatedly reset a machine without identifying the cause of the fault.",
      "Only follow the approved machine recovery procedure."
    ]
  },

  "COMP-013": {
    purpose: "Provides the operator with machine Control ON/OFF and Manual/Auto selection controls, along with an Emergency Stop.",
    working: "The panel contains a Control ON button, Control OFF button, Manual/Auto selector and Emergency Stop button. Their actual electrical functions and operating sequence depend on the machine control configuration.",
    location: "Front-facing operator control panel on the machine.",
    inputs: [
      "Control ON button selection",
      "Control OFF button selection",
      "Manual/Auto selector position",
      "Emergency Stop actuation"
    ],
    outputs: [
      "Control ON/OFF requests",
      "Manual or Auto mode selection signal",
      "Emergency stop safety signal"
    ],
    problems: [
      "Control ON does not respond",
      "Control OFF does not respond",
      "Manual/Auto mode does not change",
      "Emergency Stop remains active",
      "Control indicator does not illuminate"
    ],
    checks: [
      "Identify the four controls by their visible labels.",
      "Observe whether the Control ON indicator is illuminated.",
      "Record the current Manual/Auto selector position.",
      "Check the HMI for related alarms or status messages.",
      "Report any damaged or unresponsive control to authorized maintenance personnel."
    ],
    safety: [
      "Do not change operating mode while the machine is moving unless the approved procedure permits it.",
      "Never bypass the Emergency Stop or machine safety interlocks.",
      "Do not use Control ON as proof that the machine is ready for automatic operation.",
      "Only authorized personnel should investigate electrical control faults."
    ]
  },


  "COMP-014": {
    purpose: "Inspects the A-Hole feature of the valve piece.",
    working: "Camera 1 captures an image of the A-Hole area. The inspection software evaluates the captured image using its configured inspection criteria.",
    location: "Camera 1 inspection station.",
    inputs: ["Valve piece", "Camera trigger", "Lighting", "Camera power"],
    outputs: ["A-Hole image", "Inspection result", "Camera status"],
    problems: [
      "Camera 1 not detected",
      "A-Hole image missing",
      "A-Hole image blurred",
      "Incorrect inspection result",
      "Lighting problem"
    ],
    checks: [
      "Check whether Camera 1 is detected in the inspection software.",
      "Observe the A-Hole image.",
      "Check image clarity and lighting.",
      "Record the exact camera error.",
      "Refer inspection configuration problems to authorized personnel."
    ],
    safety: [
      "Do not adjust the camera mount during operation.",
      "Do not disconnect camera cables without authorization.",
      "Do not change inspection parameters without approval."
    ]
  },

  "COMP-015": {
    purpose: "Inspects the body face of the valve piece.",
    working: "Camera 2 captures the body face. The inspection software processes the image according to the configured inspection criteria.",
    location: "Camera 2 inspection station.",
    inputs: ["Valve piece", "Camera trigger", "Lighting", "Camera power"],
    outputs: ["Body face image", "Inspection result", "Camera status"],
    problems: [
      "Camera 2 not detected",
      "Body face image missing",
      "Image blurred",
      "Incorrect inspection result",
      "Lighting problem"
    ],
    checks: [
      "Check Camera 2 detection status.",
      "Observe the body face image.",
      "Check image clarity and lighting.",
      "Record the exact inspection error.",
      "Refer persistent problems to vision-system maintenance."
    ],
    safety: [
      "Do not touch moving machine parts.",
      "Do not adjust camera mounts during operation.",
      "Do not change inspection parameters without authorization."
    ]
  },

  "COMP-016": {
    purpose: "Inspects the top face of the valve piece.",
    working: "Camera 3 captures the top face image for software-based visual inspection.",
    location: "Camera 3 inspection station.",
    inputs: ["Valve piece", "Camera trigger", "Lighting", "Camera power"],
    outputs: ["Top face image", "Inspection result", "Camera status"],
    problems: [
      "Camera 3 not detected",
      "Top face image missing",
      "Image blurred",
      "Incorrect inspection result",
      "Uneven illumination"
    ],
    checks: [
      "Check Camera 3 detection status.",
      "Observe the top face image.",
      "Check image quality and lighting.",
      "Record any displayed camera alarm.",
      "Refer software-related problems to authorized personnel."
    ],
    safety: [
      "Do not adjust camera mounting during operation.",
      "Do not disconnect live camera connections.",
      "Do not modify inspection settings without authorization."
    ]
  },

  "COMP-017": {
    purpose: "Inspects the seat area of the valve piece.",
    working: "Camera 4 captures the seat area. The inspection software evaluates the image using configured criteria.",
    location: "Camera 4 inspection station.",
    inputs: ["Valve piece", "Camera trigger", "Lighting", "Camera power"],
    outputs: ["Seat image", "Inspection result", "Camera status"],
    problems: [
      "Camera 4 not detected",
      "Seat image missing",
      "Image out of focus",
      "Incorrect inspection result",
      "Lighting problem"
    ],
    checks: [
      "Check Camera 4 detection status.",
      "Observe the seat image.",
      "Check focus and illumination.",
      "Record the displayed inspection error.",
      "Refer persistent faults to authorized vision-system personnel."
    ],
    safety: [
      "Do not reach into the inspection station during operation.",
      "Do not adjust camera mounts without authorization.",
      "Do not change inspection parameters without approval."
    ]
  },

  "COMP-018": {
    purpose: "Inspects the Z-Hole feature of the valve piece.",
    working: "Camera 5 captures the Z-Hole area for image-based inspection.",
    location: "Camera 5 inspection station.",
    inputs: ["Valve piece", "Camera trigger", "Lighting", "Camera power"],
    outputs: ["Z-Hole image", "Inspection result", "Camera status"],
    problems: [
      "Camera 5 not detected",
      "Z-Hole image missing",
      "Image blurred",
      "Incorrect inspection result",
      "Camera communication error"
    ],
    checks: [
      "Check Camera 5 detection status.",
      "Observe the Z-Hole image.",
      "Check image clarity and lighting.",
      "Record the exact software error.",
      "Refer camera communication faults to authorized personnel."
    ],
    safety: [
      "Do not touch camera wiring during operation.",
      "Do not change camera configuration without authorization.",
      "Follow approved maintenance procedures."
    ]
  },

  "COMP-019": {
    purpose: "Inspects the outer surfaces of the valve piece.",
    working: "Camera 6 captures the configured outer surface area for visual inspection.",
    location: "Camera 6 inspection station.",
    inputs: ["Valve piece", "Camera trigger", "Lighting", "Camera power"],
    outputs: ["Outer surface image", "Inspection result", "Camera status"],
    problems: [
      "Camera 6 not detected",
      "Outer surface image missing",
      "Image blurred",
      "Incomplete surface image",
      "Incorrect inspection result"
    ],
    checks: [
      "Check Camera 6 detection status.",
      "Observe the captured outer surface image.",
      "Check image clarity and illumination.",
      "Record any missing image or camera alarm.",
      "Refer inspection faults to authorized personnel."
    ],
    safety: [
      "Keep clear of moving machine mechanisms.",
      "Do not adjust camera mounts during operation.",
      "Do not modify inspection settings without approval."
    ]
  },

  "COMP-020": {
    purpose: "Inspects the bottom face of the valve piece.",
    working: "Camera 7 captures the bottom face image for configured visual inspection.",
    location: "Camera 7 bottom face inspection station.",
    inputs: ["Valve piece", "Camera trigger", "Lighting", "Camera power"],
    outputs: ["Bottom face image", "Inspection result", "Camera status"],
    problems: [
      "Camera 7 not detected",
      "Bottom face image missing",
      "Image blurred",
      "Incorrect inspection result",
      "Camera communication error"
    ],
    checks: [
      "Check Camera 7 detection status.",
      "Observe the bottom face image.",
      "Check image quality and lighting.",
      "Record the exact camera error.",
      "Refer persistent faults to authorized vision-system personnel."
    ],
    safety: [
      "Do not reach into the camera mounting area while equipment is moving.",
      "Do not disconnect camera cables during operation.",
      "Do not modify inspection parameters without approval."
    ]
  },

  "COMP-021": {
    purpose: "Detects whether a valve piece is present at its configured machine position.",
    working: "The sensor detects a part and provides a corresponding signal to the machine control system. The exact sensing technology and signal logic must be verified from the installed sensor.",
    location: "Part detection position on the machine.",
    inputs: ["Part presence", "Sensor power supply"],
    outputs: ["Part detection signal", "Sensor status indication"],
    problems: [
      "Part not detected",
      "Sensor indicator does not illuminate",
      "False part detection",
      "Sensor signal missing",
      "Intermittent detection"
    ],
    checks: [
      "Observe the sensor indicator from a safe position.",
      "Check whether the HMI reports a part-present alarm.",
      "Record whether the issue occurs consistently or intermittently.",
      "Check for visible sensor damage or contamination.",
      "Ask authorized maintenance personnel to verify sensor alignment and signals."
    ],
    safety: [
      "Do not touch the sensor wiring during machine operation.",
      "Do not bypass the sensor.",
      "Never use a manual signal or workaround to defeat part detection.",
      "Electrical testing must be performed by authorized personnel."
    ]
  },

  "COMP-022": {
    purpose: "Provides an emergency-stop function for the robot system.",
    working: "When actuated, the emergency-stop device requests the configured safety response through the robot safety system. The actual stopping architecture must be verified from approved safety documentation.",
    location: "Yellow emergency-stop enclosure associated with the robot.",
    inputs: ["Physical emergency-stop actuation"],
    outputs: ["Emergency-stop safety signal", "Robot safety-system status"],
    problems: [
      "Emergency stop remains active",
      "Robot does not become ready",
      "Emergency-stop device appears damaged",
      "Safety-system alarm",
      "Emergency-stop status is not recognized"
    ],
    checks: [
      "Observe the emergency-stop button condition.",
      "Record the robot controller safety alarm.",
      "Check the displayed safety status.",
      "Report damaged or abnormal emergency-stop devices.",
      "Refer inspection and recovery to authorized robot safety personnel."
    ],
    safety: [
      "Emergency stop is a safety device.",
      "Never bypass, bridge or disable its circuit.",
      "Never use emergency-stop reset as a substitute for identifying the hazard.",
      "Only authorized personnel may perform safety-system recovery."
    ]
  },

  "COMP-023": {
    purpose: "Provides the output collection area for inspected OK and NOK valve pieces.",
    working: "The inspection system determines an inspection result. The machine's configured handling and sorting arrangement directs the corresponding part to its designated collection area. The exact sorting sequence requires machine verification.",
    location: "Part output and collection area.",
    inputs: [
      "Inspected valve piece",
      "Inspection result",
      "Configured part-handling sequence"
    ],
    outputs: [
      "OK parts collection",
      "NOK parts rejection collection"
    ],
    problems: [
      "Part does not reach the output area",
      "Part enters the incorrect collection area",
      "OK/NOK sorting mismatch",
      "Output area becomes full",
      "Part gets stuck during transfer"
    ],
    checks: [
      "Observe the physical OK and NOK collection areas.",
      "Check the inspection result recorded for the part.",
      "Record any mismatch between the displayed result and actual collection area.",
      "Observe whether the output area is obstructed.",
      "Refer sorting-sequence faults to authorized maintenance personnel."
    ],
    safety: [
      "Do not reach into a moving sorting mechanism.",
      "Do not remove jammed parts while the machine is operating.",
      "Follow approved isolation procedures before clearing an obstruction.",
      "Never manually override safety or sorting interlocks."
    ]
  },

  "COMP-024": {
    purpose: "Supports the demagnetising process for parts.",
    working: "The unit is identified as a demagnetising device from the supplied machine information. Its actual operating principle, activation sequence and part path must be confirmed from its nameplate and approved machine documentation.",
    location: "Demagnetising station. Confirm the exact position in the machine.",
    inputs: [
      "Part supplied to the demagnetising station",
      "Electrical supply, if applicable",
      "Configured process command, if applicable"
    ],
    outputs: [
      "Processed part",
      "Unit status, if available"
    ],
    problems: [
      "Demagnetising unit does not operate",
      "Unit status is not available",
      "Part does not pass through the station",
      "Process interruption",
      "Abnormal warning indication"
    ],
    checks: [
      "Observe the unit's external status indicators.",
      "Record any displayed alarm or warning.",
      "Check the physical part-transfer path from a safe position.",
      "Verify the unit identification and operating instructions.",
      "Refer electrical and process faults to authorized maintenance personnel."
    ],
    safety: [
      "Follow the equipment manufacturer's safety instructions.",
      "Observe magnetic-field warning labels.",
      "Keep magnetic-sensitive objects and devices away as required by the equipment instructions.",
      "Do not open or service the unit while energized.",
      "Do not change process settings without authorization."
    ]
  }
};


