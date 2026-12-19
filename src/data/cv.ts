// CV content that the rest of the site doesn't already carry.
//
// Everything /cv can read from profile.ts (summary, education, certifications,
// skills) and projects.ts, it reads from there — so the CV cannot drift from
// /about or /projects. What lives here is only what those files lack: work
// history, coursework as data, awards, spoken languages, and which projects the
// CV puts forward.
//
// Sources: master_detailed_cv.tex at the repo root, and Career Inventory/
// CAREER-FACTS.md for roles and dates from Jun 2026 (titles follow LinkedIn).

import { z } from "zod";
import { EDUCATION } from "./profile";
import { PROJECTS, getProjectBySlug, type ProjectItem } from "./projects";
import { SITE_LINKS } from "./siteLinks";
import { PROFILE_IDS, type ProfileId } from "./profiles";

export interface ExperienceItem {
  role: string;
  organisation: string;
  location: string;
  period: string;
  /** One clause per line. Numbers carry their unit and, where one exists, a baseline. */
  points: string[];
  technologies?: string[];
  /**
   * Per-profile emphasis: which `points` this lens leads with, and in what
   * order (indices into `points`, a subset allowed). The role and dates never
   * change between lenses — only which of its real bullet points lead.
   */
  lensEmphasis?: Partial<Record<ProfileId, number[]>>;
}

