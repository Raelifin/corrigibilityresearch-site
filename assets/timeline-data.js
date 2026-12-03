// Research Atlas timeline data. Rendered by assets/timeline.js.
//
// One entry per milestone, in chronological order. Fields:
//   id              stable, human-readable, unique (author-year-short-title);
//                   used as the page anchor (#id), so never change it once
//                   published
//   date            "YYYY-MM", original publication date
//   title, authors, href (link to the original source)
//   label           optional shorter or disambiguated title for the timeline
//   publication     optional venue or format line
//   summary         neutral, site-authored summary of the work
//   relevance       site-authored note on its relevance to corrigibility
//   classification  short label, e.g. "Formal result"
//   phase           1-4, the research stage from the atlas's original
//                   four-stage framing (not currently displayed):
//                   1 identifying the problem, 2 technical solutions,
//                   3 identifying limitations, 4 general corrigibility

const timelineMilestones = [
  {
    id: "omohundro-2008-basic-ai-drives",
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
    id: "bostrom-2012-superintelligent-will",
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
    id: "soares-2015-corrigibility",
    label: "Corrigibility (Soares et al.)",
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
    id: "orseau-2016-safely-interruptible-agents",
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
    id: "hadfield-menell-2016-cirl",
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
    id: "christiano-2017-corrigibility",
    label: "Corrigibility (Christiano)",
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
    id: "hadfield-menell-2017-off-switch-game",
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
    id: "armstrong-2017-indifference-methods",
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
    id: "carey-2018-incorrigibility-in-cirl",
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
    id: "turner-2020-thoughts-on-corrigibility",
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
    id: "carey-2023-human-control",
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
    id: "thornley-2024-shutdown-problem",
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
    id: "harms-2024-cast",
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
    id: "potham-2025-cast-foundation-models",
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
    id: "hudson-2026-corrigibility-transformation",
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
    id: "berns-2026-deconfusing-corrigibility",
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
