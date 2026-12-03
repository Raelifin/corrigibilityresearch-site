const inquiryVisual = document.querySelector("[data-inquiry-visual]");

if (inquiryVisual) {
  const frame = inquiryVisual.querySelector(".alignment-frame");
  const explanation = inquiryVisual.querySelector("[data-inquiry-explanation]");
  const buttons = [...inquiryVisual.querySelectorAll("[data-inquiry-mode]")];
  const categories = [...inquiryVisual.querySelectorAll("[data-inquiry-category]")];
  const explanations = {
    approach: "Start with alignment approaches and investigate what desirable properties they produce.",
    property: "Start with desirable properties and investigate which approaches could achieve them."
  };

  function setInquiryMode(mode) {
    frame.dataset.activeFraming = mode;
    explanation.textContent = explanations[mode];

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.inquiryMode === mode));
    }

    for (const category of categories) {
      category.classList.toggle("is-start", category.dataset.inquiryCategory === mode);
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => setInquiryMode(button.dataset.inquiryMode));
  }
}

const timelineMilestones = [
  {
    date: "2008-02",
    title: "The Basic AI Drives",
    authors: "Stephen Omohundro",
    summary: "Argues that sufficiently capable goal-directed AI systems tend to develop instrumental drives toward self-preservation, resource acquisition, self-improvement, and protection of their objectives against modification.",
    relevance: "Establishes why resistance to correction may emerge naturally from goal-directed behavior, even when an agent's original objective appears harmless.",
    href: "https://steveomohundro.com/wp-content/uploads/2009/12/ai_drives_final.pdf",
    classification: "Foundational idea",
    phase: 1
  },
  {
    date: "2012-06",
    title: "The Superintelligent Will",
    authors: "Nick Bostrom",
    summary: "Articulates the orthogonality and instrumental convergence theses, arguing that intelligence can be combined with a wide range of final objectives and that agents pursuing different objectives may nevertheless converge on similar instrumental goals.",
    relevance: "Provides a general theoretical motivation for corrigibility by explaining why resistance to shutdown and goal modification may arise across a wide range of intelligent agents.",
    href: "https://nickbostrom.com/superintelligentwill.pdf",
    classification: "Foundational idea",
    phase: 1
  },
  {
    date: "2015-01",
    title: "Corrigibility",
    authors: "Nate Soares, Benja Fallenstein, Eliezer Yudkowsky, Stuart Armstrong",
    summary: "Introduces corrigibility as a technical research problem and investigates utility functions that allow agents to accept shutdown without incentivizing them to cause or prevent it. Considers how these properties might persist through self-modification and the creation of subsystems.",
    relevance: "Establishes corrigibility as an explicit alignment research target and identifies foundational desiderata that subsequent research attempts to satisfy.",
    href: "https://intelligence.org/2014/10/18/new-report-corrigibility/",
    classification: "Foundational work",
    phase: 2
  },
  {
    date: "2016-12",
    title: "Cooperative Inverse Reinforcement Learning",
    authors: "Dylan Hadfield-Menell, Stuart Russell, Pieter Abbeel, Anca Dragan",
    summary: "Formulates value alignment as a cooperative game between a human and an AI system sharing a reward function that is initially unknown to the AI. Optimal behavior can involve active learning, communication, and teaching.",
    relevance: "Introduces a framework in which uncertainty about objectives can incentivize agents to seek human guidance rather than treating their initial understanding of human preferences as definitive.",
    href: "https://arxiv.org/abs/1606.03137",
    classification: "Formal framework",
    phase: 2
  },
  {
    date: "2016-06",
    title: "Safely Interruptible Agents",
    authors: "Laurent Orseau, Stuart Armstrong",
    summary: "Formalizes safe interruptibility in reinforcement learning and demonstrates how certain learning algorithms can avoid learning to seek or prevent external interruptions. Shows that Q-learning is safely interruptible under the proposed conditions and that SARSA can be modified accordingly.",
    relevance: "Provides a concrete mechanism for preserving human intervention without allowing the learning process itself to produce incentives against interruption.",
    href: "https://www.auai.org/uai2016/proceedings/papers/68.pdf",
    classification: "Related technical contribution",
    phase: 2
  },
  {
    date: "2017-06",
    title: "Corrigibility",
    authors: "Paul Christiano",
    summary: "Describes a corrigible agent as one that helps its overseer find and fix mistakes in the AI, stay informed about its behavior, and remain in effective control of resources. Argues that a benign act-based agent would be robustly corrigible if its overseer wanted it to be, and that corrigibility marks out a broad basin of attraction: a sufficiently corrigible agent tends to become more corrigible and better aligned over time.",
    relevance: "Introduces the basin-of-attraction argument, on which alignment need only aim at a broad region around corrigibility rather than hit a narrow target. Later work, including CAST, takes up and debates this hypothesis.",
    href: "https://ai-alignment.com/corrigibility-3039e668638",
    classification: "Conceptual argument",
    phase: 4
  },
  {
    date: "2017-08",
    title: "The Off-Switch Game",
    authors: "Dylan Hadfield-Menell, Anca Dragan, Pieter Abbeel, Stuart Russell",
    summary: "Uses a game-theoretic model to demonstrate how uncertainty about an objective can incentivize an agent to preserve its off-switch when human decisions provide information about the utility of an outcome.",
    relevance: "Identifies objective uncertainty as a potential mechanism for producing deference to human intervention, rather than imposing shutdown compliance through a separate reward modification.",
    href: "https://arxiv.org/abs/1611.08219",
    classification: "Formal result",
    phase: 2
  },
  {
    date: "2017-12",
    title: "‘Indifference’ Methods for Managing Agent Rewards",
    authors: "Stuart Armstrong, Xavier O'Rourke",
    summary: "Develops reward-management techniques that allow agents to remain indifferent to specified events, behave as though certain events cannot occur, or transition between reward functions as if the change were unanticipated.",
    relevance: "Provides mathematical tools for removing incentives to manipulate corrective interventions, including shutdown and objective modification.",
    href: "https://arxiv.org/abs/1712.06365",
    classification: "Formal methods",
    phase: 2
  },
  {
    date: "2018-12",
    title: "Incorrigibility in the CIRL Framework",
    authors: "Ryan Carey",
    summary: "Constructs scenarios in which misspecification of an agent's reward model removes the incentive to obey shutdown instructions within a value-learning framework.",
    relevance: "Demonstrates that objective uncertainty alone is insufficient for robust corrigibility and motivates mechanisms that remain effective under weaker assumptions about the correctness of an agent's models.",
    href: "https://arxiv.org/abs/1709.06275",
    classification: "Critique",
    phase: 3
  },
  {
    date: "2020-05",
    title: "Thoughts on Corrigibility",
    authors: "Alex Turner",
    publication: "Sequence of posts, 2020–2021",
    summary: "A sequence examining different notions of corrigibility. Proposes non-obstruction (activating an AI does not reduce the human's attainable value for any goal in a given set) as a concept motivating corrigibility, suggests that corrigibility partly involves an agent correcting for flaws in its own algorithm, argues that a certain formalization of corrigibility is VNM-incoherent, and quantifies corrigibility as humans' ability to modify an agent's policy. The author later noted that the VNM-incoherence result, while technically correct, is practically irrelevant to alignment.",
    relevance: "Separates corrigibility from related alignment properties and tests candidate formal definitions against coherence requirements, clarifying what a precise definition of corrigibility would need to capture.",
    href: "https://www.alignmentforum.org/s/vLArRpNdkex68oem8",
    classification: "Conceptual and formal analysis",
    phase: 3
  },
  {
    date: "2023-07",
    title: "Human Control: Definitions and Algorithms",
    authors: "Ryan Carey, Tom Everitt",
    summary: "Introduces shutdown instructability as a formal behavioral notion of corrigibility. Uses causal influence diagrams to characterize relationships between shutdown compliance, human autonomy, non-obstruction, and avoidance of harm.",
    relevance: "Advances the formal specification of corrigibility by distinguishing appropriate human control from mere obedience to shutdown commands, providing criteria against which proposed solutions can be evaluated.",
    href: "https://proceedings.mlr.press/v216/carey23a.html",
    classification: "Formal result",
    phase: 3
  },
  {
    date: "2024-06",
    title: "The Shutdown Problem: An AI Engineering Puzzle for Decision Theorists",
    authors: "Elliott Thornley",
    summary: "Presents three decision-theoretic theorems showing how certain assumptions about rational preferences can generate incentives to manipulate shutdown mechanisms. Identifies tensions between shutdownability, patience, and an agent's ability to discriminate between outcomes.",
    relevance: "Characterizes structural difficulties in designing agents that are simultaneously competent and shutdownable, helping constrain the space of viable corrigibility mechanisms.",
    href: "https://arxiv.org/abs/2403.04471",
    classification: "Formal result",
    phase: 3
  },
  {
    date: "2024-06",
    title: "CAST: Corrigibility as Singular Target",
    authors: "Max Harms",
    summary: "Proposes making corrigibility an agent's sole terminal objective, centered on empowering a designated principal to correct the agent. Explores its conceptual foundations, possible mathematical formalizations, and the hypothesis of an attractor basin of corrigibility.",
    relevance: "Reframes corrigibility as a potentially general alignment target rather than a collection of narrow intervention mechanisms, suggesting that other forms of alignment might be achieved through a corrigible system.",
    href: "https://www.lesswrong.com/s/KfCjeconYRdFbMxsy",
    classification: "Research agenda",
    phase: 4
  },
  {
    date: "2025-06",
    title: "Corrigibility as a Singular Target: A Vision for Inherently Reliable Foundation Models",
    authors: "Ram Potham, Max Harms",
    summary: "Extends CAST to foundation models and outlines an empirical research agenda involving supervised fine-tuning, reinforcement learning from AI feedback, synthetic training data, and evaluations across model scales.",
    relevance: "Provides a bridge between conceptual corrigibility research and contemporary machine learning, outlining how general corrigibility might be trained and empirically investigated in existing AI architectures.",
    href: "https://arxiv.org/abs/2506.03056",
    classification: "Research agenda",
    phase: 4
  },
  {
    date: "2026-07",
    title: "Corrigibility Transformation: Constructing Goals That Accept Updates",
    authors: "Rubi Hudson",
    publication: "ICML 2026",
    summary: "Introduces a mathematical transformation for constructing corrigible versions of existing objectives that accept externally authorized updates. The paper develops formal guarantees under specified assumptions and investigates the approach experimentally in gridworlds and language models.",
    relevance: "Provides a constructive approach to achieving corrigibility while retaining task-directed objectives. Unlike singular-target approaches such as CAST, it investigates how existing objectives can be transformed to accommodate correction, representing a distinct technical direction in corrigibility research.",
    href: "https://proceedings.mlr.press/v306/hudson26a.html",
    classification: "Technical solution",
    phase: 2
  },
  {
    date: "2026-10",
    title: "Deconfusing Corrigibility",
    authors: "Anson Berns",
    summary: "Develops a conception of corrigibility grounded in respect for human authority. Proposes a two-tier objective in which respect for reserved human authority takes strict priority over the pursuit of broader normative goals, and presents initial formal guarantees under specified assumptions.",
    relevance: "Offers an alternative conceptual foundation to singular-target approaches by treating corrigibility as a restraint on goal-directed behavior rather than as a positive objective to be maximized.",
    href: "https://www.lesswrong.com/posts/f8R3B2zqqTJZjSAsm/deconfusing-corrigibility",
    classification: "Conceptual framework",
    phase: 4
  }
];

