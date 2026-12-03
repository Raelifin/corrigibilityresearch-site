// Research Atlas list view (the default): every milestone in date order, with
// its summary and relevance always visible. Each entry's id is the
// milestone's id, so /atlas/#<id> links point straight at it.

{
  const list = document.querySelector("[data-atlas-list]");
  if (list) {
    for (const milestone of atlas.milestones) {
      const entry = document.createElement("li");
      const body = document.createElement("div");
      entry.className = "atlas-entry";
      entry.id = milestone.id;
      body.className = "atlas-entry-body";
      body.append(...atlas.milestoneDetails(milestone, 2));
      entry.append(atlas.dateElement(milestone, "atlas-entry-date"), body);
      list.append(entry);
    }

    atlas.registerView({
      id: "list",
      label: "List",
      element: list,
      reveal: id => document.getElementById(id)?.scrollIntoView()
    });
  }
}
