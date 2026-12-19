// Profile data derived from master_detailed_cv.tex and Career Inventory/CAREER-FACTS.md

import type { DomainAccent } from "./taxonomy";

export const PROFESSIONAL_SUMMARY =
  "I lead solutions, partner and digital work at MAK Technology, an AI and HPC infrastructure integrator headquartered in Dubai. The core of the job is turning a customer's requirement into a design and a proposal they can buy against: GPU clusters, GPU-as-a-Service platforms, HPC and storage. Before this role I built those platforms at MAK, from bare-metal Kubernetes to the control plane over a Slurm cluster, and before that GPU-accelerated quantum simulation software at FAST-NUCES. I also rebuilt the company's website and its leads API.";

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  highlights: string[];
}

export const EDUCATION: EducationItem = {
  degree: "Bachelor of Computer Science",
  institution: "National University of Computer and Emerging Sciences (FAST-NUCES)",
  period: "Aug 2022 – Jun 2026",
  highlights: [
    "Dean's List Award – Spring 2023",
    "Relevant coursework: High-Performance Computing, Parallel & Distributed Computing, Compiler Construction, Operating Systems, Database Systems, Computer Networks, AI & Machine Learning",
  ],
};

export interface CertificationItem {
  year: string;
  title: string;
  issuer: string;
  credentialUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    year: "2025",
    title: "Oracle Cloud Infrastructure Certified Generative AI Professional",
    issuer: "Oracle",
    credentialUrl:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=BBA28841241A387615C60D761D610210FCC9BC8028300E10D96E95890EEB68B7",
  },
  {
    year: "2025",
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle",
  },
];

export interface SkillGroup {
  title: string;
  items: string[];
  accent: DomainAccent;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "High-Performance Computing & Parallelism",
    accent: "thermal",
    items: [
      "GPU computing with CUDA, Tensor Cores, mixed-precision training",
      "OpenMP, MPI, and hybrid MPI+OpenMP parallel programming",
      "Performance profiling and optimization with NVIDIA Nsight, perf, and Valgrind",
    ],
  },
  {
    title: "Machine Learning, Deep Learning & LLM Systems",
    accent: "neural",
    items: [
      "PyTorch, TensorFlow/Keras for CNNs, RNNs/LSTMs, diffusion and GAN models",
      "Retrieval-Augmented Generation (RAG), semantic search, FAISS, evaluation with NDCG/MAP",
      "Multi-agent AI workflows, prompt engineering, and tool-augmented pipelines",
      "Agent workflows with skills, hooks and CI checks for generating and checking documents",
    ],
  },
  {
    title: "Quantum Computing & Simulation",
    accent: "cryo",
    items: [
      "Qiskit, Cirq, PennyLane, and OpenQASM 3.0",
      "Quantum circuit simulation, tensor networks, and hybrid classical–quantum workflows",
    ],
  },
  {
    title: "Systems, Distributed & Networking",
    accent: "systems",
    items: [
      "Modern C/C++ for systems programming and algorithmic optimization",
      "Distributed hash tables, IPFS-style storage, P2P and client–server architectures",
      "Socket programming (TCP/UDP), multithreading with pthreads, concurrency control",
    ],
  },
  {
    title: "Full-Stack Development & Platforms",
    accent: "interface",
    items: [
      "Astro, React, Next.js and TypeScript; Node.js, Hono and FastAPI for APIs",
      "Cloudflare Workers and D1, Docker and nginx; GitLab CI and GitHub Actions pipelines that deploy only tested builds",
      "Accessibility (WCAG 2.2 AA), web performance budgets, technical SEO, and Content Security Policy",
      ".NET, JavaFX, desktop applications with PostgreSQL/MySQL backends",
    ],
  },
  {
    title: "Infrastructure, Orchestration & Automation",
    accent: "systems",
    items: [
      "Bare-metal provisioning with MAAS, Warewulf diskless imaging, and IPMI/Redfish out-of-band control",
      "Hardened Kubernetes bootstrap with Kubespray and Ansible: encrypted CNI, Pod Security Standards, least-privilege RBAC, CIS-aligned kubelet",
      "GitOps delivery with ArgoCD, Helm and Kustomize; Terraform and inventory-as-code",
      "Slurm scheduling and GPFS parallel storage; Spack and Lmod environment stacks",
      "Prometheus, Grafana and Loki observability; Keycloak OIDC single sign-on and role-based access",
      "GPU platform software (NVIDIA drivers, GPU Operator, DCGM, MIG) and GPU cloud platforms including Rafay, Red Hat OpenShift AI and SUSE Rancher",
      "Storage and fabrics: WEKA, Ceph and IBM Storage Scale; InfiniBand, Spectrum-X Ethernet and RoCEv2, including optics and cabling checks",
    ],
  },
  {
    title: "Solution Architecture & Technical Pre-Sales",
    accent: "neural",
    items: [
      "RFP and RFQ responses for AI and HPC infrastructure: technical proposals, statements of work, and go/no-go recommendations",
      "Clause-by-clause compliance matrices, RACI and WBS, and technical review of vendor quotations before they reach the customer",
      "Enterprise reference architectures, including multi-tenant isolation across identity, quota, network, GPU/MIG partitioning and data",
      "SLA and incident-response frameworks: severity tiers, response and restore commitments, escalation ladders, and the RCA loop back into runbooks",
      "Vendor evaluations, and coordination with OEMs, distributors and software vendors on bids",
      "Document automation with python-docx, openpyxl, python-pptx and draw.io, checked in CI",
    ],
  },
];

