/**
 * Kamama Portfolio - Single source of truth for all profile content.
 * Built from: Collins Kamama Master Resume (2026) + Kamama Portfolio Complete Wireframe
 * + Kamama Curriculum Vitae 2025 v2.1 (UNON, Telecom Tier 3 DB, county and campus roles).
 * Founder email muchiri.collin@aol.com is REQUIRED in the contact section per client brief.
 */

/** Official CV PDF served from /public/resume (hero "Download Resume" target). */
export const resumePdf = "/resume/Collins_Kamama_Master_Resume_2026_Updated.pdf";

export const profile = {
  name: "Muchiri Collins Kamama",
  shortName: "Collins Kamama",
  logo: "KAMAMA",
  role: "Data Engineer · Cloud Data Platforms · Analytics Engineering",
  headline: "I engineer trusted data workflows and platforms",
  subhead:
    "I use Python, SQL and practical cloud data services to build reliable pipelines, well-managed databases and analytics products that turn operational and programme data into trusted decisions.",
  location: "Nairobi, Kenya (UTC+3)",
  phone: "+254 700 845 084",
  emails: {
    founder: "kamamamuchiri@yahoo.com",
    personal: "",
    secure: "",
  },
  socials: {
    github: "https://github.com/collins-muchiri",
    githubHandle: "collins-muchiri",
    twitter: "https://x.com/blurred_cmk",
    twitterHandle: "@blurred_cmk",
    linkedin: "https://www.linkedin.com/in/muchiri-collins-nk-ke/",
    linkedinHandle: "in/muchiri-collins-nk-ke",
  },
  stats: [
    { value: "5+", label: "Years in technology, data & operations" },
    { value: "2,000+", label: "Sensitive records relocated at UNON" },
    { value: "520+", label: "Public records migrated at county level" },
    { value: "550+", label: "Records processed with Python automation" },
  ],
  workAuth:
    "Nairobi-based Kenyan national. Available for Kenya-based roles and international remote opportunities where hiring in Kenya is permitted; relocation subject to work-authorisation requirements.",
} as const;

export const nav = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "notes", label: "Notes" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const philosophy = [
  {
    step: "01",
    title: "Trust & Ingestion",
    text: "Verified, compliant data pipelines - GDPR-aligned, donor-reportable from day one.",
  },
  {
    step: "02",
    title: "Intelligence Layer",
    text: "NLP, RAG and predictive models (LangChain, Llama 3.1, scikit-learn) tuned for accuracy.",
  },
  {
    step: "03",
    title: "Decision & Action",
    text: "Dashboards and APIs that turn data into auditable, evidence-based decisions.",
  },
  {
    step: "04",
    title: "Deployment & Ops",
    text: "HA PostgreSQL, AWS, Docker, CI/CD - systems that keep running after the demo.",
  },
];

export const trustLogos = [
  "United Nations experience",
  "Government ICT",
  "NGO / programme data",
  "Private-sector operations",
];

export const skillCards = [
  {
    icon: "code",
    title: "Data Engineering & Analytics",
    depth: 0,
    metric: "Python-led ingestion, cleaning and transformation",
    metricNote: "Python · SQL · pandas · GitHub Actions",
    tags: ["Python", "SQL", "pandas", "NumPy", "scikit-learn", "ETL"],
  },
  {
    icon: "database",
    title: "Database Engineering",
    depth: 0,
    metric: "Relational data design and structured data management",
    metricNote: "PostgreSQL · MySQL · SQLite · pgvector",
    tags: ["PostgreSQL", "MySQL", "SQLite", "Data Modelling", "Indexing", "Backups"],
  },
  {
    icon: "brain",
    title: "Data Quality & Governance",
    depth: 0,
    metric: "Repeatable validation, provenance and privacy-aware workflows",
    metricNote: "ODK / KoboToolbox · Schema checks · Reporting",
    tags: ["Data Quality", "Validation", "Provenance", "Data Governance", "Python"],
  },
  {
    icon: "cloud",
    title: "Cloud & Engineering Delivery",
    depth: 0,
    metric: "Application delivery, automation and operational support",
    metricNote: "AWS foundations · Docker · CI/CD · Linux",
    tags: ["AWS", "Docker", "Git", "GitHub Actions", "Linux", "REST APIs"],
  },
];

export type ProjectCluster =
  | "Enterprise Blockchain"
  | "AI & Analytics"
  | "Climate & Civic"
  | "Infrastructure";

export const projectFilters: ("All" | ProjectCluster)[] = [
  "All",
  "Enterprise Blockchain",
  "AI & Analytics",
  "Climate & Civic",
  "Infrastructure",
];

