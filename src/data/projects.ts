export type Project = {
  id: string;
  title: string;
  location: string;
  systemType: string;
  role: string;
  scope: string;
  technologies: string[];
  description: string;
};

// Editable placeholders — replace with real, non-confidential project summaries.
export const projects: Project[] = [
  {
    id: "commercial-tower-bms",
    title: "Commercial Tower BMS Upgrade",
    location: "Gulf region",
    systemType: "BMS / HVAC Controls",
    role: "Project lead",
    scope: "Design, estimation, and delivery oversight",
    technologies: ["Trane Tracer SC+", "BACnet/IP", "VAV", "Chiller plant"],
    description:
      "Editable placeholder — describe the project scope, challenge, and outcome without disclosing confidential client details.",
  },
  {
    id: "mixed-use-retrofit",
    title: "Mixed-Use Development Controls Retrofit",
    location: "Gulf region",
    systemType: "BMS Retrofit / Integration",
    role: "Estimation & technical documentation",
    scope: "Controls migration and multi-vendor integration",
    technologies: ["BACnet MS/TP", "Modbus RTU", "VFDs", "Energy metering"],
    description:
      "Editable placeholder — describe the project scope, challenge, and outcome without disclosing confidential client details.",
  },
  {
    id: "hospital-critical-systems",
    title: "Healthcare Facility Critical Systems Panel",
    location: "Gulf region",
    systemType: "VFD Panel / Commercial Documentation",
    role: "Commercial documentation & coordination",
    scope: "Panel specification and submittal management",
    technologies: ["VFD", "Trane Symbio 500", "Commissioning"],
    description:
      "Editable placeholder — describe the project scope, challenge, and outcome without disclosing confidential client details.",
  },
];

export const projectDisclosurePrinciple =
  "Project information shown here is presented for professional demonstration and does not disclose confidential client information.";
