// Research Atlas timeline. Renders timelineMilestones (assets/timeline-data.js)
// into [data-timeline-track] as a proportionally spaced vertical timeline.
//
// Each milestone is a circle (a button that anchors its card), a label box
// (a larger click target for the same toggle), and a card that shows on hover
// or focus, or stays open while anchored. At most one card is anchored; Escape
// or a click outside closes it. A URL hash naming a milestone id opens it.
//
// The track's year range and height come from the data. Label placement:
// on large screens labels spread into side-by-side lanes; on smaller screens
// they stay in one column and are nudged down just enough not to overlap.

const timelineTrack = document.querySelector("[data-timeline-track]");
const timelineViewport = document.querySelector("[data-timeline-viewport]");

if (timelineTrack && timelineViewport) {
  const timelinePhases = [
    {number: 1, label: "Identifying the problem"},
    {number: 2, label: "Technical solutions"},
    {number: 3, label: "Identifying limitations"},
    {number: 4, label: "General corrigibility"}
  ];
  const largeScreen = window.matchMedia("(min-width: 1120px)");

  const parseDate = date => date.split("-").map(Number);
  const orderedMilestones = [...timelineMilestones].sort((a, b) => a.date.localeCompare(b.date));
  const years = orderedMilestones.map(milestone => parseDate(milestone.date)[0]);
  const startYear = Math.min(...years);
  const endYear = Math.max(...years) + 1;
  const positionForDate = date => {
    const [year, month] = parseDate(date);
    return year - startYear + (month - 1) / 12;
  };
  const formatDate = date => {
    const [year, month] = parseDate(date);
    return new Intl.DateTimeFormat("en", {month: "short", year: "numeric", timeZone: "UTC"}).format(new Date(Date.UTC(year, month - 1, 1)));
  };
  const textElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    return element;
  };

  timelineTrack.style.setProperty("--timeline-years", endYear - startYear);

  // Phase legend
  const legend = document.createElement("ul");
  legend.className = "timeline-phase-legend wide";
  legend.setAttribute("aria-label", "Research phases");
  for (const phase of timelinePhases) {
    legend.append(textElement("li", `timeline-phase-key phase-${phase.number}`, `${phase.number}. ${phase.label}`));
  }
  timelineViewport.before(legend);

  // Year axis
  const axis = document.createElement("div");
  axis.className = "timeline-axis";
  axis.setAttribute("aria-hidden", "true");
  for (let tickYear = startYear; tickYear < endYear; tickYear += 2) {
    const tick = textElement("span", "", tickYear);
    tick.style.setProperty("--timeline-offset", tickYear - startYear);
    axis.append(tick);
  }
  timelineTrack.append(axis);

  // Anchoring
  const setOpen = (item, open) => {
    item.classList.toggle("is-open", open);
    item.querySelector(".timeline-marker").setAttribute("aria-expanded", String(open));
  };
  const closeAll = () => {
    for (const openItem of timelineTrack.querySelectorAll(".timeline-milestone.is-open")) setOpen(openItem, false);
  };
  const toggle = item => {
    const willOpen = !item.classList.contains("is-open");
    closeAll();
    setOpen(item, willOpen);
  };

  // Milestones
  const milestonesPerDate = new Map();
  const labelLanes = [];
  for (const milestone of orderedMilestones) {
    const item = document.createElement("li");
    const marker = document.createElement("button");
    const label = textElement("span", "timeline-label", milestone.title);
    const date = textElement("time", "timeline-year", formatDate(milestone.date));
    const article = document.createElement("article");
    const title = document.createElement("h3");
    const link = textElement("a", "", milestone.title);

    const position = positionForDate(milestone.date);
    const sameDateIndex = milestonesPerDate.get(milestone.date) || 0;
    milestonesPerDate.set(milestone.date, sameDateIndex + 1);
    let lane = labelLanes.findIndex(lastPosition => position - lastPosition >= 0.8);
    if (lane === -1) lane = labelLanes.length;
    labelLanes[lane] = position;

    item.id = milestone.id;
    item.className = `timeline-milestone phase-${milestone.phase}`;
    item.style.setProperty("--timeline-offset", position);
    item.style.setProperty("--timeline-date-index", sameDateIndex);
    item.style.setProperty("--timeline-label-lane", lane);

    marker.className = "timeline-marker";
    marker.type = "button";
    marker.setAttribute("aria-label", `${formatDate(milestone.date)}: ${milestone.title}`);
    marker.setAttribute("aria-expanded", "false");
    marker.setAttribute("aria-controls", `${milestone.id}-card`);
    label.title = milestone.title;
    date.dateTime = `${milestone.date}-01`;

    article.id = `${milestone.id}-card`;
    link.href = milestone.href;
    title.append(link);
    if (milestone.title.length > 54) title.classList.add("is-long-title");
    article.append(title, textElement("p", "timeline-authors", milestone.authors));
    if (milestone.publication) article.append(textElement("p", "timeline-publication", milestone.publication));
    if (milestone.classification) article.append(textElement("p", "timeline-classification", milestone.classification));
    for (const [heading, text, extraClass] of [["Summary", milestone.summary, ""], ["Relevance to Corrigibility", milestone.relevance, " timeline-card-relevance"]]) {
      const section = document.createElement("section");
      section.className = `timeline-card-section${extraClass}`;
      section.append(textElement("h4", "timeline-card-label", heading), textElement("p", "timeline-card-copy", text));
      article.append(section);
    }

    item.append(marker, label, date, article);
    timelineTrack.append(item);

    marker.addEventListener("click", () => toggle(item));
    label.addEventListener("click", () => toggle(item));
  }

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const openItem = timelineTrack.querySelector(".timeline-milestone.is-open");
    if (!openItem) return;
    closeAll();
    if (openItem.contains(document.activeElement)) openItem.querySelector(".timeline-marker").focus();
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".timeline-milestone.is-open")) closeAll();
  });

  // Small screens: nudge each label down until it clears the one above.
  const items = [...timelineTrack.querySelectorAll(".timeline-milestone")];
  const layoutLabels = () => {
    for (const item of items) item.style.removeProperty("--timeline-label-shift");
    if (largeScreen.matches) return;
    let previousBottom = -Infinity;
    for (const item of items) {
      const box = item.querySelector(".timeline-label").getBoundingClientRect();
      const shift = Math.max(0, previousBottom + 4 - box.top);
      if (shift) item.style.setProperty("--timeline-label-shift", `${shift}px`);
      previousBottom = box.bottom + shift;
    }
  };
  layoutLabels();
  document.fonts?.ready.then(layoutLabels);
  largeScreen.addEventListener("change", layoutLabels);
  let resizeFrame;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(layoutLabels);
  });

  // Open the milestone named in the URL hash, e.g. /atlas/#harms-2024-cast.
  const openFromHash = () => {
    const item = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!item?.classList.contains("timeline-milestone")) return;
    closeAll();
    setOpen(item, true);
  };
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
}
