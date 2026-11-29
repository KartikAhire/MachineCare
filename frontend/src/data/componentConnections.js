
export const componentConnections = {
  "COMP-001": {
    connectedTo: ["HMI", "Industrial PC", "Machine Control System", "Power Distribution System", "Safety System"],
    receives: ["Incoming electrical power", "Control signals", "Safety-related signals"],
    sends: ["Power distribution", "Electrical control supply", "Power to connected machine systems"],
    note: "The electrical control panel distributes electrical power and supports machine electrical systems. Verify actual wiring, protective devices, and safety circuits using approved electrical drawings."
  },

  "COMP-002": {
    connectedTo: ["Industrial PC", "Machine Control System", "Operator"],
    receives: ["Machine status", "Machine alarms", "Inspection results", "Operator input"],
    sends: ["Displayed machine information", "Configured start requests", "Configured reset requests", "Other operator control requests"],
    note: "The HMI is used by the operator to monitor machine information and request machine operations. The exact controller communication path and individual control functions must be verified using approved machine documentation."
  },

  "COMP-003": {
    connectedTo: ["Industrial Cameras", "HMI", "Inspection Software", "Machine Control System", "Data Storage System"],
    receives: ["Camera images", "Operator input", "Inspection software data", "Machine status information", "Camera communication data"],
    sends: ["Inspection results", "OK/NOK classification data", "Application status", "Inspection reports", "Stored inspection images", "Data to connected applications"],
    note: "The Industrial PC runs or supports inspection applications and processes camera-related data. Confirm the actual software architecture, storage location, and controller communication interfaces."
  },

  "COMP-004": {
    connectedTo: ["Machine Control System", "Part Handling Station", "Sensors", "Robot Controller", "Operator Safety System"],
    receives: ["Robot program instructions", "Configured movement commands", "Sensor information", "Part handling requests", "Controller communication"],
    sends: ["Robot movement", "Part handling operations", "Robot status", "Position information"],
    note: "The cobot performs programmed part-handling operations. Actual robot sequences, controller interfaces, operating modes, and safety arrangements must be verified from approved robot documentation."
  },

  "COMP-005": {
    connectedTo: ["Industrial PC", "Inspection Software", "Lighting System", "Camera Trigger System", "Machine Control System"],
    receives: ["Electrical power", "Camera trigger signals", "Lighting conditions", "Part images within the camera field of view"],
    sends: ["Captured image data", "Camera status", "Image acquisition information"],
    note: "The machine has seven cameras according to the supplied project information. Each camera captures images for inspection. Verify individual camera numbers, mounting positions, triggers, and communication connections."
  },

  "COMP-006": {
    connectedTo: ["Linear Feeder", "Part Supply System", "Machine Control System"],
    receives: ["Unoriented parts", "Feeder drive or power", "Configured control signals", "Part supply"],
    sends: ["Oriented parts", "Parts toward the linear feeder", "Feeding status where available"],
    note: "The bowl feeder supplies and orients parts before transferring them to the next feeding stage. Confirm the actual bowl mechanism, drive arrangement, and sensor locations."
  },

  "COMP-007": {
    connectedTo: ["Bowl Feeder", "Next Machine Station", "Part Detection Sensors", "Machine Control System"],
    receives: ["Parts from the bowl feeder", "Feeder control signals", "Part detection information"],
    sends: ["Parts toward the next station", "Part transfer information", "Feeding status where available"],
    note: "The linear feeder transfers parts from the bowl feeder toward the next machine station. Verify the actual part-transfer sequence and installed sensors."
  },

  "COMP-008": {
    connectedTo: ["Machine Mechanism", "Actuator Drive", "Position Sensors", "Machine Control System"],
    receives: ["Drive supply", "Configured movement commands", "Position feedback if installed"],
    sends: ["Vertical movement", "Position information if available", "Actuator status where available"],
    note: "The vertical actuator provides up-and-down movement in the machine mechanism. Verify its actual drive type, movement range, sensors, and mechanical function."
  },

  "COMP-009": {
    connectedTo: ["Machine Mechanism", "Actuator Drive", "Position Sensors", "Machine Control System"],
    receives: ["Drive supply", "Configured movement commands", "Position feedback if installed"],
    sends: ["Horizontal movement", "Position information if available", "Actuator status where available"],
    note: "The horizontal actuator provides side-to-side movement in the machine mechanism. Verify its actual drive type, movement range, sensors, and mechanical function."
  },

  "COMP-010": {
    connectedTo: ["Servo Drive", "Rotary Mechanism", "Machine Control System", "Position Feedback System"],
    receives: ["Electrical power", "Motion commands", "Position feedback signals", "Configured speed and position references"],
    sends: ["Controlled rotational movement", "Position information", "Motion feedback"],
    note: "The servo motor provides controlled motion through its drive system. Confirm the installed servo model, drive, feedback device, and rotary mechanism arrangement."
  },

  "COMP-011": {
    connectedTo: ["Servo System", "Machine Mechanism", "Position Sensors", "Machine Control System"],
    receives: ["Motion drive", "Configured control commands", "Position feedback if installed"],
    sends: ["Rotational movement", "Part positioning", "Position feedback if installed"],
    note: "The rotary mechanism provides rotational positioning or movement. Verify the actual mechanical arrangement, drive system, and positioning sequence."
  },

  "COMP-012": {
    connectedTo: ["Machine Control System", "Safety System", "Operator Control Panel"],
    receives: ["Operator button selections", "Configured control requests"],
    sends: ["Configured start requests", "Configured reset requests", "Emergency stop signal where applicable"],
    note: "Start, reset, and emergency stop controls have different functions. Emergency stop is part of the machine safety system. Never bypass safety devices or use reset as a substitute for resolving a safety condition."
  },

  "COMP-013": {
    connectedTo: ["Machine Control System", "Operator", "Safety System", "Electrical Control Panel", "HMI"],
    receives: ["Operator selections", "Machine status information", "Control system feedback"],
    sends: ["Configured operator control requests", "Machine operation selections", "Safety-related signals where applicable"],
    note: "The operator control panel provides physical controls and machine status indications. Verify the function of every physical switch, indicator, and safety device using approved machine documentation."
  },

  "COMP-014": {
    connectedTo: ["Industrial PC", "Inspection Software", "Lighting System", "Camera Trigger System"],
    receives: ["Camera power", "Trigger information if used", "A-hole image within the camera field of view"],
    sends: ["Camera 1 captured image", "Image acquisition information", "Camera status where available"],
    note: "Camera 1 is assigned to A-hole inspection according to the supplied camera mapping. Confirm its actual mounting, lighting, trigger, and communication connections."
  },

  "COMP-015": {
    connectedTo: ["Industrial PC", "Inspection Software", "Lighting System", "Camera Trigger System"],
    receives: ["Camera power", "Trigger information if used", "Body-face image within the camera field of view"],
    sends: ["Camera 2 captured image", "Image acquisition information", "Camera status where available"],
    note: "Camera 2 is assigned to body-face inspection according to the supplied camera mapping. Confirm its actual mounting, lighting, trigger, and communication connections."
  },

  "COMP-016": {
    connectedTo: ["Industrial PC", "Inspection Software", "Lighting System", "Camera Trigger System"],
    receives: ["Camera power", "Trigger information if used", "Top-face image within the camera field of view"],
    sends: ["Camera 3 captured image", "Image acquisition information", "Camera status where available"],
    note: "Camera 3 is assigned to top-face inspection according to the supplied camera mapping. Confirm its actual mounting, lighting, trigger, and communication connections."
  },

  "COMP-017": {
    connectedTo: ["Industrial PC", "Inspection Software", "Lighting System", "Camera Trigger System"],
    receives: ["Camera power", "Trigger information if used", "Seat image within the camera field of view"],
    sends: ["Camera 4 captured image", "Image acquisition information", "Camera status where available"],
    note: "Camera 4 is assigned to seat inspection according to the supplied camera mapping. Confirm its actual mounting, lighting, trigger, and communication connections."
  },

  "COMP-018": {
    connectedTo: ["Industrial PC", "Inspection Software", "Lighting System", "Camera Trigger System"],
    receives: ["Camera power", "Trigger information if used", "Z-hole image within the camera field of view"],
    sends: ["Camera 5 captured image", "Image acquisition information", "Camera status where available"],
    note: "Camera 5 is assigned to Z-hole inspection according to the supplied camera mapping. Confirm its actual mounting, lighting, trigger, and communication connections."
  },

  "COMP-019": {
    connectedTo: ["Industrial PC", "Inspection Software", "Lighting System", "Camera Trigger System"],
    receives: ["Camera power", "Trigger information if used", "Outer-surface images within the camera field of view"],
    sends: ["Camera 6 captured images", "Image acquisition information", "Camera status where available"],
    note: "Camera 6 is assigned to outer-surface inspection according to the supplied camera mapping. Confirm its actual mounting, lighting, trigger, and communication connections."
  },

  "COMP-020": {
    connectedTo: ["Industrial PC", "Inspection Software", "Lighting System", "Camera Trigger System"],
    receives: ["Camera power", "Trigger information if used", "Bottom-face image within the camera field of view"],
    sends: ["Camera 7 captured image", "Image acquisition information", "Camera status where available"],
    note: "Camera 7 is assigned to bottom-face inspection according to the supplied camera mapping. Confirm its actual mounting, lighting, trigger, and communication connections."
  },

  "COMP-021": {
    connectedTo: ["Machine Control System", "Part Handling Station", "Inspection Station"],
    receives: ["Electrical power if required", "Part presence at its detection area"],
    sends: ["Part detection status", "Presence or absence information"],
    note: "The part-present sensor detects whether a part is present at a particular location. Confirm its sensor type, mounting position, wiring, and controller input from machine documentation."
  },

  "COMP-022": {
    connectedTo: ["Robot Safety System", "Robot Controller", "Operator Safety System"],
    receives: ["Manual emergency-stop activation"],
    sends: ["Emergency-stop-related safety signal"],
    note: "This device is associated with the robot emergency-stop function. Its exact safety circuit and stopping behavior must be verified by qualified personnel using approved safety documentation. Never bypass or modify it."
  },

  "COMP-023": {
    connectedTo: ["Part Handling Station", "Inspection System", "OK Parts Collection Area", "NOK Parts Collection Area"],
    receives: ["Inspected OK parts", "Inspected NOK parts", "Part sorting information where provided"],
    sends: ["Collected OK parts", "Collected NOK parts", "Separated part output"],
    note: "The output bins are documented as the collection area for inspected OK and NOK valve pieces. Confirm how parts are physically routed into each bin and which mechanism performs the sorting."
  },

  "COMP-024": {
    connectedTo: ["Part Processing Area", "Machine Control System", "Part Handling Station"],
    receives: ["Parts to be processed", "Electrical supply if required", "Process enable or control information if installed"],
    sends: ["Processed parts", "Demagnetised parts if the unit performs demagnetisation", "Status information where available"],
    note: "The equipment is identified as a demagnetising unit from the supplied component information. Confirm its actual process, operating principle, part flow, and electrical connections from its nameplate and approved documentation."
  }
};