/** `points` reordered/subset for a lens, or the full list in written order if none is authored. */
export function getExperiencePoints(item: ExperienceItem, profileId: ProfileId): string[] {
  const indices = item.lensEmphasis?.[profileId];
  if (!indices) return item.points;
  return indices.map((i) => item.points[i]);
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Solutions, Partner and Digital Lead",
    organisation: "MAK Technology",
    location: "Dubai, United Arab Emirates",
    period: "Dec 2026 – present",
    points: [
      "Lead the company's Solutions, Partner and Digital unit, reporting to the CEO: pre-sales and solution design for AI and HPC infrastructure, partner work, and the company website.",
      "Own maktechnology.com end to end. Rebuilt it as a 17-page static Astro site with 45 versioned releases and about 1,400 automated tests, moved hosting to company-owned Cloudflare Workers at USD 0 a month, and moved both company domains to new DNS with no downtime. Public launch is planned for the end of December 2026.",
      "Built the leads API behind the site's forms on Cloudflare Workers and D1. Each lead is saved before the visitor gets a response and emailed afterwards, with leased retries so none is lost or sent twice, at 0.39 ms of CPU per lead.",
      "Wrote the company's house standard for proposals, quotations, diagrams and decks, with generator-built templates and seven generators.",
      "Built the partner section of the new website, and re-cut the company profile for each partner meeting (18 versions for 6 recipients) with a generator chain that exports native PowerPoint.",
    ],
    technologies: [
      "Astro",
      "TypeScript",
      "Hono",
      "Cloudflare Workers",
      "D1",
      "Microsoft Graph",
      "GitLab CI",
      "Playwright",
      "Microsoft 365",
      "Entra ID",
      "Python",
    ],
    lensEmphasis: {
      // Pre-sales leads with the unit and the partner work; development with
      // what was built; infrastructure with hosting and the API runtime.
      // Development is the default lens and the one the CV PDF prints, so it
      // keeps every point.
      presales: [0, 4, 3, 1],
      development: [1, 2, 0, 3, 4],
      infrastructure: [0, 1, 2],
    },
  },
  {
    role: "HPC & AI Infrastructure Engineer",
    organisation: "MAK Technology",
    location: "Dubai, United Arab Emirates",
    period: "Jun – Dec 2026",
    points: [
      "Designed and automated bare-metal Kubernetes and HPC platforms for enterprise GPU-as-a-Service deployments: no manual OS install steps, all cluster and add-on state declared in Git, and five day-2 runbooks shipped as automation.",
      "Built the control plane that replaced manual SSH and ad-hoc playbooks on a production HPC cluster: 15 orchestrated tasks over four host tiers, with live log streaming and OIDC-gated RBAC.",
      "Ran a nine-part security and performance audit of a delivered platform and closed 5 critical and 1 high finding, out of 20 tracked, before handover.",
      "Technical lead on a GPU workstation and switching supply bid for a government customer in the Gulf, which went from RFQ to purchase order in 15 days. Before the order, caught an optics form-factor mismatch, a cable drawing more power than its port allows, and fabricated third-party datasheets.",
      "Wrote the technical offer and a 100-clause compliance matrix for a two-site storage and backup tender in about 30 hours, finishing at 70 Comply, 10 Partially Comply and 0 Not Comply.",
      "Built a proposal engine that turns an RFP into one consistent package of documents, workbooks, diagrams and decks: 21 agent skills, 32 Python tools and checks in GitLab CI, with 558 commits as sole committer.",
      "Authored GPU cloud reference architectures with a five-layer tenant isolation model and about 50 architecture diagrams, plus the SLA and incident-response model behind them.",
      "Wrote an internal operations handbook for the Rafay GPU cloud platform: 14 documents and 6 hands-on labs.",
    ],
    technologies: [
      "Kubernetes",
      "Ansible",
      "Kubespray",
      "MAAS",
      "ArgoCD",
      "Terraform",
      "Slurm",
      "GPFS",
      "Keycloak",
      "Prometheus",
      "Python",
      "FastAPI",
    ],
    lensEmphasis: {
      // Infrastructure leads with the platforms; pre-sales with the bids and
      // the architecture; development with what was built.
      infrastructure: [0, 1, 2, 7, 6],
      presales: [3, 4, 5, 6],
      development: [5, 1, 0, 2, 3, 4, 6, 7],
    },
  },
  {
    role: "HPC & Quantum Software Engineer",
    organisation: "Open Quantum Workbench, FAST-NUCES",
    location: "Islamabad, Pakistan",
    period: "Sep 2025 – Aug 2026",
    points: [
      "Built the browser-side simulation interface and the Python compute services behind it, so a circuit could be run and inspected without a local quantum toolchain.",
      "Put Qiskit, Cirq, and PennyLane behind one interface, with OpenQASM 3.0 as the exchange format between them, and scheduled the simulation jobs on Kubernetes.",
      "Turned requirements from the group's researchers into APIs and UI that kept the physics legible.",
      "Built the GPU-accelerated and distributed side: hybrid MPI+OpenMP tensor-network simulation with CUDA contractions, for circuits past 20 qubits.",
      "Built the Cirq multi-agent RAG code assistant: 92% task success against a 52% single-pass baseline, and a 33% reduction in gate depth.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "Qiskit",
      "PennyLane",
      "OpenQASM 3.0",
      "Kubernetes",
      "CUDA",
      "MPI",
      "OpenMP",
    ],
    lensEmphasis: {
      infrastructure: [1, 3, 0],
      presales: [2, 1, 4],
      development: [3, 4, 0, 1],
    },
  },
  {
    role: "Freelance Developer, Level 2 Seller",
    organisation: "Fiverr",
    location: "Remote",
    period: "Aug 2023 – Aug 2024",
    points: [
      "Delivered 30+ full-stack applications on the MERN stack and .NET, reaching roughly 500 end users.",
      "Wrote 2D games in C++ with SFML and SDL2, with custom physics, collision detection, and a rendering path 30% faster than the first working version.",
      "Built desktop line-of-business applications in C# and Java over PostgreSQL and MySQL, MVC throughout, sized for 100+ concurrent users.",
      "Closed 100+ projects at 98% client satisfaction and 80% repeat customers, delivering about 20% ahead of the agreed date.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "C++",
      "C#",
      "Java",
      ".NET",
      "SFML",
      "SDL2",
    ],
    lensEmphasis: {
      presales: [3, 0, 2, 1],
    },
  },
  {
    role: "Core Team Member, PR and Marketing",
    organisation: "NaSCon'25, FAST-NUCES",
    location: "Islamabad, Pakistan",
    period: "Feb – May 2025",
    points: [
      "Managed community partners at 15+ universities: inter-university meetings, RSVP tracking, and campaign content across LinkedIn, Instagram, and Facebook.",
      "Ran partner-facing promotion for one of Pakistan's largest student-run technology conferences.",
    ],
  },
  {
    role: "Officer, Communications and Outreach",
    organisation: "NaSCon'25, FAST-NUCES",
    location: "Islamabad, Pakistan",
    period: "Feb – May 2025",
    points: [
      "Handled correspondence between FAST-NUCES Islamabad and partner universities, and confirmed speaker and sponsor invitations.",
    ],
  },
];

/** Coursework as data rather than prose, so it can be set in the mono face. */
export const COURSEWORK: string[] = [
  "High-Performance Computing",
  "Parallel & Distributed Computing",
  "Compiler Construction",
  "Operating Systems",
  "Advanced Programming",
  "Data Structures & Algorithms",
  "Database Systems",
  "Computer Networks",
  "Artificial Intelligence",
  "Machine Learning",
  "Big Data",
  "Generative AI",
  "Deep Learning for Perception",
];

/**
 * profile.ts folds coursework into a prose highlight, and this page lists it as
 * data instead. Dropping that one line here is what keeps it from appearing twice.
 */
export const CV_EDUCATION_HIGHLIGHTS: string[] = EDUCATION.highlights.filter(
  (highlight) => !/^relevant coursework/i.test(highlight),
);

