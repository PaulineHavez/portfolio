import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { FiExternalLink } from "react-icons/fi";

const FIRST_YEAR = 2014;
const LAST_YEAR = 2027;
const YEAR_COUNT = LAST_YEAR - FIRST_YEAR + 1;

// Space between a card and its detail popover, in pixels.
const POPOVER_GAP = 10;
// Minimum space kept between the popover and the viewport edges, in pixels.
const VIEWPORT_MARGIN = 8;
// Delay before closing, so the pointer can travel from the card to the popover.
const POPOVER_CLOSE_DELAY_MS = 150;

type ExternalLink = {
  label: string;
  url: string;
};

type TimelineEvent = {
  startYear: number;
  lane: 1 | 2 | 3;
  title: string;
  description: string;
  label: string;
  details: string[];
  links: ExternalLink[];
  endYear?: number;
};

const EVENTS: TimelineEvent[] = [
  {
    startYear: 2014,
    lane: 3,
    title: "Licence de droit",
    description: "Université Grenoble Alpes",
    label: "2014-2017",
    details: [
      "Étude des principes généraux du droit, du droit public et du droit privé.",
    ],
    links: [
      {
        label: "Faculté de droit de Grenoble",
        url: "https://droit.univ-grenoble-alpes.fr/",
      },
    ],
  },
  {
    startYear: 2017,
    lane: 2,
    title: "Licence en économie",
    description: "Université Grenoble Alpes",
    label: "2017-2018",
    details: [
      "Étude de l'économie en un an, à distance, sans matières de gestion.",
    ],
    links: [
      {
        label: "Faculté d'économie de Grenoble",
        url: "https://economie.univ-grenoble-alpes.fr/",
      },
    ],
  },
  {
    startYear: 2017,
    lane: 1,
    title: "Assistante clerc de notaire",
    description: "Office notarial d'Eybens",
    label: "2017-2018",
    details: [
      "Relation avec les clients et les tiers intéressés.",
      "Gestion des dossiers.",
      "Rédaction d'actes simples.",
    ],
    links: [
      {
        label: "Office notarial d'Eybens",
        url: "https://bidal-porcella-vincent-eybens.notaires.fr/",
      },
    ],
  },
  {
    startYear: 2018,
    lane: 3,
    title: "Master 1 Droit de la propriété intellectuelle et droit du numérique",
    description: "Université Paris-Saclay",
    label: "2018-2019",
    details: [
      "Étude, entre autres, du droit d'auteur, du droit des brevets et du droit des contrats.",
      "Lauréate avec l'équipe STUXNET du prix spécial du jury du concours de plaidoirie en droit du numérique Digital Law Moot Court Competition 2019.",
    ],
    links: [
      {
        label: "Master 1 à l'Université Paris-Saclay",
        url: "https://www.universite-paris-saclay.fr/formation/master/droit-de-la-propriete-intellectuelle-du-numerique-et-de-lespace-0/m1-droit-de-la-propriete-intellectuelle-et-du-numerique-et-de-lespace-site-sceaux",
      },
      {
        label: "Digital Law Moot Court 2019",
        url: "https://digitallawmootcourt.net/edition-2019/finale-de-ledition-2019/",
      },
    ],
  },
  {
    startYear: 2019,
    lane: 2,
    title: "Master 2 Philosophie du droit",
    description: "Université Paris Assas",
    label: "2019-2020",
    details: ["Étude de la philosophie du droit et de la politique."],
    links: [
      {
        label: "Master 2 à l'Université Paris Assas",
        url: "https://www.assas-universite.fr/fr/master-droit-public-parcours-philosophie-droit-droit-politique",
      },
    ],
  },
  {
    startYear: 2019,
    lane: 1,
    title: "Libraire",
    description: "Boulinier Paris",
    label: "2019-2022",
    details: [
      "Boulinier est une librairie qui vend des livres, CD, DVD et vinyles d'occasion.",
      "Achat et vente de livres, CD, DVD et vinyles d'occasion.",
      "Gestion des comptes et des stocks, ouverture et fermeture, tenue du magasin et de la caisse.",
      "Accueil de la clientèle et conseils.",
      "Travail en autonomie et en équipe.",
    ],
    links: [{ label: "Boulinier", url: "https://www.boulinier.com/" }],
  },
  {
    startYear: 2023,
    lane: 1,
    title: "Apprentie développeuse",
    description: "SNCF Connect & Tech",
    label: "2023-2024",
    details: [
      "SNCF Connect & Tech est la filiale numérique de SNCF Voyageurs : elle conçoit et développe SNCF Connect, l'application et le site de vente de billets de train et de services de mobilité.",
      "Création du site web de l'équipe : conception, design et développement avec TypeScript, Node.js, Express et Next.js.",
      "Adobe Campaign Classic : programmes JavaScript en lien avec les bases de données et d'autres connecteurs et outils.",
    ],
    links: [
      {
        label: "SNCF Connect & Tech",
        url: "https://www.sncf-connect-tech.fr/fr/",
      },
    ],
  },
  {
    startYear: 2023,
    lane: 2,
    title: "Concepteur développeur d'applications",
    description: "Wild Code School",
    label: "2023-2024",
    details: [
      "Titre RNCP37873 Concepteur développeur d'applications (niveau 6), soutenance passée en septembre 2024.",
      "Étude des technologies back-end et front-end, conception de bases de données.",
    ],
    links: [
      {
        label: "Wild Code School",
        url: "https://www.wildcodeschool.com/formation-concepteur-developpeur-application",
      },
      {
        label: "Fiche RNCP37873",
        url: "https://repertoirenationaldescertificationsprofessionnelles.fr/RNCP37873.html",
      },
    ],
  },
  {
    startYear: 2025,
    lane: 2,
    title: "Expert en ingénierie logicielle",
    description: "Iscod",
    label: "2025-2027",
    details: [
      "Conception avancée de l'architecture logicielle.",
      "Pilotage de projet d'ingénierie du logiciel.",
      "Gestion de la relation client en ingénierie du logiciel.",
      "Intégration, industrialisation et déploiement de logiciels.",
    ],
    links: [
      {
        label: "Formation Iscod",
        url: "https://www.iscod.fr/formation-ingenierie-avancee-du-logiciel-en-alternance",
      },
    ],
  },
  {
    startYear: 2025,
    lane: 1,
    title: "Apprentie développeuse",
    description: "Fifteen",
    label: "2025-2027",
    details: [
      "Fifteen est une entreprise qui propose des services de vélos aux collectivités territoriales.",
      "Intégration dans une équipe de développeurs front pour participer au développement et à la maintenance de trois applications : Control, Customer et Analytics.",
    ],
    links: [{ label: "Fifteen", url: "https://fifteen.eu/fr/" }],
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

// Most recent first. The horizontal layout places each card explicitly on the
// grid, so this order only matters for the vertical (mobile) layout.
const EVENTS_MOST_RECENT_FIRST = [...EVENTS].sort(
  (first, second) =>
    getEndYear(second) - getEndYear(first) ||
    second.startYear - first.startYear,
);

// Places the popover above the card by default. It goes below only when it
// does not fit above but fits below. When it fits on neither side, it takes
// the larger side and its height is limited so that it scrolls instead of
// overflowing the viewport. It is horizontally centered on the card.
const placePopover = (card: HTMLElement, popover: HTMLElement) => {
  // Removing the height limit to measure the popover resets its scroll
  // position, so it is saved here and restored at the end.
  const previousScrollTop = popover.scrollTop;
  popover.style.maxHeight = "";
  const cardRect = card.getBoundingClientRect();
  const popoverRect = popover.getBoundingClientRect();

  const spaceAbove = cardRect.top - POPOVER_GAP - VIEWPORT_MARGIN;
  const spaceBelow =
    window.innerHeight - cardRect.bottom - POPOVER_GAP - VIEWPORT_MARGIN;
  const fitsAbove = popoverRect.height <= spaceAbove;
  const fitsBelow = popoverRect.height <= spaceBelow;
  const isAbove = fitsAbove || (!fitsBelow && spaceAbove >= spaceBelow);

  const availableHeight = isAbove ? spaceAbove : spaceBelow;
  const popoverHeight = Math.min(popoverRect.height, availableHeight);
  if (popoverHeight < popoverRect.height) {
    popover.style.maxHeight = `${popoverHeight}px`;
  }

  const top = isAbove
    ? cardRect.top - POPOVER_GAP - popoverHeight
    : cardRect.bottom + POPOVER_GAP;

  const centeredLeft =
    cardRect.left + cardRect.width / 2 - popoverRect.width / 2;
  const maxLeft = window.innerWidth - popoverRect.width - VIEWPORT_MARGIN;
  const left = Math.max(VIEWPORT_MARGIN, Math.min(centeredLeft, maxLeft));

  popover.style.top = `${top}px`;
  popover.style.left = `${left}px`;
  popover.dataset.placement = isAbove ? "top" : "bottom";
  popover.scrollTop = previousScrollTop;
};

function EventCard(event: TimelineEvent) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | undefined>(undefined);
  const popoverId = useId();
  const popoverTitleId = useId();

  const endYear = Math.min(getEndYear(event), LAST_YEAR);
  const duration = endYear - event.startYear + 1;

  const cardStyle: React.CSSProperties = {
    gridColumn: `${getColumn(endYear)} / span ${duration}`,
  };
  const stemStyle: React.CSSProperties = {
    gridColumn: `${getColumn(event.startYear)} / span 1`,
  };

  const cancelScheduledClose = useCallback(() => {
    window.clearTimeout(closeTimeoutRef.current);
  }, []);

  const openPopover = useCallback(() => {
    cancelScheduledClose();
    setIsPopoverOpen(true);
  }, [cancelScheduledClose]);

  const closePopover = useCallback(() => {
    cancelScheduledClose();
    setIsPopoverOpen(false);
  }, [cancelScheduledClose]);

  const scheduleClose = useCallback(() => {
    cancelScheduledClose();
    closeTimeoutRef.current = window.setTimeout(
      () => setIsPopoverOpen(false),
      POPOVER_CLOSE_DELAY_MS,
    );
  }, [cancelScheduledClose]);

  const isInsideCardOrPopover = (target: EventTarget | null): boolean =>
    target instanceof Node &&
    Boolean(
      cardRef.current?.contains(target) || popoverRef.current?.contains(target),
    );

  // Positions the popover before paint and keeps it attached to its card
  // while the page or the timeline scrolls.
  useLayoutEffect(() => {
    if (!isPopoverOpen) return;
    const updatePosition = () => {
      if (cardRef.current && popoverRef.current) {
        placePopover(cardRef.current, popoverRef.current);
      }
    };
    // Scrolling inside the popover does not move the card: no repositioning.
    const updatePositionOnScroll = (scrollEvent: Event) => {
      const isPopoverScroll =
        scrollEvent.target instanceof Node &&
        Boolean(popoverRef.current?.contains(scrollEvent.target));
      if (!isPopoverScroll) updatePosition();
    };
    updatePosition();
    window.addEventListener("scroll", updatePositionOnScroll, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePositionOnScroll, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isPopoverOpen]);

  // On touch screens there is no hover: a tap outside closes the popover.
  useEffect(() => {
    if (!isPopoverOpen) return;
    const closeOnOutsidePointerDown = (pointerEvent: PointerEvent) => {
      if (!isInsideCardOrPopover(pointerEvent.target)) closePopover();
    };
    document.addEventListener("pointerdown", closeOnOutsidePointerDown);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointerDown);
  }, [isPopoverOpen, closePopover]);

  useEffect(() => cancelScheduledClose, [cancelScheduledClose]);

  const handleMouseEnter = (pointerEvent: React.PointerEvent) => {
    if (pointerEvent.pointerType === "mouse") openPopover();
  };

  const handleMouseLeave = (pointerEvent: React.PointerEvent) => {
    if (pointerEvent.pointerType === "mouse") scheduleClose();
  };

  const handleCardKeyDown = (keyboardEvent: React.KeyboardEvent) => {
    if (keyboardEvent.key === "Enter" || keyboardEvent.key === " ") {
      keyboardEvent.preventDefault();
      setIsPopoverOpen((wasOpen) => !wasOpen);
    }
  };

  const handleEscape = (keyboardEvent: React.KeyboardEvent) => {
    if (keyboardEvent.key === "Escape" && isPopoverOpen) {
      closePopover();
      cardRef.current?.focus();
    }
  };

  const handleBlur = (focusEvent: React.FocusEvent) => {
    if (!isInsideCardOrPopover(focusEvent.relatedTarget)) closePopover();
  };

  return (
    <article
      className={`event lane-${event.lane}`}
      onKeyDown={handleEscape}
      onBlur={handleBlur}
    >
      <div className="stem" style={stemStyle} />
      <div
        ref={cardRef}
        className="card"
        style={cardStyle}
        role="button"
        tabIndex={0}
        aria-expanded={isPopoverOpen}
        aria-controls={popoverId}
        onPointerEnter={handleMouseEnter}
        onPointerLeave={handleMouseLeave}
        onFocus={openPopover}
        onClick={openPopover}
        onKeyDown={handleCardKeyDown}
      >
        <span className="card-year">{event.label}</span>
        <h2>{event.title}</h2>
        <p>{event.description}</p>
      </div>

      {isPopoverOpen && (
        <div
          ref={popoverRef}
          id={popoverId}
          className="detail-popover"
          role="dialog"
          aria-labelledby={popoverTitleId}
          onPointerEnter={handleMouseEnter}
          onPointerLeave={handleMouseLeave}
        >
          <span className="card-year">{event.label}</span>
          <h3 id={popoverTitleId}>{event.title}</h3>
          <p className="detail-organization">{event.description}</p>

          <ul className="detail-list">
            {event.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>

          {event.links.length > 0 && (
            <ul className="detail-links">
              {event.links.map((link) => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label}
                    <FiExternalLink aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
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
          Frise chronologique représentant mes expériences pertinentes depuis
          2014 : <span className="hint-desktop">survolez</span>
          <span className="hint-mobile">touchez</span> une carte pour en savoir
          plus.
        </p>
      </header>

      <div className="scroller">
        <section
          className="timeline"
          style={{ "--year-count": YEAR_COUNT } as React.CSSProperties}
        >
          {EVENTS_MOST_RECENT_FIRST.map((event) => (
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
.timeline-page .card { cursor: pointer; }
.timeline-page .card:hover,
.timeline-page .card[aria-expanded="true"] {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(36, 71, 245, 0.18);
}
.timeline-page .card:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

/* Detail popover: fixed to the viewport so the scroller does not clip it. */
.timeline-page .detail-popover {
  position: fixed;
  top: 0; left: 0;
  z-index: 50;
  width: min(340px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--card-background);
  border-radius: 12px;
  border: 1px solid rgba(22, 35, 47, 0.08);
  border-top: 4px solid var(--accent);
  box-shadow: 0 12px 32px rgba(22, 35, 47, 0.18);
  padding: 1rem 1.1rem;
  animation: detail-popover-in 0.15s ease-out;
}
.timeline-page .detail-popover h3 {
  font-family: "Space Grotesk", sans-serif;
  font-size: 1rem;
  font-weight: 700;
  margin: 0.15rem 0 0;
}
.timeline-page .detail-organization { font-size: 0.85rem; color: var(--muted); margin-top: 0.15rem; }
.timeline-page .detail-list {
  margin: 0.7rem 0 0;
  padding-left: 1.1rem;
  list-style: disc;
  font-size: 0.85rem;
  line-height: 1.45;
}
.timeline-page .detail-list li + li { margin-top: 0.3rem; }
.timeline-page .detail-links {
  margin: 0.8rem 0 0;
  padding: 0.7rem 0 0;
  list-style: none;
  border-top: 1px solid rgba(22, 35, 47, 0.08);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.timeline-page .detail-links a {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
}
.timeline-page .detail-links a:hover,
.timeline-page .detail-links a:focus-visible { text-decoration: underline; }

@keyframes detail-popover-in {
  from { opacity: 0; }
  to { opacity: 1; }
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

/* Small screens: vertical timeline, most recent at the top, no horizontal scroll. */
.timeline-page .hint-mobile { display: none; }

@media (max-width: 767px) {
  .timeline-page .hint-desktop { display: none; }
  .timeline-page .hint-mobile { display: inline; }

  .timeline-page .scroller { overflow-x: visible; padding: 0 1rem 1.5rem; }

  .timeline-page .timeline {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    width: auto;
    max-width: 480px;
    padding: 1.5rem 2rem 0.5rem 0;
  }

  /* Vertical axis on the right of the cards: the present (accent) at the top,
     the past (amber) at the bottom. align-self is reset because, on an
     absolutely positioned box, a non-stretch value collapses its height. */
  .timeline-page .timeline::before {
    position: absolute;
    align-self: stretch;
    top: 14px; bottom: 0; right: 9px; left: auto;
    width: 3px; height: auto;
    background: linear-gradient(180deg, var(--accent), var(--accent) 92%, var(--amber));
  }

  /* Arrow pointing up, towards the most recent years. */
  .timeline-page .timeline::after {
    position: absolute;
    align-self: auto;
    justify-self: auto;
    top: 0; right: 10.5px; left: auto;
    border: 8px solid transparent;
    border-top: 0;
    border-bottom: 14px solid var(--accent);
    transform: translateX(50%);
  }

  .timeline-page .stem,
  .timeline-page .year { display: none; }

  .timeline-page .card { position: relative; align-self: stretch; margin: 0; }

  /* Dot on the axis, on the right of each card. */
  .timeline-page .card::before {
    content: "";
    position: absolute;
    top: 1rem;
    right: calc(9.5px - 2rem);
    transform: translateX(50%);
    width: 14px; height: 14px;
    border-radius: 50%;
    background: var(--accent);
    border: 3px solid var(--background);
    box-sizing: content-box;
  }
}

@media (prefers-reduced-motion: reduce) {
  .timeline-page .card { transition: none; }
  .timeline-page .detail-popover { animation: none; }
}
`;
