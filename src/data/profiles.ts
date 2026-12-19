// The three professional lenses this portfolio can be viewed through.
//
// Same split as taxonomy.ts: identity (this file) versus content (per-record
// fields on ProjectItem/ExperienceItem in projects.ts/cv.ts). A profile is
// config, not data — adding a fourth lens later means adding one entry here,
// not touching the shared project/experience/skill records.

import type { DomainAccent } from "./taxonomy";
import type { VisualAccent } from "@/lib/accent";

export type ProfileId = "development" | "infrastructure" | "presales";

export const PROFILE_IDS: readonly ProfileId[] = ["development", "infrastructure", "presales"];

/** The homepage's five chapters (LiveActivity is the sixth, always fixed at "activity"). */
export type HomeChapterKey = "bench" | "techLogos" | "work" | "proof" | "activity" | "about" | "talk";

export const HOME_CHAPTER_KEYS: readonly HomeChapterKey[] = [
  "bench",
  "techLogos",
  "work",
  "proof",
  "activity",
  "about",
  "talk",
];

/** A hero headline is a sentence with a couple of accented words, not one string. */
export interface ProfileHeroPart {
  text: string;
  tone?: VisualAccent;
}

export interface ProfileHeroSignal {
  label: string;
  detail: string;
  tone: VisualAccent;
}

/**
 * The fields a project-detail section can be built from — the same generic
 * fields ProjectDetailPage already renders conditionally today. A lens only
 * relabels and reorders these; it cannot introduce a field the project data
 * doesn't have.
 */
export type DetailSectionSource =
  | "objective"
  | "description"
  | "strategy"
  | "architectureHighlights"
  | "metrics"
  | "technologies";

export const DETAIL_SECTION_SOURCES: readonly DetailSectionSource[] = [
  "objective",
  "description",
  "strategy",
  "architectureHighlights",
  "metrics",
  "technologies",
];

export interface ProfileDetailSection {
  source: DetailSectionSource;
  label: string;
}

/**
 * The homepage "selected work" chapter, per lens. `slugs` is an ordered subset
 * of the projects already flagged `featured` in projects.ts — a lens chooses
 * which of the flagships lead and in what order, it does not promote a project
 * that isn't featured. `src/test/profiles.test.ts` enforces both halves.
 */
/**
 * One number in the homepage's evidence band, per lens.
 *
 * `source` names the project metric the number came from. Where it is present,
 * `src/test/profiles.test.ts` checks the value against that project's real
 * metric, so a headline figure cannot drift from the project page it cites.
 * It is optional only because a few standing claims (an award, a figure whose
 * project record keeps its numbers in prose) have no metric record to point at.
 */
export interface ProfileHeadlineMetric {
  value: string;
  label: string;
  baseline?: string;
  note?: string;
  tone: VisualAccent;
  source?: { slug: string; metricLabel: string };
}

export interface ProfileWorkChapter {
  title: string;
  lede: string;
  slugs: string[];
}

export interface ProjectCardTechLimits {
  /** Chips shown on the dense /projects grid card. */
  grid: number;
  /** Chips shown on the full-width homepage row card. */
  row: number;
}

export interface ProfileConfig {
  id: ProfileId;
  /** URL segment: "/{path}". */
  path: string;
  /** Short label for the nav/switcher, e.g. "Infrastructure". */
  navLabel: string;
  /** Full name shown on the selector and in page titles, e.g. "HPC & AI Infrastructure". */
  fullLabel: string;
  accent: DomainAccent;
  /** One-line description on the profile selector. */
  selectorBlurb: string;
  heroHeadline: ProfileHeroPart[];
  heroSubhead: string;
  heroSignals: ProfileHeroSignal[];
  /** Order the homepage chapters render in. Must be a permutation of HOME_CHAPTER_KEYS. */
  homeChapterOrder: HomeChapterKey[];
  /** SKILL_GROUPS titles, in the priority order this lens shows them. */
  skillGroupOrder: string[];
  /** Optional relabeling of a skill group's displayed title for this lens. */
  skillGroupLabelOverride?: Partial<Record<string, string>>;
  projectCardTechLimit: ProjectCardTechLimits;
  /** Which featured projects lead the homepage under this lens, and the copy above them. */
  workChapter: ProfileWorkChapter;
  /** The four numbers the evidence band leads with under this lens. */
  headlineMetrics: ProfileHeadlineMetric[];
  /** Default project-detail section order/labels when a project has no authored lens sections. */
  detailTemplate: ProfileDetailSection[];
}

