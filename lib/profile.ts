export const profile = {
  name: "Sindhuja Rao",
  title: "Quality Engineer, CSQA",
  // specific, grounded summary - no aspirational filler
  summary:
    "I verify and validate regulated products in pharma and medical devices. Seven years of writing protocols, running V&V, and keeping the documentation trail an auditor can follow.",
  location: "San Francisco Bay Area",
  relocation: "Open to relocating anywhere in the US",
  status: "Available for full-time roles",
  email: "sindhujapallepogu@gmail.com",
  linkedin: "https://www.linkedin.com/in/sindhuja-rao-44b710284",
  linkedinHandle: "in/sindhuja-rao",
  resumePath: "/resume.pdf",
  photo: "/sindhuja.jpg",
  // controlled-document header metadata
  docNo: "QE-SR-001",
  rev: "C",
  effective: "Jun 2026",
};

export const about = [
  "Quality engineer with seven years across pharmaceutical, medical-device, and healthcare-services organizations in the US and India.",
  "My work is verification and validation of regulated products: designing the test strategy, authoring and executing protocols, and maintaining the traceability and documentation that audits depend on.",
  "I move comfortably between hardware and software quality - reading schematics in OrCAD and Altium Designer, validating electronics, and applying CSQA software-quality practice from requirement to release.",
];

export type Competency = {
  skill: string;
  domain: string;
  applied: string;
};

// a real QA competency matrix instead of invented percentage bars
export const competencies: Competency[] = [
  {
    skill: "Verification & Validation (V&V)",
    domain: "Regulated products",
    applied: "Protocols, IQ / OQ / PQ, requirement traceability",
  },
  {
    skill: "Software Quality (CSQA)",
    domain: "Process & lifecycle",
    applied: "Certified Software Quality Analyst practice end to end",
  },
  {
    skill: "Altium Designer",
    domain: "Hardware",
    applied: "PCB review and electronics validation",
  },
  {
    skill: "OrCAD",
    domain: "Hardware",
    applied: "Schematic capture and design analysis",
  },
  {
    skill: "Quality Systems & Audits",
    domain: "Compliance",
    applied: "Documentation, CAPA, audit readiness",
  },
];

export type Record = {
  no: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  notes: string[];
};

export const records: Record[] = [
  {
    no: "03",
    company: "Eli Lilly and Company",
    role: "Quality Engineer, CSQA",
    period: "Jun 2025 - Present",
    location: "San Francisco Bay Area",
    current: true,
    notes: [
      "Software quality assurance across regulated pharmaceutical systems.",
      "Owns verification activities and the quality documentation behind them.",
    ],
  },
  {
    no: "02",
    company: "PACT Pharma",
    role: "Quality Engineer",
    period: "Nov 2022 - Feb 2025",
    location: "South San Francisco, CA",
    current: false,
    notes: [
      "Led V&V for medical-device and biotech instrumentation.",
      "Authored and executed validation protocols; kept traceability audit-ready.",
    ],
  },
  {
    no: "01",
    company: "AGS Health",
    role: "Quality Analyst",
    period: "Sep 2018 - Feb 2021",
    location: "Hyderabad, India",
    current: false,
    notes: [
      "Quality analysis across healthcare-services delivery.",
      "Built QA process and reporting that improved accuracy and consistency.",
    ],
  },
];

// factual specification strip - nothing invented
export const spec = [
  { k: "Discipline", v: "Verification & Validation" },
  { k: "Certification", v: "CSQA" },
  { k: "Experience", v: "7 years" },
  { k: "Domains", v: "Pharma / Medical device" },
  { k: "Tools", v: "Altium, OrCAD" },
  { k: "Base / Mobility", v: "SF Bay - US-wide" },
];
