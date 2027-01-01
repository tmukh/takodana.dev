// What the site says about me and the projects, in one place.

export const contact = {
  github: "https://github.com/tmukh",
  linkedin: "https://www.linkedin.com/in/abumukht/",
  email: "abumukht@protonmail.com",
};

export type Project = {
  title: string;
  area: "security" | "engineering" | "earlier";
  featured?: boolean; // also on the home page
  text: string;
  tech: string;
  page?: string; // a page of its own on this site
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Practice case: business email compromise",
    area: "security",
    text: "I worked through a Microsoft 365 account takeover from the raw audit logs: a fake app that users approved, inbox rules that hid the attacker's mail, and a new admin account. The data is a public set, so no real client is involved. The write-up will go on the blog.",
    tech: "Microsoft 365 audit logs, Timeline Explorer",
    links: [{ label: "Dataset by Invictus IR (CC BY 4.0)", href: "https://github.com/invictus-ir/o365_dataset" }],
  },
  {
    title: "Detection lab",
    area: "security",
    text: "A small Elastic and Kibana setup on my own PC, for searching the logs of practice cases like the one above.",
    tech: "Elasticsearch, Kibana, Docker",
    links: [],
  },
  {
    title: "glasswing",
    area: "engineering",
    featured: true,
    text: "A small language model you can watch think. I trained it on children's stories and wrote the engine that runs it from scratch in Rust. It runs in your browser, and you can switch parts of it off to see what changes.",
    tech: "Rust, WebAssembly, PyTorch",
    page: "/projects/glasswing/",
    links: [{ label: "Code", href: "https://github.com/tmukh/glasswing" }],
  },
  {
    title: "Night Sky Digest",
    area: "engineering",
    featured: true,
    text: "New astrophysics papers every morning, summarised with citations that are checked. Search over 51,282 abstracts, evaluated on 80 queries before I trusted it.",
    tech: "Python, Postgres, pgvector, Ollama",
    page: "/projects/night-sky-digest/",
    links: [
      { label: "Code", href: "https://github.com/tmukh/night-sky-digest" },
      { label: "Demo", href: "https://digest.takodana.dev" },
    ],
  },
  {
    title: "homelab-dev",
    area: "engineering",
    featured: true,
    text: "The single-node cluster my projects run on, changed only through Git, with tested backups, monitoring, and alerts to my phone.",
    tech: "Kubernetes (k3s), Argo CD, Prometheus, Terraform",
    links: [{ label: "Code", href: "https://github.com/tmukh/homelab-dev" }],
  },
  {
    title: "Fainder-Redone",
    area: "earlier",
    text: "My master's thesis at TU Berlin, graded 1.7: the query phase of a dataset search engine, rebuilt in Rust, with every optimisation measured on its own using hardware performance counters.",
    tech: "Rust, PyO3, Rayon",
    links: [{ label: "Code", href: "https://github.com/tmukh/Fainder-Redone" }],
  },
  {
    title: "ARCXplore",
    area: "earlier",
    text: "Turns ARC research file systems into portable Docker containers: it reads the directory structure, resolves dependencies and writes the Dockerfile. Used by more than 20 researchers.",
    tech: "Python, Docker",
    links: [{ label: "Code", href: "https://github.com/tmukh/ds2dc" }],
  },
  {
    title: "IDEasy contributions",
    area: "earlier",
    text: "Features and toolchain integrations for a Java command-line tool that sets up reproducible developer environments, through public pull requests and maintainer review.",
    tech: "Java, open source",
    links: [{ label: "Project", href: "https://github.com/devonfw/IDEasy" }],
  },
];

// The circuit the M6 analysis found (glasswing/docs/interp/results.json), 0-based [layer, head]:
// previous-token heads plus the induction head they feed. The lab's "switch off" preset uses it.
export const glasswingCircuit = {
  heads: [[2, 2], [2, 0], [3, 3]] as [number, number][],
  label: "the induction circuit (L3H3, L3H1, L4H4)",
};

// Measured numbers shown on the glasswing page (glasswing/docs/log.md has the sources).
export const glasswingStats = {
  params: "15.7M",
  valLoss: "1.18",
  trainTokens: "1.3B",
  trainHours: "3.6",
  download: "31.5 MB",
  nativeTps: "~300",
};

export type Role = { when: string; title: string; text: string };

export const experience: Role[] = [
  {
    when: "03/2026 – 09/2026",
    title: "Software Engineer (full-time) · Capgemini",
    text: "Java and Spring Boot microservices on Oracle with an Angular frontend for the Bundesverwaltungsamt, a federal agency, in an agile team. On a defence-sector project: TypeScript and React frontend components, Python tooling, and contributions to Terraform on STACKIT and the team's GitHub Actions pipelines. Open-source contributions to IDEasy, a Java CLI for reproducible developer environments.",
  },
  {
    when: "03/2025 – 02/2026",
    title: "IT Systems Engineer (full-time) · Bundespolizeipräsidium, Berlin",
    text: "Planned and carried out the migration of federal police systems into a new data centre, Linux and Windows servers included. 99.9% availability across the systems I administered, with Ansible and automated health checks in Python and Bash that cut manual effort by 40%. Stood up Checkmk monitoring, upgraded GitLab, Nextcloud and a wiki, and supported Oracle operations including backup and recovery.",
  },
  {
    when: "11/2024 – 02/2025",
    title: "Working Student, Software Development · BIFOLD, TU Berlin",
    text: "C++ aggregation and filtering operators for NebulaStream, a distributed stream processing platform: 45% more throughput than the previous implementation at under 100 ms end-to-end latency, with thermal sensor data at 30 FPS across nodes. Named in the acknowledgements of the SIGMOD Companion 2025 demo paper.",
  },
  {
    when: "04/2024 – 11/2025",
    title: "Facility Assistant, IoT and Server Infrastructure (part-time) · Innowadi",
    text: "Built and ran the IoT and server infrastructure for research greenhouses: Linux servers and monitoring machines, sensors and motor controls. Diagnosed and fixed faults during live operation.",
  },
  {
    when: "06/2023 – 10/2024",
    title: "Working Student, Software Development · Deli Bringy (via Feindt Vermögen & Consult)",
    text: "A TypeScript (Node.js) backend on Google Cloud (Firebase, serverless): Cloud Functions, Firestore security rules, the data model and external integrations, for a quick-commerce app with up to 10,000 users. Query optimisation made the app 35% faster. Also the Flutter app and internal web tools.",
  },
  {
    when: "03/2022 – 09/2022",
    title: "Student Research Assistant · Universität Hamburg, AKKORD",
    text: "Wrote digital training material on data science, focused on SQL, for the Faculty of Education.",
  },
];
