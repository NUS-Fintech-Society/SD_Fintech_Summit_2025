export interface ScheduleItemDetails {
  topic: string;
  venue: string;
  speakers: string[];
  synopsis?: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  note?: string;
  logoSrc?: string;
  details?: ScheduleItemDetails;
}

// A schedule item that runs alongside several of the sequential items above,
// rather than happening at one point in the sequence (e.g. all-day booths).
export interface SpanningScheduleItem {
  id: string;
  time: string;
  title: string;
  note?: string;
  spanFromId: string; // id of the sequential item it starts alongside
  spanToId: string; // id of the sequential item it ends alongside
}

// Demo Day, 13 Jan 2027 (Wednesday)
export const demoDaySchedule: ScheduleItem[] = [
  {
    id: "opening-speech",
    time: "10:00am – 10:30am",
    title: "Opening Speech",
  },
  {
    id: "ripple-panel",
    time: "10:30am – 11:00am",
    title: "Ripple Panel Discussion",
    logoSrc: "/sponsors/RippleTrimmed.png",
    details: {
      topic: "Agentic Payments",
      venue: "NUS COM3 MPH",
      speakers: ["TBC"],
    },
  },
  {
    id: "tiger-brokers-seminar",
    time: "11:00am – 12:00pm",
    title: "Tiger Brokers Seminar",
    logoSrc: "/sponsors/TigerBrokers.png",
    details: {
      topic: "What Moved Markets: Lessons from 2026",
      venue: "NUS COM3 MPH",
      speakers: ["TBC"],
      synopsis:
        "Why do markets sometimes sell off following strong earnings or rally on disappointing economic data? How can a single company announcement shake an entire industry? Through selected case studies from 2026, including corporate earnings, monetary policy decisions and developments in AI, this session offers a practical look at what drives market movements and how investor expectations shape market reactions.",
    },
  },
  {
    id: "finalists-announcement",
    time: "12:00pm – 12:30pm",
    title: "Finalists Announcement",
    note: "All tracks",
  },
  {
    id: "lunch-break",
    time: "12:30pm – 1:30pm",
    title: "Lunch Break",
    note: "Finalists to prepare their demo pitch",
  },
  {
    id: "finalist-presentations",
    time: "1:30pm – 3:30pm",
    title: "Finalist Presentations",
    note: "All tracks",
  },
  {
    id: "squarepoint-info-session",
    time: "1:30pm – 3:30pm",
    title: "Squarepoint Quant Developer Info Session",
    note: "Open to the public",
    logoSrc: "/sponsors/Squarepoint.png",
    details: {
      topic: "Quant Developer Info Session",
      venue: "NUS COM3 MPH",
      speakers: ["David Smith, Quant Developer (Squarepoint)"],
    },
  },
  {
    id: "judges-deliberation",
    time: "3:45pm – 4:15pm",
    title: "Judges' Deliberation",
  },
  {
    id: "prize-presentation",
    time: "4:15pm – 5:00pm",
    title: "Prize Presentation & Closing Ceremony",
  },
];

export const spanningScheduleItems: SpanningScheduleItem[] = [
  {
    id: "career-sponsor-booths",
    time: "12:00pm – 5:00pm",
    title: "Career & Sponsor Booths",
    note: "COM3",
    spanFromId: "finalists-announcement",
    spanToId: "prize-presentation",
  },
];