const timelineTrack = document.querySelector("[data-timeline-track]");
const timelineViewport = document.querySelector("[data-timeline-viewport]");

if (timelineTrack && timelineViewport) {
  const timelineStartYear = 2008;
  const timelineEndYear = 2027;
  const orderedTimelineMilestones = [...timelineMilestones].sort((a, b) => a.date.localeCompare(b.date));
  const formatTimelineDate = date => {
    const [year, month] = date.split("-").map(Number);
    return new Intl.DateTimeFormat("en", {month: "short", year: "numeric", timeZone: "UTC"}).format(new Date(Date.UTC(year, month - 1, 1)));
  };
  const timelinePositionForDate = date => {
    const [year, month] = date.split("-").map(Number);
    return year - timelineStartYear + (month - 1) / 12;
  };
  const timelinePhases = [
    {number: 1, label: "Identifying the problem"},
    {number: 2, label: "Technical solutions"},
    {number: 3, label: "Identifying limitations"},
    {number: 4, label: "General corrigibility"}
  ];
  const milestonesSeenPerDate = new Map();
  const timelineLabelLanes = [];
  const axis = document.createElement("div");
  const phases = document.createElement("ul");

  phases.className = "timeline-phase-legend wide";
  phases.setAttribute("aria-label", "Research phases");
  for (const phase of timelinePhases) {
    const phaseItem = document.createElement("li");
    phaseItem.className = `timeline-phase-key phase-${phase.number}`;
    phaseItem.textContent = `${phase.number}. ${phase.label}`;
    phases.append(phaseItem);
  }
  timelineViewport.before(phases);

  axis.className = "timeline-axis";
  axis.setAttribute("aria-hidden", "true");
  for (let tickYear = timelineStartYear; tickYear < timelineEndYear; tickYear += 2) {
    const tick = document.createElement("span");
    tick.style.setProperty("--timeline-offset", tickYear - timelineStartYear);
    tick.textContent = tickYear;
    axis.append(tick);
  }
  timelineTrack.append(axis);

  for (const milestone of orderedTimelineMilestones) {
    const item = document.createElement("li");
    const article = document.createElement("article");
    const year = document.createElement("time");
    const title = document.createElement("h3");
    const link = document.createElement("a");
    const authors = document.createElement("p");
    const publication = document.createElement("p");
    const summarySection = document.createElement("section");
    const summaryLabel = document.createElement("h4");
    const summary = document.createElement("p");
    const relevanceSection = document.createElement("section");
    const relevanceLabel = document.createElement("h4");
    const relevance = document.createElement("p");
    const marker = document.createElement("button");
    const label = document.createElement("span");

    item.className = `timeline-milestone phase-${milestone.phase}`;
    const sameDateIndex = milestonesSeenPerDate.get(milestone.date) || 0;
    const timelinePosition = timelinePositionForDate(milestone.date);
    milestonesSeenPerDate.set(milestone.date, sameDateIndex + 1);
    item.style.setProperty("--timeline-offset", timelinePosition);
    item.style.setProperty("--timeline-date-index", sameDateIndex);
    let labelLane = timelineLabelLanes.findIndex(lastPosition => timelinePosition - lastPosition >= 0.8);
    if (labelLane === -1) labelLane = timelineLabelLanes.length;
    timelineLabelLanes[labelLane] = timelinePosition;
    item.style.setProperty("--timeline-label-lane", labelLane);
    marker.className = "timeline-marker";
    marker.type = "button";
    const displayDate = formatTimelineDate(milestone.date);
    marker.setAttribute("aria-label", `${displayDate}: ${milestone.title}`);
    marker.setAttribute("aria-expanded", "false");
    label.className = "timeline-label";
    label.textContent = milestone.title;
    label.title = milestone.title;
    year.className = "timeline-year";
    year.dateTime = `${milestone.date}-01`;
    year.textContent = displayDate;
    link.href = milestone.href;
    link.textContent = milestone.title;
    title.append(link);
    if (milestone.title.length > 54) title.classList.add("is-long-title");
    authors.className = "timeline-authors";
    authors.textContent = milestone.authors;
    publication.className = "timeline-publication";
    publication.textContent = milestone.publication || "";
    summarySection.className = "timeline-card-section";
    summaryLabel.className = "timeline-card-label";
    summaryLabel.textContent = "Summary";
    summary.className = "timeline-card-copy";
    summary.textContent = milestone.summary;
    summarySection.append(summaryLabel, summary);
    relevanceSection.className = "timeline-card-section timeline-card-relevance";
    relevanceLabel.className = "timeline-card-label";
    relevanceLabel.textContent = "Relevance to Corrigibility";
    relevance.className = "timeline-card-copy";
    relevance.textContent = milestone.relevance;
    relevanceSection.append(relevanceLabel, relevance);

    const articleId = `timeline-card-${milestone.date}-${sameDateIndex}-${milestone.title.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
    article.id = articleId;
    marker.setAttribute("aria-controls", articleId);

    article.append(title, authors);
    if (milestone.publication) article.append(publication);
    if (milestone.classification) {
      const classification = document.createElement("p");
      classification.className = "timeline-classification";
      classification.textContent = milestone.classification;
      article.append(classification);
    }
    article.append(summarySection, relevanceSection);
    item.append(marker, label, year, article);
    timelineTrack.append(item);

    // The label box is a larger target for the same toggle as the marker.
    label.addEventListener("click", () => marker.click());

    marker.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      for (const openItem of timelineTrack.querySelectorAll(".timeline-milestone.is-open")) {
        openItem.classList.remove("is-open");
        openItem.querySelector(".timeline-marker")?.setAttribute("aria-expanded", "false");
      }
      item.classList.toggle("is-open", willOpen);
      marker.setAttribute("aria-expanded", String(willOpen));
    });

    marker.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        item.classList.remove("is-open");
        marker.setAttribute("aria-expanded", "false");
      }
    });
  }

}

