export type Answer = {
  id: string;
  author: string;
  role: string;
  date: string;
  body: string;
  upvotes: number;
  accepted?: boolean;
};

export type Question = {
  id: string;
  title: string;
  summary: string;
  body: string;
  tags: string[];
  author: string;
  authorRole: string;
  date: string;
  upvotes: number;
  answerCount: number;
  system?: {
    manufacturer?: string;
    protocol?: string;
    controller?: string;
  };
  answers: Answer[];
};

// Demo content — for Phase 1 presentation only. Not real community submissions.
export const questions: Question[] = [
  {
    id: "bacnet-mstp-devices-offline",
    title: "BACnet MS/TP devices randomly going offline",
    summary:
      "Several controllers intermittently disappear from the BMS. What should I check first?",
    body: "We have a BACnet MS/TP trunk with about 24 field controllers on it. Every few days, a handful of them drop offline in the BMS front end for 10–15 minutes and then come back on their own. No pattern by device address that I can see. Trunk was tested at commissioning with no wiring faults. Looking for a systematic checklist before I start swapping hardware.",
    tags: ["BACnet", "MS/TP", "Troubleshooting"],
    author: "Demo Engineer",
    authorRole: "Controls Engineer",
    date: "2026-08-11",
    upvotes: 18,
    answerCount: 3,
    system: { manufacturer: "Tridium", protocol: "BACnet MS/TP" },
    answers: [
      {
        id: "a1",
        author: "Demo Engineer",
        role: "Senior Controls Engineer",
        date: "2026-08-12",
        body: "Start with trunk loading before touching devices. Count total MS/TP devices against the segment limit for your baud rate, check end-of-line termination at both physical ends only, and verify bias resistors aren't duplicated. Intermittent, self-recovering dropouts across random addresses usually point to token-passing timeouts from an overloaded trunk rather than a single bad device.",
        upvotes: 14,
        accepted: true,
      },
      {
        id: "a2",
        author: "Demo Engineer",
        role: "BMS Commissioning Specialist",
        date: "2026-08-12",
        body: "Also worth logging baud rate mismatches — one controller defaulting to auto-baud after a power blip can disrupt the whole segment until it resyncs. Pull the network statistics from the supervisor and look for token rotation time creeping up before a dropout event.",
        upvotes: 9,
      },
      {
        id: "a3",
        author: "Demo Engineer",
        role: "Field Technician",
        date: "2026-08-13",
        body: "In our case it turned out to be a shared conduit run picking up EMI from a nearby VFD panel. Worth checking cable routing near drive panels if the electrical noise theory hasn't been ruled out yet.",
        upvotes: 5,
      },
    ],
  },
  {
    id: "ahu-temperature-control-hunting",
    title: "AHU temperature control is hunting",
    summary:
      "Supply air temperature oscillates around the setpoint during low-load operation. Could this be PID tuning?",
    body: "AHU with a chilled water coil and modulating valve is stable at full load but starts hunting ±1.5°C around setpoint once the space load drops in the evenings. Valve appears to be overshooting and correcting repeatedly. Reasonably confident it's a tuning issue but want a sanity check on approach before I start adjusting gains on a live system.",
    tags: ["HVAC", "AHU", "PID"],
    author: "Demo Engineer",
    authorRole: "Controls Engineer",
    date: "2026-08-05",
    upvotes: 22,
    answerCount: 2,
    system: { manufacturer: "Trane", controller: "UC600" },
    answers: [
      {
        id: "b1",
        author: "Demo Engineer",
        role: "HVAC Controls Consultant",
        date: "2026-08-06",
        body: "Classic sign of proportional gain being too aggressive relative to the process at part load, since valve authority and coil response change with flow. Reduce gain first and observe, rather than adjusting integral time initially — it's easier to diagnose one variable at a time. Also confirm the valve isn't oversized for the reduced load, which alone can cause hunting no matter how it's tuned.",
        upvotes: 16,
        accepted: true,
      },
      {
        id: "b2",
        author: "Demo Engineer",
        role: "Building Performance Engineer",
        date: "2026-08-06",
        body: "Worth trending valve position alongside supply air temperature for a full day before changing anything — if the valve is fully closing and reopening repeatedly, that's a minimum flow or deadband issue rather than pure gain tuning.",
        upvotes: 7,
      },
    ],
  },
  {
    id: "chiller-sequencing-strategy",
    title: "Chiller sequencing strategy",
    summary:
      "What is a practical strategy for staging multiple chillers based on building load?",
    body: "Plant has three chillers of equal capacity. Currently staged purely on a fixed load percentage with long time delays, which works but doesn't feel efficient at shoulder-season loads. Interested in how others structure staging logic — load-based, efficiency-based, or a hybrid — and what lead/lag rotation approach has worked well in practice.",
    tags: ["Chiller", "Sequencing", "BMS"],
    author: "Demo Engineer",
    authorRole: "BMS Engineer",
    date: "2026-07-29",
    upvotes: 31,
    answerCount: 2,
    system: { manufacturer: "Trane", protocol: "BACnet/IP" },
    answers: [
      {
        id: "c1",
        author: "Demo Engineer",
        role: "Energy Performance Engineer",
        date: "2026-07-30",
        body: "A hybrid approach tends to work best in practice: use load percentage as the primary stage/destage trigger but add a runtime-based lead/lag rotation so wear is distributed evenly, plus a minimum run and minimum off timer to prevent short-cycling near the staging threshold. Pure fixed-percentage staging with long delays, like you described, is usually the reason shoulder-season efficiency suffers.",
        upvotes: 19,
        accepted: true,
      },
      {
        id: "c2",
        author: "Demo Engineer",
        role: "Controls Engineer",
        date: "2026-07-31",
        body: "If your chillers report kW/ton or similar, staging on plant efficiency rather than load percentage alone can squeeze out real savings at part load — worth checking if that data is already available before adding logic for it.",
        upvotes: 11,
      },
    ],
  },
];

export const getQuestionById = (id: string) =>
  questions.find((q) => q.id === id);
