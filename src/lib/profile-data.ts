/**
 * Kamama Portfolio - Single source of truth for all profile content.
 * Built from: Collins Kamama Master Resume (2026) + Kamama Portfolio Complete Wireframe
 * + Kamama Curriculum Vitae 2025 v2.1 (UNON, Telecom Tier 3 DB, county and campus roles).
 * Public contact email is kamamamuchiri@yahoo.com.
 */

/** Official CV PDF served from /public/resume (hero "Download Resume" target). */
export const resumePdf = "/resume/Collins_Kamama_Public_Resume_2027.pdf";

export const profile = {
  name: "Muchiri Collins Kamama",
  shortName: "Collins Kamama",
  logo: "KAMAMA",
  role: "Data Systems & Business Automation Engineer",
  headline: "I build trusted data systems and automate business operations",
  subhead:
    "I build Python and SQL data workflows, database-backed applications, programme reporting tools and reusable business automation to improve information quality and everyday operations.",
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
    { value: "14", label: "Survey data-quality rules" },
    { value: "5", label: "XLSForm checks" },
    { value: "2,000+", label: "Records coordinated at UNON" },
    { value: "10+", label: "Departments supported" },
  ],
  workAuth:
    "Nairobi-based Kenyan national. Available for full-time and part-time Kenya-based, hybrid and international remote opportunities where hiring in Kenya is permitted; relocation subject to work-authorisation requirements.",
} as const;

export const nav = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "notes", label: "Notes" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
  { id: "services", label: "Services" },
] as const;

export const philosophy = [
  {
    step: "01",
    title: "Data Ingestion",
    text: "Structured ingestion, source tracking and repeatable preparation for analysis.",
  },
  {
    step: "02",
    title: "Quality & Modelling",
    text: "Validation, provenance, analytical features and explainable modelling with documented limitations.",
  },
  {
    step: "03",
    title: "Analytics & Reporting",
    text: "Datasets and reporting views that help teams interpret operational and programme information.",
  },
  {
    step: "04",
    title: "Delivery & Operations",
    text: "Version control, automated checks, documentation and practical cloud foundations.",
  },
];

export const trustLogos = [
  "UN programme operations",
  "Government ICT",
  "M&E / MEAL data",
  "Business systems",
];

export const skillCards = [
  {
    icon: "code",
    title: "Data Engineering & Analytics",
    depth: 0,
    metric: "Python-led ingestion, cleaning and reporting workflows",
    metricNote: "Python · SQL · pandas · NumPy · REST APIs",
    tags: ["Python", "SQL", "pandas", "NumPy", "ETL", "API Ingestion"],
  },
  {
    icon: "database",
    title: "Database & Information Systems",
    depth: 0,
    metric: "Relational data design and structured information management",
    metricNote: "PostgreSQL · MySQL · SQLite · Data Modelling",
    tags: ["PostgreSQL", "MySQL", "SQLite", "Data Modelling", "Indexing", "Backups"],
  },
  {
    icon: "brain",
    title: "M&E / MEAL Data Quality & Governance",
    depth: 0,
    metric: "Validation, provenance and privacy-aware programme data",
    metricNote: "ODK / KoboToolbox · XLSForm · DQA · Reporting",
    tags: ["M&E / MEAL", "Data Quality", "ODK", "KoboToolbox", "XLSForm", "Provenance"],
  },
  {
    icon: "cloud",
    title: "Applied AI & Engineering Delivery",
    depth: 0,
    metric: "Applied analytics prototypes with tested delivery workflows",
    metricNote: "scikit-learn · NLP · FastAPI · Docker · GitHub Actions",
    tags: ["scikit-learn", "NLP", "RAG Prototypes", "FastAPI", "Docker", "GitHub Actions"],
  },
];

export type ProjectCluster =
  | "AI & Analytics"
  | "Climate & Civic"
  | "Infrastructure";