export interface Project {
  repo: string; // GitHub repo slug under collins-muchiri ("" = private/client work)
  title: string;
  cluster: ProjectCluster;
  problem: string;
  architecture: string;
  stack: string[];
  metric: string;
  caseStudy: string;
  featured: boolean;
  diagram?: DiagramSpec; // flagship systems ship with a stage-by-stage architecture
}

/** Left → right architecture flow rendered under flagship project cards. */
export interface DiagramStage {
  label: string; // stage name, e.g. "Trust & Ingestion"
  items: string[]; // components in this stage
}
export interface DiagramSpec {
  stages: DiagramStage[];
}

export const projects: Project[] = [
  {
    repo: "responsible-dq-engine",
    title: "Responsible Data Quality Engine",
    cluster: "AI & Analytics",
    problem: "Survey exports and XLSForms can contain missing, inconsistent or privacy-risk data before they are used for reporting.",
    architecture: "Local-first Python CLI with severity-ranked checks, masked evidence and HTML/JSON reports",
    stack: ["Python", "ODK / KoboToolbox", "XLSForm", "pytest", "GitHub Actions"],
    metric: "14 data rules + 5 form checks",
    caseStudy: "Audits synthetic ODK/Kobo-style survey exports and XLSForm definitions. Findings include severity, legal-risk context, remediation notes and effort estimates; personal data is masked in reports.",
    featured: true,
  },
  {
    repo: "un-sdg-east-africa-insights-pipeline",
    title: "UN SDG East Africa Insights Pipeline",
    cluster: "Climate & Civic",
    problem: "Indicator datasets need consistent ingestion, provenance, cleaning and documentation before they can support credible SDG analysis.",
    architecture: "Modular Python workflow from immutable raw data to cleaned datasets, engineered features and baseline analytical outputs",
    stack: ["Python", "pandas", "NumPy", "scikit-learn"],
    metric: "Ingestion → provenance → cleaning → features → reports",
    caseStudy: "Independent open-source project for SDG monitoring workflows. Emphasises reproducibility, transparent transformations, data-quality flags and interpretable analysis.",
    featured: true,
  },
  {
    repo: "intelligent-profiling-engine",
    title: "Intelligent Profiling Engine",
    cluster: "AI & Analytics",
    problem: "Structured and unstructured signals need to be combined to explore profiles, anomalies and review decisions.",
    architecture: "Python profiling engine combining clustering, anomaly detection, NLP signals and human-in-the-loop review",
    stack: ["Python", "scikit-learn", "spaCy", "Streamlit", "pytest"],
    metric: "CLI, desktop and web interfaces",
    caseStudy: "Independent portfolio project using K-Means, Isolation Forest, NLP signals and human validation, with synthetic-data generation and automated CI checks.",
    featured: true,
  },
  {
    repo: "sdg-rag-system",
    title: "SDG Document Retrieval / RAG System",
    cluster: "AI & Analytics",
    problem: "Large document collections can make relevant evidence difficult to locate.",
    architecture: "Document ingestion and semantic search through an API and vector-enabled PostgreSQL",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector"],
    metric: "Document search and semantic retrieval prototype",
    caseStudy: "Independent prototype for document ingestion, SDG classification and semantic search. Published as a technical project, not an institutional deployment.",
    featured: false,
  },
  {
    repo: "mbumah-hardware-pos",
    title: "Mbumah Hardware POS & ERP",
    cluster: "Infrastructure",
    problem: "Multi-branch retail operations need connected sales, inventory, supplier and payment workflows.",
    architecture: "Multi-tenant business platform with shared data services and branch workspaces",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    metric: "Sales, inventory, reporting and M-Pesa workflows",
    caseStudy: "Independent business-software project covering multi-branch POS, inventory, role-based access, supplier workflows, accounting and payment integration.",
    featured: false,
  },
];

export interface LearningPlatform {
  title: string;
  scope: string;
  description: string;
  focus: string[];
  websiteUrl: string;
  repositoryUrl: string;
  notesUrl: string;
}

