
export const componentImages = {
  "COMP-001": {
    image: "/images/control-panel-buttons.jpg",
    title: "Electrical Control Panel",
    description: "Main electrical control and power distribution system."
  },

  "COMP-002": {
    image: "/images/hmi.jpg",
    title: "Human Machine Interface (HMI)",
    description: "Operator interface for monitoring machine status, alarms and operation requests."
  },

  "COMP-003": {
    image: "/images/industrial-pc-advantech.jpg",
    title: "Industrial PC",
    description: "Runs inspection software and supports machine vision operations."
  },

  "COMP-004": {
    image: "/images/robot-cobot.jpg",
    title: "Collaborative Robot (Cobot)",
    description: "Handles automated part movement and positioning.",
    supportingImages: [
      {
        image: "/images/robot-emergency-stop.jpg",
        title: "Robot Emergency Stop",
        description: "Emergency stop control for the robot system."
      }
    ]
  },

  "COMP-005": {
    image: "/images/industrial-camera.jpg",
    title: "Industrial Camera System",
    description: "Seven industrial cameras capture different part surfaces for visual inspection.",
    supportingImages: [
      {
        image: "/images/camera-1-a-hole.jpg",
        title: "Camera 1 - A Hole"
      },
      {
        image: "/images/camera-2-body-face.jpg",
        title: "Camera 2 - Body Face"
      },
      {
        image: "/images/camera-3-top-face.jpg",
        title: "Camera 3 - Top Face"
      },
      {
        image: "/images/camera-4-seat.jpg",
        title: "Camera 4 - Seat"
      },
      {
        image: "/images/camera-5-z-hole.jpg",
        title: "Camera 5 - Z Hole"
      },
      {
        image: "/images/camera-6-outer-surfaces.jpg",
        title: "Camera 6 - Outer Surfaces"
      },
      {
        image: "/images/camera-7-bottom-face.jpg",
        title: "Camera 7 - Bottom Face"
      }
    ]
  },

  "COMP-006": {
    image: "/images/bowl-feeder.jpg",
    title: "Bowl Feeder",
    description: "Feeds and organizes parts before they move to the next station."
  },

  "COMP-007": {
    image: "/images/linear-feeder.jpg",
    title: "Linear Feeder",
    description: "Transfers parts along the feeding track."
  },

  "COMP-008": {
    image: "/images/vertical-actuator.jpg",
    title: "Vertical Actuator",
    description: "Provides vertical mechanical movement."
  },

  "COMP-009": {
    image: "/images/horizontal-actuator.jpg",
    title: "Horizontal Actuator",
    description: "Provides horizontal mechanical movement."
  },

  "COMP-010": {
    image: "/images/servo-motor.jpg",
    title: "Servo Motor",
    description: "Provides controlled rotational movement and positioning."
  },

  "COMP-011": {
    image: "/images/rotary-mechanism.jpg",
    title: "Rotary Mechanism",
    description: "Provides rotational movement for the machine mechanism."
  },

  "COMP-012": {
    image: "/images/start-reset-emergency.jpg",
    title: "Start, Reset and Emergency Controls",
    description: "Operator controls for machine operation. Emergency functions must follow approved safety procedures."
  },

  "COMP-013": {
    image: "/images/main-electrical-switch.jpg",
    title: "Operator Control Panel",
    description: "Provides physical operator controls and machine power-related interfaces."
  }
};


// Additional machine images.
// These are supporting items, not separate component catalog entries yet.

export const supportingMachineImages = {
  sensors: [
    {
      image: "/images/part-present-sensor.jpg",
      title: "Part Present Sensor",
      description: "Detects whether a part is present at a machine position."
    }
  ],

  robotSafety: [
    {
      image: "/images/robot-emergency-stop.jpg",
      title: "Robot Emergency Stop",
      description: "Emergency stop device associated with the robot system."
    }
  ],

  partHandling: [
    {
      image: "/images/ok-nok-parts-output.jpg",
      title: "OK and NOK Parts Output",
      description: "Common output area for accepted and rejected parts."
    }
  ],

  demagnetizing: [
    {
      image: "/images/demagnetising-unit.jpg",
      title: "Demagnetizing Unit",
      description: "Equipment used for the demagnetizing process."
    }
  ],

  machineOverview: {
    image: "/images/full-machine.jpg",
    title: "Complete Inspection Machine",
    description: "Overall view of the automated inspection machine."
  }
};
