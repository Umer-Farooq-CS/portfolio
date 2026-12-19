import type { DomainAccent } from "./taxonomy";

/**
 * Intents are the services page written from the visitor's side of the screen:
 * the problem they arrived with, not the capability I want to advertise.
 *
 * Each one pre-fills the contact form, so "this is my problem" and "tell Umer
 * about it" are the same click.
 */
export interface Intent {
  id: string;
  /** The visitor's problem, in their words. */
  title: string;
  /** What I actually do about it. */
  response: string;
  /** What they get back. */
  deliverables: string[];
  accent: DomainAccent;
  /** Pre-filled contact subject. */
  subject: string;
  /** Pre-filled message scaffold — prompts for the details I'd have to ask for anyway. */
  template: string;
}

export const INTENTS: Intent[] = [
  {
    id: "gpu-cloud-design",
    title: "I need this architected before we commit to it",
    response:
      "Turn the requirement into a reference architecture that holds up in customer review: multi-tenant isolation, capacity and chargeback, and the support model that lets it be sold with a commitment behind it.",
    deliverables: [
      "Reference architecture and diagram set, with the isolation model stated layer by layer",
      "RFP-grade technical response, compliance mapping and RACI",
      "SLA and incident-response framework: severity tiers, response and restore commitments, escalation ladder, RCA loop",
    ],
    accent: "neural",
    subject: "Architecture and technical proposal",
    template:
      "What the platform has to do:\n\nWho the tenants or customers are:\n\nThe bid or decision this feeds, and when:\n",
  },
  {
    id: "rfp-response",
    title: "I have an infrastructure RFP and the technical answer has to hold up",
    response:
      "Read every clause, design the answer against it, and write the compliance matrix, technical proposal and statement of work so they agree with each other. I also check the vendor quotations against the requirement before anything goes to the customer.",
    deliverables: [
      "Clause-by-clause compliance matrix, with deviations declared",
      "Technical proposal and SOW that match the matrix",
      "Quotation review covering optics, power, licensing and scope gaps",
    ],
    accent: "neural",
    subject: "RFP or tender response",
    template:
      "What the tender is for:\n\nSubmission deadline:\n\nWhat you have so far (RFP, quotes, drafts):\n",
  },
  {
    id: "cluster-platform",
    title: "I need a cluster or GPU platform stood up, not hand-run",
    response:
      "Automate the whole path, from bare-metal provisioning and hardened cluster bootstrap to GitOps delivery and the scheduler and parallel storage on top, so a rebuild is a re-run instead of an improvisation.",
    deliverables: [
      "Zero-touch provisioning and imaging from a machine profile",
      "Hardened, highly-available cluster with the state declared in Git",
      "Day-2 runbooks shipped as automation: certificate rotation, backup and restore, node replacement, upgrade, recovery",
    ],
    accent: "systems",
    subject: "Cluster or GPU platform build",
    template:
      "What the cluster is for:\n\nHardware and how it's racked today:\n\nWho operates it now, and how:\n",
  },
  {
    id: "review",
    title: "I want someone to check our architecture",
    response:
      "Read the system, find where it will break first, and say so plainly, with the reasoning behind the verdict.",
    deliverables: [
      "Written review, ordered by what will hurt soonest",
      "Concrete fixes, with effort estimates",
      "A walkthrough call to argue about it",
    ],
    /* The nine-part audit on the HPC platform is what this looks like when it
       runs against a real delivered system. */
    accent: "systems",
    subject: "Architecture review",
    template: "What the system does:\n\nWhat worries you about it:\n\nStack:\n",
  },
  {
    id: "company-website",
    title: "Our company website is slow, hard to change, or not really ours",
    response:
      "Rebuild it as a static site from typed data, host it on accounts the company owns, and put accessibility, performance and security checks in CI so it stays fast after launch.",
    deliverables: [
      "Static site with a design system, deployed from CI on tested builds only",
      "Lead capture that saves every enquiry before anyone is emailed",
      "Redirects for every old URL, plus accessibility and performance budgets on each change",
    ],
    accent: "interface",
    subject: "Company website rebuild",
    template:
      "Your current site:\n\nWhat is wrong with it:\n\nWho has to approve changes:\n",
  },
  {
    id: "cuda-kernel",
    title: "My GPU kernel is slower than it should be",
    response:
      "Profile it properly, find where the time actually goes, then fix the memory access pattern before touching anything clever.",
    deliverables: [
      "Nsight profile with the bottleneck named",
      "Optimized kernel with before/after timings",
      "A note on what to do next, and what isn't worth doing",
    ],
    accent: "thermal",
    subject: "GPU kernel performance",
    template:
      "What the kernel does:\n\nCurrent timing and hardware:\n\nWhat you've already tried:\n",
  },
  {
    id: "parallelize",
    title: "This job takes hours and I need it to take minutes",
    response:
      "Work out what's actually parallel, pick the right model (threads, MPI, GPU, or all three), and measure the scaling honestly.",
    deliverables: [
      "Scaling study with a speedup curve, not a single number",
      "Parallel implementation with correctness checks",
      "The serial fraction, so you know the ceiling",
    ],
    accent: "thermal",
    subject: "Parallelizing a slow workload",
    template: "What the job does:\n\nHow long it takes now:\n\nHardware available:\n",
  },
  {
    id: "rag",
    title: "My AI system is confidently wrong",
    response:
      "Add the thing most pipelines skip: validation. Generate, check the output actually runs, repair it, then check again.",
    deliverables: [
      "Multi-agent pipeline with a real validation loop",
      "Retrieval grounded in your own sources",
      "Evaluation harness, so 'better' means something",
    ],
    accent: "neural",
    subject: "Making an AI pipeline reliable",
    template:
      "What the system does:\n\nHow it fails right now:\n\nWhat 'correct' means for you:\n",
  },
  {
    id: "quantum-sim",
    title: "I need to simulate or compare quantum circuits",
    response:
      "Build the simulation, or the platform around it, in Qiskit, Cirq, PennyLane and OpenQASM, with conversion between them.",
    deliverables: [
      "Working simulation with visualized states and measurements",
      "Cross-framework circuit conversion where you need it",
      "A path to scale past what one machine can hold",
    ],
    accent: "cryo",
    subject: "Quantum simulation work",
    template: "What you're simulating:\n\nFramework you're on:\n\nQubit count and depth:\n",
  },
  {
    id: "full-stack",
    title: "I need the whole thing built, not just the fast part",
    response:
      "React or Next on the front, FastAPI or Node behind it, Postgres under that, containerized and deployed.",
    deliverables: [
      "Working application, deployed",
      "API with real error handling and validation",
      "CI that runs the tests before anything ships",
    ],
    accent: "interface",
    subject: "Full-stack build",
    template: "What you're building:\n\nWho uses it:\n\nTimeline:\n",
  },
];

export function getIntent(id: string | null | undefined): Intent | undefined {
  if (!id) return undefined;
  return INTENTS.find((intent) => intent.id === id);
}