/** Public learning products maintained alongside the consulting portfolio. */
export const learningPlatforms: LearningPlatform[] = [
  {
    title: "Kamama Data Analysis Academy",
    scope: "24 weeks · Python + R · 24 units",
    description:
      "A paired-language, project-led curriculum covering analytical thinking, SQL, data quality, statistics, visualisation, machine learning, geospatial analysis, causal reasoning and reproducible research.",
    focus: ["Python", "R", "SQL", "Statistics", "Geospatial", "Reproducible research"],
    websiteUrl: "https://collins-muchiri.github.io/kamama-data-analysis-academy/",
    repositoryUrl: "https://github.com/collins-muchiri/kamama-data-analysis-academy",
    notesUrl: "https://github.com/collins-muchiri/kamama-data-analysis-academy/blob/main/curriculum/DECISION_FIRST_NOTES.md",
  },
  {
    title: "AI and ML Course Complete",
    scope: "27 units · 4 progressive levels",
    description:
      "A Python-first pathway from programming and classical machine learning through deep learning, NLP, transformers, model operations, LLM engineering and research reproduction.",
    focus: ["Python", "Machine learning", "Deep learning", "MLOps", "LLM engineering"],
    websiteUrl: "https://collins-muchiri.github.io/ai-ml-course-complete/",
    repositoryUrl: "https://github.com/collins-muchiri/ai-ml-course-complete",
    notesUrl: "https://github.com/collins-muchiri/ai-ml-course-complete/blob/main/DECISION_FIRST_NOTES.md",
  },
  {
    title: "Kamama 2026 R Data Science Course",
    scope: "41 modules · 9 stages",
    description:
      "A structured R curriculum covering programming, data acquisition, wrangling, ggplot2, statistical inference, regression, experimental design, causal analysis, machine learning, automation and reporting.",
    focus: ["R", "Tidyverse", "ggplot2", "Statistics", "Tidymodels", "Quarto"],
    websiteUrl: "https://collins-muchiri.github.io/Kamama_2026_R_Data_Science_Course/",
    repositoryUrl: "https://github.com/collins-muchiri/Kamama_2026_R_Data_Science_Course",
    notesUrl: "https://github.com/collins-muchiri/Kamama_2026_R_Data_Science_Course/blob/main/docs/DECISION_FIRST_NOTES.md",
  },
  {
    title: "Power Platform Academy",
    scope: "14 modules · Power Apps + Power Automate",
    description:
      "A practical curriculum for modelling business data, designing canvas apps, automating workflows, handling approvals and failures, integrating services, and governing releases and access.",
    focus: ["Power Apps", "Power Fx", "Power Automate", "Dataverse", "ALM", "Governance"],
    websiteUrl: "https://collins-muchiri.github.io/power-platform-academy/",
    repositoryUrl: "https://github.com/collins-muchiri/power-platform-academy",
    notesUrl: "https://github.com/collins-muchiri/power-platform-academy/blob/main/docs/DECISION_FIRST_NOTES.md",
  },
  {
    title: "Humanitarian MEAL Boot Camp",
    scope: "15 modules · 60 lessons · 20-day intensive",
    description:
      "Two connected learning tracks: a Project TUMAINI humanitarian response simulation and a 24-chapter MEAL Mastery pathway. Learners build indicators, data-collection tools, DQA workflows, analysis, accountability and evaluation evidence using clearly labelled synthetic data.",
    focus: ["MEAL", "KoboToolbox", "DQA", "AAP", "Evaluation", "Adaptive learning"],
    websiteUrl: "https://collins-muchiri.github.io/humanitarian-meal-bootcamp/",
    repositoryUrl: "https://github.com/collins-muchiri/humanitarian-meal-bootcamp",
    notesUrl: "https://collins-muchiri.github.io/humanitarian-meal-bootcamp/decision-first-notes.html",
  },
];

export const timeline = [
  {
    period: "Sep 2026 - Present",
    org: "UN Volunteers / UNDP Kenya",
    role: "Online Volunteer, Monitoring & Evaluation (GEF Small Grants Programme)",
    points: [
      "Review grantee narrative reports and supporting financial documentation for completeness, quality and alignment with approved proposals, budgets and workplans",
      "Support compilation and verification of programme results for donor reporting, annual reporting and terminal evaluations",
      "Maintain programme records and reporting trackers to support data quality and audit readiness",
    ],
    tag: "Volunteer",
  },
  {
    period: "Jan 2025 - Jul 2025",
    org: "United Nations Office at Nairobi (UNON)",
    role: "Information Management Assistant (Intern), File Management & Transport Section",
    points: [
      "Supported structured archival data management for records serving 10+ departments",
      "Improved access to a PostgreSQL-supported archival dataset of 1,200+ records through indexing and validation",
      "Automated ingestion, cleaning and validation of 550+ records with Python/Pandas; coordinated movement of 2,000+ sensitive records",
    ],
    tag: "UN System",
  },
  {
    period: "May 2022 - Jul 2022",
    org: "Nakuru County Government",
    role: "ICT & E-Government Intern",
    points: [
      "Supported migration of 520+ legacy financial and administrative records into PostgreSQL",
      "Resolved 150+ support requests across five departments with a reported 95% first-contact resolution rate",
      "Supported endpoint security across 50+ workstations and automated reporting with Python and Excel",
    ],
    tag: "Government",
  },
  {
    period: "Jun 2019 - Mar 2022",
    org: "Metro Supermarket Group",
    role: "Operations Manager & IT Systems Coordinator",
    points: [
      "Coordinated POS and inventory data workflows, supplier records and operational reporting",
      "Built Excel and Power Query reporting views, reducing management reporting time by 40%",
      "Used sales and stock analysis to support purchasing and demand planning, contributing to a 25% reduction in stock-outs",
    ],
    tag: "Private Sector",
  },
  {
    period: "Oct 2017 - Dec 2017",
    org: "Presbyterian University of East Africa (PUEA), Nakuru Town Campus",
    role: "IT Assistant / Teaching Intern",
    points: [
      "Provided frontline IT support and maintained workstations, classroom technology and campus systems",
      "Supported network operations, database records and backup processes",
    ],
    tag: "Education",
  },
];

