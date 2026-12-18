import React from "react";

const FIRST_YEAR = 2014;
const LAST_YEAR = 2027;
const YEAR_COUNT = LAST_YEAR - FIRST_YEAR + 1;

type TimelineEvent = {
  startYear: number;
  lane: 1 | 2 | 3;
  title: string;
  description: string;
  label: string;
  endYear?: number;
};

const EVENTS: TimelineEvent[] = [
  {
    startYear: 2014,
    lane: 3,
    title: "Licence de droit",
    description: "Université Grenoble Alpes",
    label: "2014-2017",
  },
  {
    startYear: 2017,
    lane: 2,
    title: "Licence en économie",
    description: "Université Grenoble Alpes",
    label: "2017-2018",
  },
  {
    startYear: 2017,
    lane: 1,
    title: "Assistante clerc de notaire",
    description: "Office Notarial d'Eybens",
    label: "2017-2018",
  },
  {
    startYear: 2018,
    lane: 3,
    title: "Master 1 Droit de la propriété intellectuelle et du numérique",
    description: "Université Paris Saclay",
    label: "2018-2019",
  },
  {
    startYear: 2019,
    lane: 2,
    title: "Master 2 Philosophie du droit",
    description: "Université Paris Assas",
    label: "2019-2020",
  },
  {
    startYear: 2019,
    lane: 1,
    title: "Libraire",
    description: "Boulinier Paris",
    label: "2019-2022",
  },
  {
    startYear: 2023,
    lane: 1,
    title: "Apprentie développeuse",
    description: "Université Paris Assas",
    label: "2023-2024",
  },
  {
    startYear: 2023,
    lane: 2,
    title: "Développeur concepteur d'applications",
    description: "Wild Code School",
    label: "2023-2024",
  },
  {
    startYear: 2025,
    lane: 2,
    title: "Expert en Ingénierie logicielle",
    description: "Iscod",
    label: "2025-2027",
  },
  {
    startYear: 2025,
    lane: 1,
    title: "Apprentie développeuse",
    description: "Fifteen",
    label: "2025-2027",
  },
];

const YEAR_TICKS = Array.from(
  { length: YEAR_COUNT },
  (_unusedValue, offset) => LAST_YEAR - offset,
);

// Reverse chronological order: the most recent year is in the first column.
const getColumn = (year: number): number => LAST_YEAR - year + 1;

const getEndYear = (event: TimelineEvent): number => {
  if (event.endYear) return event.endYear;
  const labelMatch = event.label.match(/\d{4}\s*[-–]\s*(\d{4})/);
  return labelMatch ? Number(labelMatch[1]) : event.startYear;
};

function EventCard(event: TimelineEvent) {
  const endYear = Math.min(getEndYear(event), LAST_YEAR);
  const duration = endYear - event.startYear + 1;

  const cardStyle: React.CSSProperties = {
    gridColumn: `${getColumn(endYear)} / span ${duration}`,
  };
  const stemStyle: React.CSSProperties = {
    gridColumn: `${getColumn(event.startYear)} / span 1`,
  };

  return (
    <article className={`event lane-${event.lane}`}>
      <div className="stem" style={stemStyle} />
      <div className="card" style={cardStyle}>
        <span className="card-year">{event.label}</span>
        <h2>{event.title}</h2>
        <p>{event.description}</p>
      </div>
    </article>
  );
}