export const projectFilters: ("All" | ProjectCluster)[] = [
  "All",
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
  demoUrl?: string;
  evidenceUrl?: string;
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
    repo: "kamama-sme-business-automation-toolkit",
    title: "Kamama SME Business Automation Toolkit",
    cluster: "Infrastructure",
    problem: "SMEs need to follow enquiries, quotations, customer payments and stock without duplicating work in disconnected spreadsheets.",
    architecture: "Next.js, Prisma, SQLite or PostgreSQL; role-scoped workflows, audit trail and encrypted SQLite backups",
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "PostgreSQL", "GitHub Actions"],
    metric: "Synthetic test: KES 13,200 invoice reconciles to zero outstanding; six presets. Client impact not measured.",
    caseStudy: "I mapped enquiry, quote approval, invoice, recorded payment and stock movements into a single guarded workflow. Using fictional data in the hardware scenario, KES 6,600 cash plus KES 6,600 outstanding reconciles to a KES 13,200 invoice; a second sample payment clears the balance. Replenishment changes stock from 3 to 13 and clears the stock warning. The test records these transitions, activity and CSV output. A client pilot must compare median quote turnaround, follow-up coverage and stock discrepancies against documented baseline data. Client impact is not measured. No fiscal certification or live payment is claimed.",
    evidenceUrl: "https://github.com/collins-muchiri/kamama-sme-business-automation-toolkit/blob/main/docs/CASE_STUDY.md",
    featured: true,
    demoUrl: "https://collins-muchiri.github.io/kamama-sme-business-automation-toolkit/",
    diagram: { stages: [
      { label: "Intake", items: ["Enquiry", "Industry configuration"] },
      { label: "Operations", items: ["Quote", "Invoice", "Payment record"] },
      { label: "Controls", items: ["Roles", "Stock ledger", "Audit"] },
      { label: "Reporting", items: ["Dashboard", "CSV", "Backup"] },
    ] },
  },
  {
    repo: "responsible-dq-engine",
    title: "Responsible Data Quality Engine",
    cluster: "AI & Analytics",
    problem: "Survey exports and XLSForms can contain missing, inconsistent or privacy-risk data before they are used for reporting.",
    architecture: "Local-first Python CLI with severity-ranked checks, masked evidence and HTML/JSON reports",
    stack: ["Python", "ODK / KoboToolbox", "XLSForm", "pytest", "GitHub Actions"],
    metric: "34 synthetic findings; high gate exit 1",
    caseStudy: "Executed the actual CLI on synthetic survey and form fixtures. It detected 34 findings and blocked the high-risk release gate; estimated remediation is not measured cost savings. Next: independent rule-level precision and recall.",
    evidenceUrl: "https://github.com/collins-muchiri/responsible-dq-engine/blob/main/docs/EVIDENCE_CASE_STUDY.md",
    featured: true,
  },
  {
    repo: "un-sdg-east-africa-insights-pipeline",
    title: "UN SDG East Africa Insights Pipeline",
    cluster: "Climate & Civic",
    problem: "Indicator datasets need consistent ingestion, provenance, cleaning and documentation before they can support credible SDG analysis.",
    architecture: "Modular Python workflow from immutable raw data to cleaned datasets, engineered features and baseline analytical outputs",
    stack: ["Python", "pandas", "NumPy", "scikit-learn"],
    metric: "5-row code experiment exposed gap and zero-denominator defects",
    caseStudy: "Ran actual feature engineering on five fictional observations. Correct 10% contiguous change, but a two-year gap was also labelled YoY and zero baseline was non-finite. Published a regression and remediation plan; no official indicator or forecasting claim.",
    evidenceUrl: "https://github.com/collins-muchiri/un-sdg-east-africa-insights-pipeline/blob/main/docs/EVIDENCE_CASE_STUDY.md",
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
    architecture: "FastAPI document search with Chroma vector storage; PostgreSQL is documented for persistence",
    stack: ["Python", "FastAPI", "Chroma", "PostgreSQL"],
    metric: "4/4 lexical hits; 1 unsupported query abstained (reference)",
    caseStudy: "Established an offline lexical baseline against labelled fictional questions. Four relevant sources found and one unsupported query returned no result. Found backend/filter validation needs; live semantic ranking and answer grounding are unmeasured.",
    evidenceUrl: "https://github.com/collins-muchiri/sdg-rag-system/blob/main/docs/EVIDENCE_CASE_STUDY.md",
    featured: false,
  },
  {
    repo: "mbumah-hardware-pos",
    title: "Mbumah Hardware POS & ERP",
    cluster: "Infrastructure",
    problem: "Multi-branch retail operations need connected sales, inventory, supplier and payment workflows.",
    architecture: "Multi-tenant business platform with shared data services and branch workspaces",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    metric: "1 sale, 2 rejected invalid operations in reference model",
    caseStudy: "Designed and executed a local transaction reference model: one KES 4,000 sale, duplicate and oversell rejected, correct branch balances. Actual POS concurrency, payments, security and financial reconciliation require integration evidence.",
    evidenceUrl: "https://github.com/collins-muchiri/mbumah-hardware-pos/blob/main/docs/EVIDENCE_CASE_STUDY.md",
    featured: true,
  },
  {
    repo: "cloud-data-platform",
    title: "Cloud Data Engineering Platform",
    cluster: "Infrastructure",
    problem: "Programme reporting needs reliable data rather than disconnected spreadsheets.",
    architecture: "Planned Python ingestion, S3 zones, Glue/Athena, dbt and Power BI architecture",
    stack: ["Python", "AWS S3", "Athena", "dbt", "Power BI"],
    metric: "4 rows reconciled; duplicate batch skipped in local reference",
    caseStudy: "The platform is a design scaffold. A local ingestion contract accepted two rows, quarantined two, reconciled 20 services and skipped repeated bytes. Cloud deployment, durability, costs and performance are not yet verified.",
    evidenceUrl: "https://github.com/collins-muchiri/cloud-data-platform/blob/main/docs/EVIDENCE_CASE_STUDY.md",
    featured: false,
  },
  {
    repo: "humanitarian-meal-bootcamp",
    title: "Humanitarian MEAL Information Systems",
    cluster: "AI & Analytics",
    problem: "Monitoring teams need practical workflows for indicators, digital collection, quality checks and reporting.",
    architecture: "Scenario-led training simulation with collection tools, reporting and evaluation evidence",
    stack: ["MEAL", "KoboToolbox", "XLSForm", "Data Quality"],
    metric: "123 → 120 submissions; 43/81 assisted households displaced (synthetic)",
    caseStudy: "Recomputed the committed fictional PDM data: three exact duplicates, 120 unique submissions and 43 of 81 matched assisted households recorded displaced. Traceable denominator and limitations prevent confusing submissions with reach.",
    evidenceUrl: "https://github.com/collins-muchiri/humanitarian-meal-bootcamp/blob/main/docs/EVIDENCE_CASE_STUDY.md",
    featured: true,
    demoUrl: "https://collins-muchiri.github.io/humanitarian-meal-bootcamp/",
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
    period: "2026 - Present",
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
    period: "Jan 2026 - Present",
    org: "Binti Rising Initiative CBO",
    role: "Monitoring & Evaluation Officer",
    points: ["Manage digital collection, data-quality checks and field ICT support", "Develop Power BI dashboards and support donor reporting and programme documentation"],
    tag: "NGO",
  },
  {
    period: "Jan 2020 - Present",
    org: "Kamama Consulting Solutions",
    role: "Principal Technology Consultant & Founder",
    points: ["Develop database-backed applications, reporting dashboards and workflow automation", "Support backup, access controls, integrations and technical documentation"],
    tag: "Consulting",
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
export const testimonials: { quote: string; name: string; title: string; proof: string; initials: string; work: string }[] = [];

export const projectTypes = [
  "Data Engineering",
  "Data Quality & Governance",
  "Analytics / Reporting",
  "Database Engineering",
  "Cloud Data Platforms",
  "Consulting",
  "Employment opportunity",
  "Business Automation",
  "Sales & Inventory",
  "Google Workspace Automation",
  "MEAL Information Systems",
] as const;

export const budgetRanges = [
  "Under KES 10,000",
  "KES 10,000 - 25,000",
  "KES 25,000 - 50,000",
  "KES 50,000+",
  "Under $1,000",
  "$1,000 - $5,000",
  "$5,000 - $15,000",
  "$15,000+",
  "Retainer / Negotiable",
] as const;

export const availability = [
  "Available immediately for full-time, part-time and project engagements",
  "Open to information management, analytics, ICT, business systems and software roles",
  "Kenya-based, hybrid and remote opportunities that hire in Kenya",
];

export const commercialServices = [
  { title: "Quotation and customer tracking", type: "Business Automation", setup: 10000, support: 2500, summary: "Enquiry register, quotation tracker and follow-up reminders for one workflow." },
  { title: "Sales and inventory automation", type: "Sales & Inventory", setup: 25000, support: 5000, summary: "Single-site product catalogue, stock movements, payment records and low-stock alerts." },
  { title: "Management reporting dashboard", type: "Analytics / Reporting", setup: 15000, support: 3000, summary: "One agreed data source, reconciled measures and a management reporting view." },
  { title: "Google Workspace workflow automation", type: "Google Workspace Automation", setup: 10000, support: 2500, summary: "One form-to-sheet or approval workflow, with setup and handover instructions." },
  { title: "NGO data quality and reporting systems", type: "MEAL Information Systems", setup: 30000, support: 5000, summary: "Scoped survey quality checks, reporting workflow and documented remediation." },
] as const;
export const toolkitDemo = "https://collins-muchiri.github.io/kamama-sme-business-automation-toolkit/";
export function topicContactUrl(topic: string) {
  return "/?tab=contact&topic=" + encodeURIComponent(topic);
}
