// Research Atlas timeline view: milestones on a proportionally spaced
// vertical timeline, in [data-timeline-track] inside [data-timeline-viewport].
//
// Each milestone is a circle (a button that anchors its card), a label box
// (a larger click target for the same toggle), and a card that shows on hover
// or focus, or stays open while anchored. At most one card is anchored; Escape
// or a click outside closes it. The track's year range and height come from
// the data.

{
  const viewport = document.querySelector("[data-timeline-viewport]");
  const track = document.querySelector("[data-timeline-track]");
  if (viewport && track) {
    const largeScreen = window.matchMedia("(min-width: 1120px)");
    const milestones = atlas.milestones;
    const years = milestones.map(milestone => atlas.parseDate(milestone.date)[0]);
    const startYear = Math.min(...years);
    const endYear = Math.max(...years) + 1;
    const positionForDate = date => {
      const [year, month] = atlas.parseDate(date);
      return year - startYear + (month - 1) / 12;
    };

    track.style.setProperty("--timeline-years", endYear - startYear);

    // Year axis
    const axis = document.createElement("div");
    axis.className = "timeline-axis";
    axis.setAttribute("aria-hidden", "true");
    for (let tickYear = startYear; tickYear < endYear; tickYear += 2) {
      const tick = atlas.textElement("span", "", tickYear);
      tick.style.setProperty("--timeline-offset", tickYear - startYear);
      axis.append(tick);
    }
    track.append(axis);

    // Anchoring
    const setOpen = (item, open) => {
      item.classList.toggle("is-open", open);
      item.querySelector(".timeline-marker").setAttribute("aria-expanded", String(open));
    };
    const closeAll = () => {
      for (const openItem of track.querySelectorAll(".timeline-milestone.is-open")) setOpen(openItem, false);
    };
    const toggle = item => {
      const willOpen = !item.classList.contains("is-open");
      closeAll();
      setOpen(item, willOpen);
    };

    // Milestones
    const itemsById = new Map();
    const milestonesPerDate = new Map();
    for (const milestone of milestones) {
      const item = document.createElement("li");
      const marker = document.createElement("button");
      const shortTitle = milestone.label || milestone.title;
      const label = atlas.textElement("span", "timeline-label", shortTitle);
      const card = document.createElement("article");

      const sameDateIndex = milestonesPerDate.get(milestone.date) || 0;
      milestonesPerDate.set(milestone.date, sameDateIndex + 1);

      item.className = "timeline-milestone";
      item.style.setProperty("--timeline-offset", positionForDate(milestone.date));
      item.style.setProperty("--timeline-date-index", sameDateIndex);

      marker.className = "timeline-marker";
      marker.type = "button";
      marker.setAttribute("aria-label", `${atlas.formatDate(milestone.date)}: ${shortTitle}`);
      marker.setAttribute("aria-expanded", "false");
      marker.setAttribute("aria-controls", `${milestone.id}-card`);
      label.title = shortTitle;

      card.id = `${milestone.id}-card`;
      card.append(...atlas.milestoneDetails(milestone, 3));
      if (milestone.title.length > 54) card.querySelector(".milestone-title").classList.add("is-long-title");

      item.append(marker, label, atlas.dateElement(milestone, "timeline-year"), card);
      track.append(item);
      itemsById.set(milestone.id, item);

      marker.addEventListener("click", () => toggle(item));
      label.addEventListener("click", () => toggle(item));
    }

    document.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      const openItem = track.querySelector(".timeline-milestone.is-open");
      if (!openItem) return;
      closeAll();
      if (openItem.contains(document.activeElement)) openItem.querySelector(".timeline-marker").focus();
    });
    document.addEventListener("click", event => {
      if (!event.target.closest(".timeline-milestone.is-open")) closeAll();
    });

    // Label placement, from the labels' measured heights, so it only runs
    // while the view is visible. Large screens: each label takes the leftmost
    // lane (column) where it clears the label above it. Lanes 0 and 1 sit left
    // of the open card; a third lane would sit under it, so the data should
    // stay sparse enough to need only two. Small screens: one lane, and each
    // label is nudged down until it clears the one above.
    const items = [...itemsById.values()];
    const labelGap = 4;
    const layoutLabels = () => {
      if (viewport.hidden) return;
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
    document.fonts?.ready.then(layoutLabels);
    largeScreen.addEventListener("change", layoutLabels);
    let resizeFrame;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(layoutLabels);
    });

    atlas.registerView({
      id: "timeline",
      label: "Timeline",
      element: viewport,
      onShow: layoutLabels,
      reveal: id => {
        const item = itemsById.get(id);
        closeAll();
        setOpen(item, true);
        item.scrollIntoView({block: "center"});
      }
    });
  }
}