export default function Curriculum() {
  return (
    <div className="timeline-page">
      <style>{styles}</style>

      <header>
        <h1>Mon parcours</h1>
        <p>
          Frise chronologique représentant mes études et expériences
          professionnelles pertinentes depuis 2014.
        </p>
      </header>

      <div className="scroller">
        <section
          className="timeline"
          style={{ "--year-count": YEAR_COUNT } as React.CSSProperties}
        >
          {EVENTS.map((event) => (
            <EventCard
              key={`${event.startYear}-${event.lane}-${event.title}`}
              {...event}
            />
          ))}

          {YEAR_TICKS.map((year) => (
            <span
              key={year}
              className="year"
              style={{ gridColumn: getColumn(year) }}
            >
              {year}
            </span>
          ))}
        </section>
      </div>
    </div>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Mono:wght@500&display=swap');

.timeline-page {
  --background: #EDF1F5;
  --muted: #5B6B7A;
  --accent: #2447F5;
  --amber: #E8A13D;
  --card-background: #FFFFFF;
  --year-width: 86px;
}

.timeline-page *, .timeline-page *::before, .timeline-page *::after { box-sizing: border-box; }
.timeline-page h1, .timeline-page h2, .timeline-page p { margin: 0; }

.timeline-page header { text-align: center; margin-bottom: 3rem; padding: 0 1.5rem; }
.timeline-page header h1 {
  font-family: "Space Grotesk", sans-serif;
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  margin-top: 0.4rem;
}
.timeline-page header p { color: var(--muted); margin-top: 0.5rem; }

.timeline-page .scroller {
  overflow-x: auto;
  padding: 0 2rem 1.5rem;
  scrollbar-color: var(--accent) transparent;
}

.timeline-page .timeline {
  display: grid;
  grid-template-columns: repeat(var(--year-count), var(--year-width));
  grid-template-rows: auto auto auto 56px;
  width: max-content;
  position: relative;
  margin: 0 auto;
  padding-left: 14px;
}

/* Time axis: the past (amber) is on the right, the present on the left. */
.timeline-page .timeline::before {
  content: "";
  grid-row: 4;
  grid-column: 1 / -1;
  align-self: start;
  height: 3px;
  background: linear-gradient(270deg, var(--amber), var(--accent) 8%, var(--accent));
  border-radius: 3px;
}

/* Arrow pointing left, towards the most recent years. */
.timeline-page .timeline::after {
  content: "";
  grid-row: 4;
  grid-column: 1;
  align-self: start;
  justify-self: start;
  width: 0; height: 0;
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
  border-right: 14px solid var(--accent);
  transform: translate(-13px, calc(-50% + 1.5px));
}

.timeline-page .event { display: contents; }

.timeline-page .stem {
  justify-self: center;
  width: 3px;
  background: var(--accent);
  opacity: 0.45;
  z-index: 0;
  position: relative;
}

.timeline-page .stem::after {
  content: "";
  position: absolute;
  bottom: 0; left: 50%;
  transform: translate(-50%, 50%);
  width: 14px; height: 14px;
  border-radius: 50%;
  background: var(--accent);
  border: 3px solid var(--background);
  box-sizing: content-box;
}

.timeline-page .card {
  align-self: end;
  z-index: 1;
  background: var(--card-background);
  border-radius: 12px;
  padding: 0.85rem 1rem;
  margin: 0.5rem 0.35rem;
  box-shadow: 0 2px 6px rgba(22, 35, 47, 0.08);
  border: 1px solid rgba(22, 35, 47, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.timeline-page .card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(36, 71, 245, 0.18);
}
.timeline-page .card h2 { font-family: "Space Grotesk", sans-serif; font-size: 0.95rem; font-weight: 700; }
.timeline-page .card p { font-size: 0.8rem; color: var(--muted); margin-top: 0.2rem; }
.timeline-page .card-year { font-family: "IBM Plex Mono", monospace; font-size: 0.7rem; color: var(--accent); }

.timeline-page .lane-1 .card { grid-row: 3; }  .timeline-page .lane-1 .stem { grid-row: 3 / 4; }
.timeline-page .lane-2 .card { grid-row: 2; }  .timeline-page .lane-2 .stem { grid-row: 2 / 4; }
.timeline-page .lane-3 .card { grid-row: 1; }  .timeline-page .lane-3 .stem { grid-row: 1 / 4; }

.timeline-page .year {
  grid-row: 4;
  justify-self: center;
  align-self: end;
  font-family: "IBM Plex Mono", monospace;
  font-size: 0.75rem;
  color: var(--muted);
  position: relative;
  padding-bottom: 0.2rem;
}
.timeline-page .year::before {
  content: "";
  position: absolute;
  top: -34px; left: 50%;
  width: 1px; height: 10px;
  background: var(--muted);
  opacity: 0.5;
}

@media (prefers-reduced-motion: reduce) {
  .timeline-page .card { transition: none; }
}
`;