export const PROFILES: readonly ProfileConfig[] = [
  {
    id: "development",
    path: "development",
    navLabel: "Development",
    fullLabel: "HPC & AI Development",
    accent: "thermal",
    selectorBlurb: "Software, accelerated computing, AI, parallel systems, and technical development.",
    heroHeadline: [
      { text: "I make slow systems " },
      { text: "fast", tone: "thermal" },
      { text: ", and hard systems " },
      { text: "runnable", tone: "cryo" },
      { text: "." },
    ],
    heroSubhead:
      "I build software where speed and correctness both get checked. That includes MAK Technology's new website and leads API (45 releases, about 1,400 automated tests), a 6× inference speedup taken through five profiled versions to Tensor Cores, and a multi-agent pipeline at 92% task success where a single pass managed 52%.",
    heroSignals: [
      { label: "Compute", detail: "CUDA · MPI", tone: "thermal" },
      { label: "Quantum", detail: "Qiskit · Cirq", tone: "cryo" },
      { label: "Verified AI", detail: "PyTorch · RAG", tone: "neural" },
      { label: "Platforms", detail: "Astro · Hono · React", tone: "interface" },
    ],
    homeChapterOrder: ["bench", "techLogos", "work", "proof", "activity", "about", "talk"],
    skillGroupOrder: [
      "High-Performance Computing & Parallelism",
      "Machine Learning, Deep Learning & LLM Systems",
      "Quantum Computing & Simulation",
      "Systems, Distributed & Networking",
      "Full-Stack Development & Platforms",
      "Infrastructure, Orchestration & Automation",
      "Solution Architecture & Technical Pre-Sales",
    ],
    projectCardTechLimit: { grid: 3, row: 7 },
    workChapter: {
      title: "Three projects that show the range",
      lede: "A company website and lead pipeline I rebuilt and own end to end, an AI pipeline that had to stop being confidently wrong, and a quantum platform that runs the same circuit across three frameworks.",
      slugs: ["maktechnology-website", "cirq-rag", "qcanvas"],
    },
    headlineMetrics: [
      {
        value: "45",
        label: "Releases in 18 days",
        note: "company website and leads API",
        tone: "interface",
        source: { slug: "maktechnology-website", metricLabel: "Versioned releases" },
      },
      { value: "6×", label: "Faster inference", baseline: "FP32", note: "FP16 Tensor Cores, MNIST", tone: "thermal" },
      {
        value: "92%",
        label: "Circuit generation",
        baseline: "52%",
        note: "vs single-agent baseline",
        tone: "neural",
        source: { slug: "cirq-rag", metricLabel: "Circuit generation success" },
      },
      { value: "3rd", label: "Huawei ICT finals", note: "national, UniQ team", tone: "award" },
    ],
    detailTemplate: [
      { source: "objective", label: "The problem" },
      { source: "description", label: "What it does" },
      { source: "strategy", label: "How it was built" },
      { source: "metrics", label: "Measured result" },
      { source: "architectureHighlights", label: "Key architecture" },
      { source: "technologies", label: "Stack" },
    ],
  },
  {
    id: "infrastructure",
    path: "infrastructure",
    navLabel: "Infrastructure",
    fullLabel: "HPC & AI Infrastructure",
    accent: "systems",
    selectorBlurb: "Bare-metal provisioning, Kubernetes and HPC clusters, GitOps delivery, and enterprise GPU platforms.",
    heroHeadline: [
      { text: "I turn raw compute into platforms that " },
      { text: "scale", tone: "systems" },
      { text: ", and " },
      { text: "stay up", tone: "thermal" },
      { text: "." },
    ],
    heroSubhead:
      "I design and automate the infrastructure under HPC and AI workloads: zero-touch bare-metal provisioning, hardened Kubernetes, GitOps delivery, and Slurm over parallel storage. At MAK Technology I built these platforms for enterprise GPU-as-a-Service deployments, with no manual OS installs and all cluster state in Git. Now I design them for customers during pre-sales.",
    heroSignals: [
      { label: "Bare metal", detail: "MAAS · Warewulf · IPMI", tone: "systems" },
      { label: "Orchestration", detail: "Kubernetes · ArgoCD", tone: "systems" },
      { label: "Compute", detail: "CUDA · MPI · GPFS", tone: "thermal" },
      { label: "GPU cloud", detail: "MIG · DCGM · Rafay", tone: "neural" },
    ],
    homeChapterOrder: ["bench", "work", "techLogos", "proof", "activity", "about", "talk"],
    skillGroupOrder: [
      "Infrastructure, Orchestration & Automation",
      "Full-Stack Development & Platforms",
      "Systems, Distributed & Networking",
      "High-Performance Computing & Parallelism",
      "Solution Architecture & Technical Pre-Sales",
      "Machine Learning, Deep Learning & LLM Systems",
      "Quantum Computing & Simulation",
    ],
    skillGroupLabelOverride: {
      "Full-Stack Development & Platforms": "Platforms & Deployment",
      "Systems, Distributed & Networking": "Systems & Infrastructure",
    },
    projectCardTechLimit: { grid: 4, row: 6 },
    workChapter: {
      title: "Three platforms, from bare metal upward",
      lede: "A control plane over a bare-metal HPC cluster, a declarative path from an empty rack to a hardened Kubernetes cluster, and the multi-tenant GPU cloud architecture they were built to serve.",
      slugs: ["hpc-cluster-platform", "k8s-bare-metal-automation", "gpu-cloud-reference-architecture"],
    },
    headlineMetrics: [
      {
        value: "0",
        label: "Manual OS install steps",
        baseline: "every node",
        note: "PXE-booted and imaged from a machine profile",
        tone: "systems",
        source: { slug: "k8s-bare-metal-automation", metricLabel: "Manual OS install steps" },
      },
      {
        value: "100%",
        label: "Cluster state in Git",
        note: "declared and auto-synced; drift reconciled",
        tone: "systems",
        source: { slug: "k8s-bare-metal-automation", metricLabel: "Cluster & add-on state in Git" },
      },
      {
        value: "15 tasks",
        label: "Orchestration surface",
        note: "nine modules, four host tiers",
        tone: "interface",
        source: { slug: "hpc-cluster-platform", metricLabel: "Orchestration surface" },
      },
      {
        value: "USD 0/mo",
        label: "Hosting cost",
        note: "company website on Cloudflare Workers",
        tone: "thermal",
        source: { slug: "maktechnology-website", metricLabel: "Hosting cost" },
      },
    ],
    detailTemplate: [
      { source: "objective", label: "Infrastructure challenge" },
      { source: "architectureHighlights", label: "Architecture" },
      { source: "strategy", label: "Deployment approach" },
      { source: "metrics", label: "Operational results" },
      { source: "description", label: "Platform detail" },
      { source: "technologies", label: "Platform stack" },
    ],
  },
  {
    id: "presales",
    path: "solutions",
    navLabel: "Solutions",
    fullLabel: "Solutions & Pre-Sales",
    accent: "neural",
    selectorBlurb: "Solution design for AI and HPC buyers: RFP responses, compliance matrices, reference architectures, partner work and SLA models.",
    heroHeadline: [
      { text: "I turn " },
      { text: "requirements", tone: "neural" },
      { text: " into architectures that " },
      { text: "hold up", tone: "systems" },
      { text: "." },
    ],
    heroSubhead:
      "I lead solutions, partner and digital work at MAK Technology. On GPU cluster, GPU cloud, HPC and storage tenders I design the answer, write the compliance matrix and proposal against each clause, and check the vendor quotes before they go out. One bid I led technically went from RFQ to purchase order in 15 days.",
    heroSignals: [
      { label: "Bids", detail: "RFP · RFQ · SOW", tone: "neural" },
      { label: "Compliance", detail: "clause by clause", tone: "systems" },
      { label: "Architecture", detail: "GPU cloud · HPC · storage", tone: "thermal" },
      { label: "Partners", detail: "OEM · distributor · ISV", tone: "interface" },
    ],
    homeChapterOrder: ["bench", "proof", "work", "techLogos", "activity", "about", "talk"],
    skillGroupOrder: [
      "Solution Architecture & Technical Pre-Sales",
      "Infrastructure, Orchestration & Automation",
      "Full-Stack Development & Platforms",
      "High-Performance Computing & Parallelism",
      "Machine Learning, Deep Learning & LLM Systems",
      "Quantum Computing & Simulation",
      "Systems, Distributed & Networking",
    ],
    skillGroupLabelOverride: {
      "Full-Stack Development & Platforms": "Solution Delivery & Platforms",
      "High-Performance Computing & Parallelism": "HPC & Accelerated Computing",
      "Quantum Computing & Simulation": "Quantum Computing Platforms",
    },
    projectCardTechLimit: { grid: 3, row: 5 },
    workChapter: {
      title: "Bids, the engine behind them, and a reference design",
      lede: "Infrastructure tenders answered clause by clause, the automated proposal engine that builds and checks each package, and a multi-tenant GPU cloud architecture written for enterprise bids.",
      slugs: ["ai-hpc-bids", "proposal-engine", "gpu-cloud-reference-architecture"],
    },
    headlineMetrics: [
      {
        value: "15 days",
        label: "RFQ to purchase order",
        note: "won bid, government customer in the Gulf",
        tone: "neural",
        source: { slug: "ai-hpc-bids", metricLabel: "Won bid, RFQ to PO" },
      },
      {
        value: "~30 h",
        label: "100-clause tender response",
        note: "technical offer and compliance matrix",
        tone: "thermal",
        source: { slug: "ai-hpc-bids", metricLabel: "100-clause tender response" },
      },
      {
        value: "0",
        label: "Not Comply clauses",
        baseline: "11",
        note: "GPU-as-a-Service tender, in about 2 days",
        tone: "systems",
        source: { slug: "ai-hpc-bids", metricLabel: "Not Comply clauses" },
      },
      {
        value: "5",
        label: "Tenant isolation layers",
        note: "identity, network, quota, GPU/MIG, data",
        tone: "systems",
        source: { slug: "gpu-cloud-reference-architecture", metricLabel: "Tenant isolation layers" },
      },
    ],
    detailTemplate: [
      { source: "objective", label: "Requirements" },
      { source: "strategy", label: "Proposed approach" },
      { source: "architectureHighlights", label: "Solution architecture" },
      { source: "technologies", label: "Technology selection" },
      { source: "metrics", label: "Validation & outcome" },
      { source: "description", label: "Solution detail" },
    ],
  },
] as const satisfies readonly ProfileConfig[];

export function isProfileId(value: string): value is ProfileId {
  return (PROFILE_IDS as readonly string[]).includes(value);
}

export function getProfile(id: ProfileId): ProfileConfig {
  const profile = PROFILES.find((p) => p.id === id);
  if (!profile) throw new Error(`Unknown profile: ${id}`);
  return profile;
}

/**
 * Looks up a profile by its URL segment (`path`), not its internal `id` —
 * they differ for presales (`id: "presales"`, `path: "solutions"`), so the
 * `:profile` route param must always be resolved through this, never through
 * isProfileId/getProfile directly.
 */
export function getProfileByPath(path: string): ProfileConfig | undefined {
  return PROFILES.find((p) => p.path === path);
}

export const DEFAULT_PROFILE_ID: ProfileId = "development";
