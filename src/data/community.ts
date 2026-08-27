// Demo content — for Phase 1 presentation only. Not real community members or statistics.

export type Engineer = {
  id: string;
  name: string;
  role: string;
  location: string;
  expertise: string[];
  reputation: number;
  bio: string;
};

export const engineers: Engineer[] = [
  {
    id: "ahmed-hassan",
    name: "Ahmed Hassan",
    role: "Controls Engineer",
    location: "UAE",
    expertise: ["BACnet", "HVAC Controls", "BMS Commissioning"],
    reputation: 2140,
    bio: "Field-focused controls engineer working across BACnet MS/TP and IP networks on commercial and hospitality projects.",
  },
  {
    id: "lena-koch",
    name: "Lena Koch",
    role: "Energy Performance Engineer",
    location: "Germany",
    expertise: ["Energy Management", "Chiller Plants", "Data Analytics"],
    reputation: 1875,
    bio: "Works on post-occupancy energy optimization and chiller plant sequencing for large commercial portfolios.",
  },
  {
    id: "rafael-dos-santos",
    name: "Rafael dos Santos",
    role: "BMS Commissioning Specialist",
    location: "Brazil",
    expertise: ["Commissioning", "Modbus", "Tridium"],
    reputation: 1602,
    bio: "Commissioning lead specializing in multi-vendor integration and functional performance testing.",
  },
  {
    id: "priya-menon",
    name: "Priya Menon",
    role: "Smart Buildings Consultant",
    location: "Singapore",
    expertise: ["Smart Buildings", "Analytics", "System Integration"],
    reputation: 1340,
    bio: "Advises on analytics platforms and integration strategy for connected building portfolios.",
  },
];

export const trendingTags: { name: string; count: number }[] = [
  { name: "BACnet", count: 142 },
  { name: "BMS", count: 128 },
  { name: "HVAC Controls", count: 116 },
  { name: "Modbus", count: 74 },
  { name: "Tridium", count: 61 },
  { name: "Trane", count: 58 },
  { name: "Siemens", count: 52 },
  { name: "Honeywell", count: 47 },
  { name: "Schneider", count: 39 },
  { name: "Commissioning", count: 35 },
  { name: "Energy Management", count: 33 },
];

export type Article = {
  id: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  author: string;
  date: string;
};

export const articles: Article[] = [
  {
    id: "bacnet-mstp-field-guide",
    title: "BACnet MS/TP Troubleshooting: A Practical Field Guide",
    description:
      "A systematic checklist for diagnosing trunk loading, termination, and noise issues before replacing hardware.",
    category: "BACnet",
    readingTime: "9 min read",
    author: "Visakh",
    date: "2026-06-02",
  },
  {
    id: "ahu-control-sequences",
    title: "Understanding AHU Control Sequences",
    description:
      "How supply air, mixed air, and economizer sequences interact — and where most tuning problems actually originate.",
    category: "HVAC Controls",
    readingTime: "11 min read",
    author: "Visakh",
    date: "2026-05-19",
  },
  {
    id: "pid-control-hvac",
    title: "PID Control in HVAC Applications",
    description:
      "A practical, non-academic walkthrough of proportional, integral, and derivative tuning for coils and valves.",
    category: "Controls Theory",
    readingTime: "8 min read",
    author: "Visakh",
    date: "2026-04-27",
  },
  {
    id: "chiller-plant-sequencing",
    title: "Chiller Plant Sequencing Fundamentals",
    description:
      "Load-based, efficiency-based, and hybrid staging strategies, with lead/lag rotation approaches that hold up in the field.",
    category: "Energy Performance",
    readingTime: "10 min read",
    author: "Visakh",
    date: "2026-03-14",
  },
  {
    id: "bms-commissioning-graphics-to-performance",
    title: "BMS Commissioning: From Graphics to Performance",
    description:
      "Why a system that looks complete on the graphics page can still fail a functional performance test.",
    category: "Commissioning",
    readingTime: "7 min read",
    author: "Visakh",
    date: "2026-02-08",
  },
];
