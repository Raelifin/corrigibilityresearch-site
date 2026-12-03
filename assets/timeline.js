// Research Atlas timeline. Renders timelineMilestones (assets/timeline-data.js)
// into [data-timeline-track] as a proportionally spaced vertical timeline.
//
// Each milestone is a circle (a button that anchors its card), a label box
// (a larger click target for the same toggle), and a card that shows on hover
// or focus, or stays open while anchored. At most one card is anchored; Escape
// or a click outside closes it. A URL hash naming a milestone id opens it.
//
// The track's year range and height come from the data. Each milestone's
// colour comes from its phase (.phase-1 to .phase-4 in site.css), shown in
// its marker, label and the classification tag on its card.

const timelineTrack = document.querySelector("[data-timeline-track]");
const timelineViewport = document.querySelector("[data-timeline-viewport]");

if (timelineTrack && timelineViewport) {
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
  for (const milestone of orderedMilestones) {
    const item = document.createElement("li");
    const marker = document.createElement("button");
    const label = textElement("span", "timeline-label", milestone.label || milestone.title);
    const date = textElement("time", "timeline-year", formatDate(milestone.date));
    const article = document.createElement("article");
    const title = document.createElement("h3");
    const link = textElement("a", "", milestone.title);

    const position = positionForDate(milestone.date);
    const sameDateIndex = milestonesPerDate.get(milestone.date) || 0;
    milestonesPerDate.set(milestone.date, sameDateIndex + 1);

    item.id = milestone.id;
    item.className = `timeline-milestone phase-${milestone.phase}`;
    item.style.setProperty("--timeline-offset", position);
    item.style.setProperty("--timeline-date-index", sameDateIndex);

    marker.className = "timeline-marker";
    marker.type = "button";
    marker.setAttribute("aria-label", `${formatDate(milestone.date)}: ${milestone.label || milestone.title}`);
    marker.setAttribute("aria-expanded", "false");
    marker.setAttribute("aria-controls", `${milestone.id}-card`);
    label.title = milestone.label || milestone.title;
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

  // Label placement, from the labels' measured heights. Large screens: each
  // label takes the leftmost lane (column) where it clears the label above
  // it. Lanes 0 and 1 sit left of the open card; a third lane would sit under
  // it, so the data should stay sparse enough to need only two. Small screens:
  // one lane, and each label is nudged down until it clears the one above.
  const items = [...timelineTrack.querySelectorAll(".timeline-milestone")];
  const labelGap = 4;
  const layoutLabels = () => {
    for (const item of items) {
      item.style.removeProperty("--timeline-label-shift");
      item.style.removeProperty("--timeline-label-lane");
    }
    if (largeScreen.matches) {
      const laneBottoms = [];
      for (const item of items) {
        const box = item.querySelector(".timeline-label").getBoundingClientRect();
        let lane = laneBottoms.findIndex(bottom => bottom + labelGap <= box.top);
        if (lane === -1) lane = laneBottoms.length;
        laneBottoms[lane] = box.bottom;
        if (lane) item.style.setProperty("--timeline-label-lane", lane);
      }
      return;
    }
    let previousBottom = -Infinity;
    for (const item of items) {
      const box = item.querySelector(".timeline-label").getBoundingClientRect();
      const shift = Math.max(0, previousBottom + labelGap - box.top);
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