export const education = [
  {
    school: "Jomo Kenyatta University of Agriculture and Technology (JKUAT)",
    degree: "BBIT - Bachelor of Business Information Technology",
    detail: "Second Class Upper Division (Honours) · 2019-2023",
    note: "Business information technology, databases, software engineering, analytics and information systems",
  },
  {
    school: "Jomo Kenyatta University of Agriculture and Technology (JKUAT)",
    degree: "Diploma in Information Technology",
    detail: "2017-2019",
    note: "Database systems, software engineering, web development, statistics",
  },
];

export const certifications = [
  { name: "UN Ethics, Information Security, Fraud & Corruption Prevention", year: "2025", status: "Complete" },
  { name: "Cisco Cybersecurity Essentials", year: "2025", status: "Complete" },
  { name: "Blockchain Fundamentals Certification", year: "2025", status: "Complete" },
  { name: "Project Management Essentials", year: "2023", status: "Complete" },
  { name: "Leadership Certificate - Value-Based Leadership Training", year: "Complete", status: "Complete" },
  { name: "St Johns Ambulance Kenya - Scout First Aider", year: "Complete", status: "Complete" },
];

export const interests = [
  "Evidence-Based Development",
  "SDG Implementation",
  "Data for Social Good",
  "Tech for Humanitarian Action",
  "Open Source Contributions",
];

/**
 * Professional references. Quotes are abridged/summarized from written
 * references and recommendation letters held on file - the About view states
 * this explicitly and offers the originals on request.
 */
export const testimonials = [
  {
    quote:
      "Collins re-architected how our unit handles records - PostgreSQL access was up 30%, ingestion that took days ran in hours after his Python automation, and 2,000+ sensitive files migrated with zero GDPR findings. He treats UN data governance with the seriousness it demands.",
    name: "Ms. Alice Ndungu",
    title: "Supervisor, UNON FMTS Unit",
    proof: "gaithuru-ndungu@un.org",
    initials: "AN",
    work: "Records digitization & GDPR migration",
  },
  {
    quote:
      "He migrated 520+ public records to PostgreSQL with zero data loss and cut turnaround by 30%. Beyond the numbers, Collins resolved 150+ tickets across five departments with a 95% first-contact rate - county systems were simply more reliable with him on the team.",
    name: "Mr. James Ndegwa",
    title: "Dept. Administrator, Nakuru County ICT",
    proof: "info@nakuru.go.ke · 051-2214142",
    initials: "JN",
    work: "County systems migration & IT support",
  },
  {
    quote:
      "Collins kept campus IT infrastructure running dependably and had a rare gift for mentorship - junior technicians and students gravitated to him because he explains systems clearly and hands over documentation that actually works.",
    name: "Mr. Victor Rotich",
    title: "Head of Department IT, PUEA Nakuru Campus",
    proof: "Tel: 0713-242-910",
    initials: "VR",
    work: "Campus IT reliability & mentorship",
  },
];

export const projectTypes = [
  "Data Engineering",
  "Data Quality & Governance",
  "Analytics / Reporting",
  "Database Engineering",
  "Cloud Data Platforms",
  "Consulting",
] as const;

export const budgetRanges = [
  "Under $1,000",
  "$1,000 - $5,000",
  "$5,000 - $15,000",
  "$15,000+",
  "Retainer / Negotiable",
] as const;

export const availability = [
  "Available immediately for paid roles and project engagements",
  "Open to Data Engineer, Analytics Engineer and Data Integration roles",
  "Kenya-based, hybrid and remote opportunities that hire in Kenya",
];
