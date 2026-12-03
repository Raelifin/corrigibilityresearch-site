// Research Atlas: shared helpers and the view switcher.
//
// The page shows atlasMilestones (assets/atlas-data.js) in one of
// several views. Each view lives in its own file, loaded after this one, and
// registers itself with atlas.registerView({...}):
//   id          used in the URL: /atlas/?view=<id> (the first view is the
//               default and gets no parameter)
//   label       button text
//   element     the view's container, hidden while another view is shown
//   comingSoon  optional; the button is shown but disabled
//   onShow()    optional; called each time the view becomes visible
//   reveal(id)  optional; bring a milestone into view, for /atlas/#<id> links
// Once every view has registered, the switcher is built into [data-view-switch].

const atlas = (() => {
  const parseDate = date => date.split("-").map(Number);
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
  const dateElement = (milestone, className) => {
    const time = textElement("time", className, formatDate(milestone.date));
    time.dateTime = `${milestone.date}-01`;
    return time;
  };

  // A milestone's title, authors, tag, summary and relevance, as used by both
  // the list entries and the timeline cards. headingLevel is the title's level.
  const milestoneDetails = (milestone, headingLevel) => {
    const title = document.createElement(`h${headingLevel}`);
    const link = textElement("a", "", milestone.title);
    title.className = "milestone-title";
    link.href = milestone.href;
    title.append(link);
    const nodes = [title, textElement("p", "milestone-authors", milestone.authors)];
    if (milestone.publication) nodes.push(textElement("p", "milestone-publication", milestone.publication));
    if (milestone.classification) nodes.push(textElement("p", "milestone-tag", milestone.classification));
    for (const [heading, text, extraClass] of [["Summary", milestone.summary, ""], ["Relevance to Corrigibility", milestone.relevance, " milestone-relevance"]]) {
      const section = document.createElement("section");
      section.className = `milestone-section${extraClass}`;
      section.append(textElement(`h${headingLevel + 1}`, "milestone-label", heading), textElement("p", "milestone-copy", text));
      nodes.push(section);
    }
    return nodes;
  };

  const views = [];
  return {
    parseDate,
    formatDate,
    textElement,
    dateElement,
    milestoneDetails,
    milestones: [...atlasMilestones].sort((a, b) => a.date.localeCompare(b.date)),
    registerView: view => views.push(view),
    views
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  const switcher = document.querySelector("[data-view-switch]");
  const views = atlas.views;
  if (!switcher || !views.length) return;

  const available = views.filter(view => !view.comingSoon);
  const buttons = new Map();
  let current;

  const show = (view, {updateUrl = true} = {}) => {
    current = view;
    for (const other of available) other.element.hidden = other !== view;
    for (const [id, button] of buttons) button.setAttribute("aria-pressed", String(id === view.id));
    view.onShow?.();
    if (updateUrl) {
      const url = new URL(location.href);
      if (view === available[0]) url.searchParams.delete("view");
      else url.searchParams.set("view", view.id);
      history.replaceState(null, "", url);
    }
  };

  switcher.setAttribute("role", "group");
  switcher.setAttribute("aria-label", "View");
  for (const view of views) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = view.label;
    if (view.comingSoon) {
      button.disabled = true;
      button.append(" ", atlas.textElement("span", "view-switch-note", "(Coming soon)"));
    } else {
      button.setAttribute("aria-controls", view.element.id);
      button.addEventListener("click", () => show(view));
      buttons.set(view.id, button);
    }
    switcher.append(button);
  }

  // Honour ?view=<id>; an unknown or unavailable view falls back to the
  // default and its parameter is dropped from the URL.
  const requested = new URLSearchParams(location.search).get("view");
  const requestedView = available.find(view => view.id === requested);
  show(requestedView || available[0], {updateUrl: requested !== null && !requestedView});

  const revealFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && atlas.milestones.some(milestone => milestone.id === id)) current.reveal?.(id);
  };
  revealFromHash();
  window.addEventListener("hashchange", revealFromHash);
});