export interface AwardItem {
  year: string;
  title: string;
  detail: string;
}

export const AWARDS: AwardItem[] = [
  {
    year: "2025",
    title: "3rd prize, Huawei ICT Competition national finals",
    detail: "With the UniQ team, for QCanvas.",
  },
  {
    year: "2023",
    title: "Dean's List",
    detail: "Spring 2023, FAST-NUCES.",
  },
  {
    year: "2024",
    title: "Level 2 seller, Fiverr",
    detail: "100+ projects delivered at 98% satisfaction.",
  },
];

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export const LANGUAGES: LanguageItem[] = [
  { language: "Urdu", proficiency: "Native or bilingual" },
  { language: "English", proficiency: "Native or bilingual" },
  { language: "Japanese", proficiency: "Elementary" },
];

/**
 * The eight the CV puts forward: the current pre-sales and digital work first,
 * then the delivered infrastructure and architecture engagements, then the
 * research with measured results behind it. The rest stay on /projects, because
 * a CV that lists every project is a list, not an argument.
 */
export const CV_PROJECT_SLUGS: string[] = [
  "ai-hpc-bids",
  "proposal-engine",
  "maktechnology-website",
  "hpc-cluster-platform",
  "k8s-bare-metal-automation",
  "gpu-cloud-reference-architecture",
  "cirq-rag",
  "qcanvas",
];

/** Resolved against projects.ts, so a renamed slug drops out instead of 404-ing. */
export function getCvProjects(): ProjectItem[] {
  return CV_PROJECT_SLUGS.map(getProjectBySlug).filter(
    (project): project is ProjectItem => project !== undefined,
  );
}

/** How many projects the CV leaves out — stated rather than quietly dropped. */
export function cvProjectOverflow(): number {
  return PROJECTS.length - getCvProjects().length;
}

export interface CvContactItem {
  label: string;
  /** What the reader sees. On paper a URL has to be readable, not clickable. */
  text: string;
  href?: string;
}

/** Splits a tel: URI into country code, operator, and subscriber number. */
function formatPhone(tel: string): string {
  const digits = tel.replace(/^tel:/, "");
  const parts = /^(\+\d{2})(\d{3})(\d{7})$/.exec(digits);
  return parts ? `${parts[1]} ${parts[2]} ${parts[3]}` : digits;
}

const bareUrl = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/+$/, "");

export const CV_CONTACT: CvContactItem[] = [
  { label: "Email", text: SITE_LINKS.email.replace(/^mailto:/, ""), href: SITE_LINKS.email },
  { label: "Phone", text: formatPhone(SITE_LINKS.phone), href: SITE_LINKS.phone },
  { label: "GitHub", text: bareUrl(SITE_LINKS.github), href: SITE_LINKS.github },
  { label: "LinkedIn", text: bareUrl(SITE_LINKS.linkedin), href: SITE_LINKS.linkedin },
];

/**
 * The PDF is printed from this page by scripts/gen-cv-pdf.mjs, so the two can't
 * disagree. BASE_URL keeps the link correct under the /portfolio/ subpath.
 */
export const CV_PDF_PATH = `${import.meta.env.BASE_URL}umer-farooq-cv.pdf`;

// --- schemas ---------------------------------------------------------------
// Kept beside the content, and exercised by src/test/pages.test.tsx, so a bad
// edit fails CI rather than shipping a half-empty CV section.

const nonEmpty = z.string().trim().min(1);

const profileIdSchema = z.enum(PROFILE_IDS as [ProfileId, ...ProfileId[]]);

export const experienceSchema = z
  .object({
    role: nonEmpty,
    organisation: nonEmpty,
    location: nonEmpty,
    period: nonEmpty,
    points: z.array(nonEmpty).min(1),
    technologies: z.array(nonEmpty).min(1).optional(),
    lensEmphasis: z.record(profileIdSchema, z.array(z.number().int().nonnegative())).optional(),
  })
  .superRefine((experience, ctx) => {
    if (!experience.lensEmphasis) return;
    for (const [profileId, indices] of Object.entries(experience.lensEmphasis)) {
      for (const index of indices) {
        if (index >= experience.points.length) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `${experience.role}: lensEmphasis.${profileId} references point index ${index}, out of range (points.length=${experience.points.length})`,
          });
        }
      }
    }
  });

export const awardSchema = z.object({
  year: z.string().regex(/^\d{4}$/, "year must be a 4-digit string"),
  title: nonEmpty,
  detail: nonEmpty,
});

export const languageSchema = z.object({
  language: nonEmpty,
  proficiency: nonEmpty,
});

export const cvContactSchema = z.object({
  label: nonEmpty,
  text: nonEmpty,
  href: nonEmpty.optional(),
});
