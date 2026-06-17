export const profile = {
  name: "Sindhuja Rao",
  title: "Quality Engineer · CSQA",
  tagline:
    "Verification & validation engineer in life sciences and medical devices — building the test coverage that ships safe, compliant products.",
  location: "San Francisco Bay Area",
  relocation: "Open to relocating anywhere in the US",
  availability: "Seeking full-time roles · H1B sponsorship",
  email: "sindhujapallepogu@gmail.com",
  linkedin: "https://www.linkedin.com/in/sindhuja-rao-44b710284",
  resumePath: "/resume.pdf",
};

export const about = [
  "Quality engineer with 7+ years across pharma, medical-device, and healthcare-services organizations, spanning both the U.S. and India.",
  "I specialize in verification & validation (V&V) of regulated products — designing test strategies, executing protocols, and maintaining the documentation and traceability that audits depend on.",
  "Comfortable bridging hardware and software quality: reading schematics in OrCAD and Altium Designer, validating electronics, and applying CSQA software-quality practices end to end.",
];

export type Skill = { name: string; level: number; note: string };

export const skills: Skill[] = [
  { name: "Verification & Validation (V&V)", level: 96, note: "Protocols, IQ/OQ/PQ, traceability" },
  { name: "CSQA — Software Quality", level: 92, note: "Certified Software Quality Analyst" },
  { name: "Altium Designer", level: 85, note: "PCB review & hardware validation" },
  { name: "OrCAD", level: 82, note: "Schematic capture & analysis" },
  { name: "Regulated QMS & Audits", level: 88, note: "Documentation, CAPA, compliance" },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  status: "live" | "shipped";
  points: string[];
};

export const experience: Job[] = [
  {
    company: "Eli Lilly and Company",
    role: "CSQA — Quality Engineer",
    period: "Jun 2025 - Present",
    location: "San Francisco Bay Area",
    status: "live",
    points: [
      "Drives software quality assurance across regulated pharmaceutical systems.",
      "Owns verification activities and quality documentation for compliance.",
    ],
  },
  {
    company: "PACT Pharma",
    role: "Quality Engineer",
    period: "Nov 2022 - Feb 2025",
    location: "South San Francisco, CA",
    status: "shipped",
    points: [
      "Led V&V for medical-device and biotech instrumentation programs.",
      "Authored and executed validation protocols; maintained traceability and audit readiness.",
    ],
  },
  {
    company: "AGS Health",
    role: "Quality Analyst",
    period: "Sep 2018 - Feb 2021",
    location: "Hyderabad, India",
    status: "shipped",
    points: [
      "Performed quality analysis across healthcare-services delivery.",
      "Built QA processes and reporting that improved accuracy and consistency.",
    ],
  },
];

export const metrics = [
  { label: "Years in Quality", value: "7+", hint: "pharma · med-device · healthcare" },
  { label: "Certifications", value: "CSQA", hint: "Certified Software Quality Analyst" },
  { label: "Regulated programs", value: "100%", hint: "V&V under compliance" },
  { label: "Relocation", value: "US-wide", hint: "ready to move" },
];
