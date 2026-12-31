export interface ScheduleItemDetails {
  topic: string;
  venue: string;
  speakers: string[];
  synopsis?: string;
}

export interface ScheduleCell {
  id: string;
  title: string;
  note?: string;
  logoSrc?: string;
  details?: ScheduleItemDetails;
}

// A single time slot in the schedule. Usually one cell, but a slot with
// multiple concurrent activities (e.g. two things happening at once) can
// hold several cells shown side by side under the same time.
export interface ScheduleRow {
  time: string;
  cells: ScheduleCell[];
}

// A schedule item that runs alongside several of the rows above,
// rather than happening at one point in the sequence (e.g. all-day booths).
export interface SpanningScheduleItem {
  id: string;
  time: string;
  title: string;
  note?: string;
  spanFromId: string; // id of the cell it starts alongside
  spanToId: string; // id of the cell it ends alongside
}

// Demo Day, 13 Jan 2027 (Wednesday)
export const demoDaySchedule: ScheduleRow[] = [
  {
    time: "10:00am – 10:30am",
    cells: [{ id: "opening-speech", title: "Opening Speech" }],
  },
  {
    time: "10:30am – 11:00am",
    cells: [
      {
        id: "ripple-panel",
        title: "Ripple Panel Discussion",
        logoSrc: "/sponsors/RippleTrimmed.png",
        details: {
          topic: "University research and blockchain innovation in academia",
          venue: "NUS COM3 MPH",
          speakers: ["TBC"],
        },
      },
    ],
  },
  {
    time: "11:00am – 12:00pm",
    cells: [
      {
        id: "tiger-brokers-seminar",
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
    ],
  },
  {
    time: "12:00pm – 12:30pm",
    cells: [
      {
        id: "finalists-announcement",
        title: "Finalists Announcement",
        note: "All tracks",
      },
    ],
  },
  {
    time: "12:30pm – 1:30pm",
    cells: [
      {
        id: "lunch-break",
        title: "Lunch Break",
        note: "Finalists to prepare their demo pitch",
      },
    ],
  },
  {
    time: "1:30pm – 3:30pm",
    cells: [
      {
        id: "finalist-presentations",
        title: "Finalist Presentations",
        note: "All tracks",
      },
      {
        id: "squarepoint-info-session",
        title: "Squarepoint Quant Developer Info Session",
        note: "Open to the public",
        logoSrc: "/sponsors/Squarepoint.png",
        details: {
          topic: "Quant Developer Info Session",
          venue: "NUS COM3 MPH",
          speakers: ["David Smith, Quant Developer (Squarepoint)"],
        },
      },
    ],
  },
  {
    time: "3:45pm – 4:15pm",
    cells: [{ id: "judges-deliberation", title: "Judges' Deliberation" }],
  },
  {
    time: "4:15pm – 5:00pm",
    cells: [
      { id: "prize-presentation", title: "Prize Presentation & Closing Ceremony" },
    ],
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
