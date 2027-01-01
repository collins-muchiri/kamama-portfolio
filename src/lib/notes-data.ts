/**
 * Kamama Portfolio - Notes (engineering blog).
 * Short first-person write-ups grounded in Collins Kamama's real project work
 * (resume 2026). Content is hand-authored here so it stays editable in one place.
 */

export interface NoteCode {
  /** Short language label shown in the block gutter, e.g. "sql", "python". */
  language: string;
  /** One-line caption explaining what the snippet demonstrates. */
  caption?: string;
  /** The code itself. Plain text - rendered in a styled block with a copy button. */
  snippet: string;
}

export interface NoteSection {
  heading: string;
  paragraphs: string[];
  /** Optional code example rendered after the paragraphs. */
  code?: NoteCode;
}

export interface Note {
  slug: string;
  title: string;
  date: string; // ISO
  readingMinutes: number;
  tags: string[];
  excerpt: string;
  sections: NoteSection[];
  evidenceStatus?: string;
  sources?: { label: string; url: string }[];
}

export const notes: Note[] = [
{
  "slug": "responsible-data-quality-engine-evidence",
  "title": "Responsible Data Quality Engine: preventing invalid field-data releases",
  "date": "2027-01-01",
  "readingMinutes": 5,
  "tags": [
    "Research",
    "Evidence",
    "Data systems"
  ],
  "excerpt": "Executed the actual CLI on synthetic survey and form fixtures. It detected 34 findings and blocked the high-risk release gate; estimated remediation is not measured cost savings. Next: independent rule-level precision and recall.",
  "evidenceStatus": "Executed actual engine on synthetic fixtures (v0.1.0)",
  "sections": [
    {
      "heading": "1. Research question and intended decision",
      "paragraphs": [
        "Can repeatable, severity-ranked survey-export and form checks detect known defects and prevent a high-risk dataset from passing a release gate, without exposing raw identifiers?",
        "MEAL teams often receive duplicate submissions, incomplete fields and poorly configured forms. Manual checking varies by analyst and may expose sensitive data in the review itself."
      ]
    },
    {
      "heading": "2. Methodology and baseline",
      "paragraphs": [
        "Use the committed synthetic demo, run the actual Python CLI twice with identical inputs and different gate thresholds, inspect the machine-readable report, and compare the severity totals to their sum. The independent variable is the release threshold; the outcome is the exit code and finding distribution. No real records or network service is involved."
      ]
    },
    {
      "heading": "3. Architecture and design choices",
      "paragraphs": [
        "Synthetic CSV and XLSForm -> data scanner (R01–R14) and form scanner -> severity-ranked findings -> masked HTML/JSON report -> exit-code release gate. The report adds remediation estimates, not measured labour."
      ]
    },
    {
      "heading": "4. Reproduce the experiment",
      "paragraphs": [
        "Run from the repository root after cloning the published project. Use only fictional data, capture the commit SHA and environment, then compare the observed JSON with the linked baseline. The experiment does not need paid services."
      ],
      "code": {
        "language": "bash",
        "caption": "Reproduce the published experiment",
        "snippet": "git clone https://github.com/collins-muchiri/responsible-dq-engine.git\ncd responsible-dq-engine\npython -m pip install -e .\npython docs/evidence_experiment.py"
      }
    },
    {
      "heading": "5. Observed results and interpretation",
      "paragraphs": [
        "34 findings: 8 low, 16 medium, 6 high and 4 critical. High gate returned exit 1; disabled gate returned 0. The engine estimated 124.5 hours and KES 311,250 at KES 2,500/h; these are modelled estimates, not bills or savings."
      ]
    },
    {
      "heading": "6. Limitations and what has not been proven",
      "paragraphs": [
        "The demo intentionally triggers rules; it cannot estimate sensitivity or specificity on real surveys. A count of findings is not a count of distinct people or defects. Privacy and legal-risk mappings require expert review, and masking does not prove anonymisation. No client outcome or compliance certification is claimed."
      ]
    },
    {
      "heading": "7. Track and validate the next improvement",
      "paragraphs": [
        "Create a labelled synthetic defect corpus with independent reviewer agreement; measure precision, recall and false positives per rule. Then compare analyst review times on matched batches, tracking critical findings resolved before release and false-negative review exceptions.",
        "DQ-01: High-risk gate exit. Baseline: 1 (actual CLI). Proposed target: 1 for all critical-seeded fixtures. Action: Add regression fixtures.",
        "DQ-02: Rule-level recall. Baseline: Not measured. Proposed target: Agree threshold with data steward. Action: Label independent corpus.",
        "DQ-03: Median review minutes per 100 rows. Baseline: Not measured. Proposed target: Compare matched manual vs tool batches. Action: Time and record review sessions.",
        "Record commit SHA, date, baseline, retest, delta, pass/fail, reviewer and evidence link in the repository improvement register. A proposed target is not an observed outcome."
      ]
    }
  ],
  "sources": [
    {
      "label": "Full research case study",
      "url": "https://github.com/collins-muchiri/responsible-dq-engine/blob/main/docs/EVIDENCE_CASE_STUDY.md"
    },
    {
      "label": "Experiment code",
      "url": "https://github.com/collins-muchiri/responsible-dq-engine/blob/main/docs/evidence_experiment.py"
    },
    {
      "label": "Improvement register",
      "url": "https://github.com/collins-muchiri/responsible-dq-engine/blob/main/docs/improvement_register.csv"
    },
    {
      "label": "WHO data quality desk review",
      "url": "https://www.who.int/publications/i/item/9789240047389"
    },
    {
      "label": "Engine CLI",
      "url": "https://github.com/collins-muchiri/responsible-dq-engine/blob/main/src/rdqe/cli.py"
    },
    {
      "label": "CI",
      "url": "https://github.com/collins-muchiri/responsible-dq-engine/blob/main/.github/workflows/ci.yml"
    }
  ]
},
{
  "slug": "sdg-east-africa-pipeline-validation",
  "title": "East Africa SDG pipeline: when year-on-year change is misleading",
  "date": "2027-01-01",
  "readingMinutes": 5,
  "tags": [
    "Research",
    "Evidence",
    "Data systems"
  ],
  "excerpt": "Ran actual feature engineering on five fictional observations. Correct 10% contiguous change, but a two-year gap was also labelled YoY and zero baseline was non-finite. Published a regression and remediation plan; no official indicator or forecasting claim.",
  "evidenceStatus": "Executed actual feature code with synthetic indicator values; limitations reproduced",
  "sections": [
    {
      "heading": "1. Research question and intended decision",
      "paragraphs": [
        "Can a transparent SDG pipeline produce valid comparable changes when country series include missing years and zero baselines?",
        "Policy analysts need comparability, clear provenance and valid time-series indicators. A plausible trend number can be misleading if periods or denominators differ."
      ]
    },
    {
      "heading": "2. Methodology and baseline",
      "paragraphs": [
        "Use five invented observations across two fictitious country codes and one synthetic indicator. Run the actual compute_features function with contiguous years, a missing year and zero baseline. Compare expected percentage change to reported value and identify non-finite results. Do not interpret these as official SDG estimates."
      ]
    },
    {
      "heading": "3. Architecture and design choices",
      "paragraphs": [
        "Raw archive -> ingestion/provenance -> cleaning (numeric coercion and same-indicator mean imputation) -> feature engineering -> baseline models -> validation -> insight and BI exports. The orchestrator invokes eight stages; this experiment targets features only."
      ]
    },
    {
      "heading": "4. Reproduce the experiment",
      "paragraphs": [
        "Run from the repository root after cloning the published project. Use only fictional data, capture the commit SHA and environment, then compare the observed JSON with the linked baseline. The experiment does not need paid services."
      ],
      "code": {
        "language": "bash",
        "caption": "Reproduce the published experiment",
        "snippet": "git clone https://github.com/collins-muchiri/un-sdg-east-africa-insights-pipeline.git\ncd un-sdg-east-africa-insights-pipeline\npython -m pip install pandas\npython docs/evidence_experiment.py"
      }
    },
    {
      "heading": "5. Observed results and interpretation",
      "paragraphs": [
        "For 100 to 110 over one year, the observed change is 10%. For 110 to 121 over two years, the existing code also outputs 10% under the YoY name. A zero baseline produces a non-finite value, and the first row in each series has no change (2 rows). The synthetic experiment reproduces two interpretation defects."
      ]
    },
    {
      "heading": "6. Limitations and what has not been proven",
      "paragraphs": [
        "No end-to-end ingestion or model evaluation was run. Current indicator-wide mean imputation and risk labels based on the complete group may hide missingness or leak future information in temporal validation. Higher values are not inherently higher risk across SDGs. Official definitions and time series must be verified with metadata and source version."
      ]
    },
    {
      "heading": "7. Track and validate the next improvement",
      "paragraphs": [
        "Preserve observation/imputation flags, explicitly check adjacent years and denominator validity, derive direction from indicator metadata, then add time-based train/test split and leakage tests. Re-run against same fixture before introducing official snapshots.",
        "SDG-01: Gap labelled YoY. Baseline: 10% reported over 2 years. Proposed target: Missing/flagged unless annualised explicitly. Action: Check year adjacency.",
        "SDG-02: Zero baseline nonfinite. Baseline: True. Proposed target: None in published output. Action: Flag undefined denominator.",
        "SDG-03: Metadata/provenance completeness. Baseline: Not measured. Proposed target: 100% published series have source and version. Action: Audit snapshot manifest.",
        "Record commit SHA, date, baseline, retest, delta, pass/fail, reviewer and evidence link in the repository improvement register. A proposed target is not an observed outcome."
      ]
    }
  ],
  "sources": [
    {
      "label": "Full research case study",
      "url": "https://github.com/collins-muchiri/un-sdg-east-africa-insights-pipeline/blob/main/docs/EVIDENCE_CASE_STUDY.md"
    },
    {
      "label": "Experiment code",
      "url": "https://github.com/collins-muchiri/un-sdg-east-africa-insights-pipeline/blob/main/docs/evidence_experiment.py"
    },
    {
      "label": "Improvement register",
      "url": "https://github.com/collins-muchiri/un-sdg-east-africa-insights-pipeline/blob/main/docs/improvement_register.csv"
    },
    {
      "label": "UN SDG metadata repository",
      "url": "https://unstats.un.org/sdgs/metadata/"
    },
    {
      "label": "Feature code",
      "url": "https://github.com/collins-muchiri/un-sdg-east-africa-insights-pipeline/blob/main/sdg_ea_pipeline/logic/fe/feature_engineering.py"
    },
    {
      "label": "Cleaning code",
      "url": "https://github.com/collins-muchiri/un-sdg-east-africa-insights-pipeline/blob/main/sdg_ea_pipeline/logic/cleaning/clean.py"
    }
  ]
},
{
  "slug": "mbumah-pos-inventory-reconciliation",
  "title": "Mbumah Hardware POS and ERP: reconciling stock and sales",
  "date": "2027-01-01",
  "readingMinutes": 5,
  "tags": [
    "Research",
    "Evidence",
    "Business systems"
  ],
  "excerpt": "Designed and executed a local transaction reference model: one KES 4,000 sale, duplicate and oversell rejected, correct branch balances. Actual POS concurrency, payments, security and financial reconciliation require integration evidence.",
  "evidenceStatus": "Executed standalone SQLite business-invariant reference; POS integration not validated",
  "sections": [
    {
      "heading": "1. Research question and intended decision",
      "paragraphs": [
        "Can atomic inventory and sale updates preserve branch-specific stock when a payment or checkout is retried or attempted with insufficient stock?",
        "Multi-branch hardware retailers need reliable stock positions and sales totals, especially when a network retry or a concurrent cashier action risks duplicate sales or overselling."
      ]
    },
    {
      "heading": "2. Methodology and baseline",
      "paragraphs": [
        "Use a synthetic in-memory SQLite model with two branches, a unique sale ID and conditional stock deduction in a single transaction. Start with 20 and 8 units; sell five at KES 800, replay the sale ID, then attempt nine units at the second branch. Compare recorded stock, sale count and total to arithmetic expectations. This is a reference specification, not an invocation of the real application."
      ]
    },
    {
      "heading": "3. Architecture and design choices",
      "paragraphs": [
        "Actual project: Next.js API and role checks -> server-resolved store context -> Prisma and database -> sales, inventory and accounting -> reporting. Reference: transaction -> unique sale insert -> conditional branch stock write -> commit or rollback."
      ]
    },
    {
      "heading": "4. Reproduce the experiment",
      "paragraphs": [
        "Run from the repository root after cloning the published project. Use only fictional data, capture the commit SHA and environment, then compare the observed JSON with the linked baseline. The experiment does not need paid services."
      ],
      "code": {
        "language": "bash",
        "caption": "Reproduce the published experiment",
        "snippet": "git clone https://github.com/collins-muchiri/mbumah-hardware-pos.git\ncd mbumah-hardware-pos\npython docs/evidence_experiment.py\n# Actual application integration (requires local isolated test setup):\n# npm install; npm run env:doctor; npm test"
      }
    },
    {
      "heading": "5. Observed results and interpretation",
      "paragraphs": [
        "Reference checkout committed one KES 4,000 sale, reduced A from 20 to 15, kept B at 8, rejected duplicate sale and rejected oversell. Failed operations rolled back. These are model-level invariants, not POS acceptance or production financial results."
      ]
    },
    {
      "heading": "6. Limitations and what has not been proven",
      "paragraphs": [
        "SQLite serial reference cannot validate PostgreSQL concurrency, actual POS transaction boundaries, tenant authorisation, Daraja callback authentication, double-entry posting, returns or fiscal integration. The application README documents broader modules; this experiment does not establish production readiness or regulatory compliance."
      ]
    },
    {
      "heading": "7. Track and validate the next improvement",
      "paragraphs": [
        "Translate the invariant into existing Vitest integration tests on isolated databases. Add concurrent checkout, duplicate payment callback, store isolation, cash drawer and journal balance cases. Measure daily physical stock variance, sale-to-ledger mismatch and reconciliation time during an authorised pilot.",
        "POS-01: Duplicate sale commits. Baseline: 0 in reference. Proposed target: 0 in actual integration/concurrent tests. Action: Test idempotency keys.",
        "POS-02: Negative stock. Baseline: 0 in reference. Proposed target: 0 in checkout and returns tests. Action: Exercise concurrent stock deduction.",
        "POS-03: Stock and cash reconciliation discrepancy. Baseline: Not measured. Proposed target: Agreed pilot tolerance; log exceptions. Action: Compare physical counts vs ledger.",
        "Record commit SHA, date, baseline, retest, delta, pass/fail, reviewer and evidence link in the repository improvement register. A proposed target is not an observed outcome."
      ]
    }
  ],
  "sources": [
    {
      "label": "Full research case study",
      "url": "https://github.com/collins-muchiri/mbumah-hardware-pos/blob/main/docs/EVIDENCE_CASE_STUDY.md"
    },
    {
      "label": "Experiment code",
      "url": "https://github.com/collins-muchiri/mbumah-hardware-pos/blob/main/docs/evidence_experiment.py"
    },
    {
      "label": "Improvement register",
      "url": "https://github.com/collins-muchiri/mbumah-hardware-pos/blob/main/docs/improvement_register.csv"
    },
    {
      "label": "Branch workspaces",
      "url": "https://github.com/collins-muchiri/mbumah-hardware-pos/blob/main/docs/branch-workspaces.md"
    },
    {
      "label": "Application scripts",
      "url": "https://github.com/collins-muchiri/mbumah-hardware-pos/blob/main/package.json"
    }
  ]
},
{
  "slug": "humanitarian-meal-data-evidence",
  "title": "Humanitarian MEAL: from raw submissions to accountable indicators",
  "date": "2027-01-01",
  "readingMinutes": 5,
  "tags": [
    "Research",
    "Evidence",
    "MEAL"
  ],
  "excerpt": "Recomputed the committed fictional PDM data: three exact duplicates, 120 unique submissions and 43 of 81 matched assisted households recorded displaced. Traceable denominator and limitations prevent confusing submissions with reach.",
  "evidenceStatus": "Executed read-only analysis of committed synthetic Project TUMAINI training datasets",
  "sections": [
    {
      "heading": "1. Research question and intended decision",
      "paragraphs": [
        "How does deduplicating submissions and defining the correct household-level denominator change an assistance-reporting indicator?",
        "Programme teams may confuse submissions with unique households, count duplicate surveys and overstate service reach. A traceable analysis copy protects the raw record while improving reporting."
      ]
    },
    {
      "heading": "2. Methodology and baseline",
      "paragraphs": [
        "Read the committed raw and reference PDM CSVs and baseline register. Compare distinct submission IDs, assert duplicates are exact, verify the reference retains one row per submission, join assisted unique household IDs to baseline and restrict the denominator to known displacement status. Produce aggregate counts only."
      ]
    },
    {
      "heading": "3. Architecture and design choices",
      "paragraphs": [
        "Synthetic baseline register and Kobo-style PDM export -> immutable raw CSV -> DQA decisions and reference copy -> household-level join -> indicator -> decision brief and action tracker. The course includes logframe, data-quality review, feedback, evaluation and learning exercises."
      ]
    },
    {
      "heading": "4. Reproduce the experiment",
      "paragraphs": [
        "Run from the repository root after cloning the published project. Use only fictional data, capture the commit SHA and environment, then compare the observed JSON with the linked baseline. The experiment does not need paid services."
      ],
      "code": {
        "language": "bash",
        "caption": "Reproduce the published experiment",
        "snippet": "git clone https://github.com/collins-muchiri/humanitarian-meal-bootcamp.git\ncd humanitarian-meal-bootcamp\npython docs/evidence_experiment.py"
      }
    },
    {
      "heading": "5. Observed results and interpretation",
      "paragraphs": [
        "123 raw submissions became 120 unique submissions (3 exact duplicate rows). Of 81 unique households reporting assistance, all matched the baseline and 43 were recorded displaced (43/81 = 53.09%). This is a descriptive synthetic exercise; it does not imply representativeness or programme impact."
      ]
    },
    {
      "heading": "6. Limitations and what has not been proven",
      "paragraphs": [
        "The reference extract retains unresolved fields and is not ground truth. The unit is household, not submission. The baseline status may not match current status. No sampling weights, real-world coverage inference or causal attribution are justified; no real beneficiaries are represented."
      ]
    },
    {
      "heading": "7. Track and validate the next improvement",
      "paragraphs": [
        "Track unresolved fields, disaggregation gaps and feedback response times in the existing action tracker. Test the analysis with inconsistent duplicates and unmatched IDs, compare two independent reviewers, and measure each stage against a pre-agreed reporting checklist.",
        "MEAL-01: Exact duplicate rows. Baseline: 3 raw; 0 reference. Proposed target: 0 in analysis copy; raw preserved. Action: Repeat on each synthetic export.",
        "MEAL-02: Unmatched assisted households. Baseline: 0 of 81. Proposed target: Report all unmatched, investigate before release. Action: Add unmatched fixture.",
        "MEAL-03: Feedback response within agreed SLA. Baseline: Not measured. Proposed target: Set with programme team. Action: Track response and closure timestamps.",
        "Record commit SHA, date, baseline, retest, delta, pass/fail, reviewer and evidence link in the repository improvement register. A proposed target is not an observed outcome."
      ]
    }
  ],
  "sources": [
    {
      "label": "Full research case study",
      "url": "https://github.com/collins-muchiri/humanitarian-meal-bootcamp/blob/main/docs/EVIDENCE_CASE_STUDY.md"
    },
    {
      "label": "Experiment code",
      "url": "https://github.com/collins-muchiri/humanitarian-meal-bootcamp/blob/main/docs/evidence_experiment.py"
    },
    {
      "label": "Improvement register",
      "url": "https://github.com/collins-muchiri/humanitarian-meal-bootcamp/blob/main/docs/improvement_register.csv"
    },
    {
      "label": "Dataset guide",
      "url": "https://github.com/collins-muchiri/humanitarian-meal-bootcamp/blob/main/tools/data/README_DATASETS.md"
    },
    {
      "label": "Worked examples",
      "url": "https://github.com/collins-muchiri/humanitarian-meal-bootcamp/blob/main/curriculum/WORKED_EXAMPLES.md"
    },
    {
      "label": "WHO data quality desk review",
      "url": "https://www.who.int/publications/i/item/9789240047389"
    }
  ]
},
{
  "slug": "sdg-knowledge-retrieval-evaluation",
  "title": "SDG knowledge retrieval: establish a baseline before trusting semantic search",
  "date": "2027-01-01",
  "readingMinutes": 5,
  "tags": [
    "Research",
    "Evidence",
    "Applied AI"
  ],
  "excerpt": "Established an offline lexical baseline against labelled fictional questions. Four relevant sources found and one unsupported query returned no result. Found backend/filter validation needs; live semantic ranking and answer grounding are unmeasured.",
  "evidenceStatus": "Executed offline lexical baseline; live semantic retrieval and generation not evaluated",
  "sections": [
    {
      "heading": "1. Research question and intended decision",
      "paragraphs": [
        "Does the SDG retrieval pipeline improve relevant-source recovery over a simple lexical baseline while refusing unsupported queries and preserving source provenance?",
        "Researchers need relevant passages with verifiable sources rather than plausible ungrounded answers. A semantic search score alone is not evidence that an answer is supported."
      ]
    },
    {
      "heading": "2. Methodology and baseline",
      "paragraphs": [
        "Construct four short invented documents and five labelled queries, including one unsupported query. Rank by distinct matching tokens; break ties deterministically; abstain on zero overlap. Count hit@1 and hit@2 on answerable queries and no-result behaviour for the unsupported query. Freeze the corpus before later comparing semantic retrieval."
      ]
    },
    {
      "heading": "3. Architecture and design choices",
      "paragraphs": [
        "Actual code: FastAPI search router -> Chroma persistent collection -> chunk text with filename, source and SDG metadata -> ranked response. The README also describes PostgreSQL/pgvector and API keys; actual vector module uses Chroma query_texts. Reference experiment uses only local lexical overlap."
      ]
    },
    {
      "heading": "4. Reproduce the experiment",
      "paragraphs": [
        "Run from the repository root after cloning the published project. Use only fictional data, capture the commit SHA and environment, then compare the observed JSON with the linked baseline. The experiment does not need paid services."
      ],
      "code": {
        "language": "bash",
        "caption": "Reproduce the published experiment",
        "snippet": "git clone https://github.com/collins-muchiri/sdg-rag-system.git\ncd sdg-rag-system\npython docs/evidence_experiment.py"
      }
    },
    {
      "heading": "5. Observed results and interpretation",
      "paragraphs": [
        "The reference retrieved the labelled source at rank 1 for 4/4 answerable queries (4/4 at rank 2) and returned no result on 1/1 unsupported query. The tiny, easy corpus is a smoke test of the evaluation method, not a benchmark of the live vector model or generated answers."
      ]
    },
    {
      "heading": "6. Limitations and what has not been proven",
      "paragraphs": [
        "The corpus is intentionally small and lexical overlap is strong; metrics will not generalise. The search router appends SDG goal text to the query rather than visibly applying a metadata filter in the inspected path. Distance conversion and zero-distance handling need calibration. No API keys used, no live transport data, no generation or answer-faithfulness test."
      ]
    },
    {
      "heading": "7. Track and validate the next improvement",
      "paragraphs": [
        "Create versioned 50+ source-grounded questions including ambiguity, unsupported questions and SDG filters; compare lexical vs vector retrieval using the identical corpus; assess citation correctness, retrieval recall, abstention and answer support independently. Confirm actual metadata filtering and vector backend configuration before exposure.",
        "RAG-01: Hit@1 on answerable queries. Baseline: 4/4 lexical reference. Proposed target: Report lexical vs vector on held-out corpus. Action: Expand labelled queries.",
        "RAG-02: Unsupported query no-result. Baseline: 1/1 lexical reference. Proposed target: Measure abstention and unsupported answers. Action: Add hard negative questions.",
        "RAG-03: Citation correctness. Baseline: Not measured. Proposed target: Human review with evidence spans. Action: Record source/chunk IDs and reviewer labels.",
        "Record commit SHA, date, baseline, retest, delta, pass/fail, reviewer and evidence link in the repository improvement register. A proposed target is not an observed outcome."
      ]
    }
  ],
  "sources": [
    {
      "label": "Full research case study",
      "url": "https://github.com/collins-muchiri/sdg-rag-system/blob/main/docs/EVIDENCE_CASE_STUDY.md"
    },
    {
      "label": "Experiment code",
      "url": "https://github.com/collins-muchiri/sdg-rag-system/blob/main/docs/evidence_experiment.py"
    },
    {
      "label": "Improvement register",
      "url": "https://github.com/collins-muchiri/sdg-rag-system/blob/main/docs/improvement_register.csv"
    },
    {
      "label": "Search router",
      "url": "https://github.com/collins-muchiri/sdg-rag-system/blob/main/src/api/routers/search.py"
    },
    {
      "label": "Vector store",
      "url": "https://github.com/collins-muchiri/sdg-rag-system/blob/main/src/core/vector_store.py"
    },
    {
      "label": "NIST AI RMF generative AI profile",
      "url": "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence"
    }
  ]
},
{
  "slug": "cloud-data-platform-ingestion-evidence",
  "title": "Cloud data engineering: prove the ingestion contract before cloud deployment",
  "date": "2027-01-01",
  "readingMinutes": 5,
  "tags": [
    "Research",
    "Evidence",
    "Data systems"
  ],
  "excerpt": "The platform is a design scaffold. A local ingestion contract accepted two rows, quarantined two, reconciled 20 services and skipped repeated bytes. Cloud deployment, durability, costs and performance are not yet verified.",
  "evidenceStatus": "Architecture scaffold with executed local ingestion reference; AWS resources not deployed",
  "sections": [
    {
      "heading": "1. Research question and intended decision",
      "paragraphs": [
        "Can a repeatable ingestion contract preserve a source checksum, reject invalid or duplicate records and keep aggregate totals unchanged when the same batch is replayed?",
        "Disconnected programme spreadsheets make reliable measures difficult to reproduce. Scheduled ingestion may also double-count a previously processed file or silently accept invalid rows."
      ]
    },
    {
      "heading": "2. Methodology and baseline",
      "paragraphs": [
        "Feed a four-row fictional CSV through an in-memory reference loader. Hash source bytes with SHA-256, accept unique nonnegative service counts, quarantine duplicate IDs and negative values, and replay the same input. Compare accepted and quarantined counts and reconciled total. No AWS services or paid tools are used."
      ]
    },
    {
      "heading": "3. Architecture and design choices",
      "paragraphs": [
        "Proposed platform: Python ingestion -> S3 bronze and quarantine -> Glue/Athena -> dbt silver/gold -> Power BI; EventBridge/Step Functions orchestration, CloudWatch and IAM controls. Current repository explicitly identifies itself as Week 1 scaffolding. Reference: digest -> manifest check -> validation -> accepted records/quarantine -> aggregate."
      ]
    },
    {
      "heading": "4. Reproduce the experiment",
      "paragraphs": [
        "Run from the repository root after cloning the published project. Use only fictional data, capture the commit SHA and environment, then compare the observed JSON with the linked baseline. The experiment does not need paid services."
      ],
      "code": {
        "language": "bash",
        "caption": "Reproduce the published experiment",
        "snippet": "git clone https://github.com/collins-muchiri/cloud-data-platform.git\ncd cloud-data-platform\npython docs/evidence_experiment.py"
      }
    },
    {
      "heading": "5. Observed results and interpretation",
      "paragraphs": [
        "4 input rows; 2 accepted, 2 quarantined, 20 total services. Replaying the same bytes returned already_processed, and the manifest count remained 1. This demonstrates the local data contract only, not cloud orchestration, operational costs or durability."
      ]
    },
    {
      "heading": "6. Limitations and what has not been proven",
      "paragraphs": [
        "The local dictionary and set are process-local and not durable; no crash recovery, concurrent requests, schema drift, S3 permissions, dbt tests or Power BI reconciliation have been verified. The design specifies cloud components, but the platform is not a deployed system."
      ]
    },
    {
      "heading": "7. Track and validate the next improvement",
      "paragraphs": [
        "Define durable manifest state and atomic commit semantics, persist local raw/quarantine/curated outputs and run a crash/retry test; implement dbt tests and reconcile SQL measures locally. Any future cloud deployment needs explicit budget approval and teardown validation.",
        "CLOUD-01: Duplicate batch accepted. Baseline: 0 in same-process replay. Proposed target: 0 after process restart and retry. Action: Persist manifest.",
        "CLOUD-02: Rows reconciled. Baseline: 4 = 2 accepted + 2 quarantined. Proposed target: 100% across fixture and restart cases. Action: Capture record-level reason codes.",
        "CLOUD-03: Cloud spend and freshness. Baseline: Not measured. Proposed target: Budget and SLA agreed before deployment. Action: Add cost and run monitoring.",
        "Record commit SHA, date, baseline, retest, delta, pass/fail, reviewer and evidence link in the repository improvement register. A proposed target is not an observed outcome."
      ]
    }
  ],
  "sources": [
    {
      "label": "Full research case study",
      "url": "https://github.com/collins-muchiri/cloud-data-platform/blob/main/docs/EVIDENCE_CASE_STUDY.md"
    },
    {
      "label": "Experiment code",
      "url": "https://github.com/collins-muchiri/cloud-data-platform/blob/main/docs/evidence_experiment.py"
    },
    {
      "label": "Improvement register",
      "url": "https://github.com/collins-muchiri/cloud-data-platform/blob/main/docs/improvement_register.csv"
    },
    {
      "label": "Architecture and milestones",
      "url": "https://github.com/collins-muchiri/cloud-data-platform/blob/main/README.md"
    },
    {
      "label": "AWS Data Analytics Lens",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/analytics-lens.html"
    }
  ]
},
{
  "slug": "sme-automation-from-process-to-evidence",
  "title": "From disconnected records to a traceable SME workflow",
  "date": "2027-01-01",
  "readingMinutes": 7,
  "tags": [
    "Business automation",
    "SMEs",
    "Case study",
    "Research"
  ],
  "excerpt": "A reproducible hardware example shows how enquiry, quotation, invoice, payment and stock can reconcile. The operational impact still needs a client pilot.",
  "evidenceStatus": "Reproduced with synthetic data; no client impact measured.",
  "sources": [
    {
      "label": "Toolkit case study and method",
      "url": "https://github.com/collins-muchiri/kamama-sme-business-automation-toolkit/blob/main/docs/CASE_STUDY.md"
    },
    {
      "label": "Executable model tests",
      "url": "https://github.com/collins-muchiri/kamama-sme-business-automation-toolkit/blob/main/pages/model.test.js"
    },
    {
      "label": "Interactive fictional-data showcase",
      "url": "https://collins-muchiri.github.io/kamama-sme-business-automation-toolkit/"
    },
    {
      "label": "HM Treasury: evaluation guidance",
      "url": "https://www.gov.uk/government/publications/the-magenta-book"
    }
  ],
  "sections": [
    {
      "heading": "Research question and scope",
      "paragraphs": [
        "Can a small business connect every customer request to its quotation, receivable, cash record and stock action without duplicating records? The common fragmented workflow is a design hypothesis, not a verified finding for a named business. I built a configurable pilot for this problem rather than claim a real client outcome.",
        "A successful prototype must preserve issued pricing, prevent duplicate invoices, reconcile money and surface an action when a quote, payment or stock threshold needs attention. Actual efficiency is a separate question."
      ]
    },
    {
      "heading": "What I solved and why",
      "paragraphs": [
        "A customer can enquire before deciding to buy. A quote is not revenue; an invoice creates a receivable; cash is recorded only when a payment has been verified. When those are combined in a single number, an owner cannot distinguish demand from cash flow.",
        "The design separates the records and links them by stable identity. An issued quote cannot be silently edited. Only an accepted quote can generate one invoice; payments cannot exceed the remaining balance. A stock movement is separate from the sales record and cannot create negative on-hand quantity."
      ]
    },
    {
      "heading": "How I built and tested it",
      "paragraphs": [
        "I map intake, pricing, approval, collection and stock actions, then implement the workflow using common entities and guarded state transitions. Six industry presets change catalogue and contextual fields without maintaining six codebases.",
        "The private installation uses Next.js, Prisma, SQLite or PostgreSQL, role-based controls and backup facilities. The public demonstration is a distinct static application that runs in memory with fictional data. Regression tests exercise invalid input, independent enquiries, full and partial payments, and inventory and service presets."
      ],
      "code": {
        "language": "bash",
        "caption": "Reproduce the synthetic workflow and reconciliation checks.",
        "snippet": "git clone https://github.com/collins-muchiri/kamama-sme-business-automation-toolkit.git\ncd kamama-sme-business-automation-toolkit\nnode --test pages/model.test.js"
      }
    },
    {
      "heading": "Results from the reproducible hardware sample",
      "paragraphs": [
        "Ten roofing sheets at KES 1,250 and two fastener packs at KES 350 produce a KES 13,200 invoice. Initially the sample cash is KES 6,600 and outstanding is KES 6,600. A second sample payment of KES 6,600 brings the outstanding balance to zero while the invoice remains KES 13,200.",
        "Stock starts at three roofing sheets after a fictional dispatch. Receiving ten raises the quantity to 13 and clears the low-stock alert. Three reminders fall to one: the second enquiry still needs action. A CSV and activity history provide inspection evidence. These are asserted software states, not a measured increase in business revenue."
      ]
    },
    {
      "heading": "How I would measure actual change",
      "paragraphs": [
        "Before deployment, agree with the customer on a baseline window, representative transactions, the definition of a completed request and the target. Log request and quote timestamps, eligible and completed follow-ups, invoice references, payment reconciliation and physical counts, using pseudonymous identifiers.",
        "For quote turnaround, compare median minutes within comparable cohorts and report sample sizes. For follow-up coverage, divide eligible enquiries contacted by all eligible enquiries. For collection, compare verified cash against amounts invoiced in the same cohort. Missing observations stay missing; a zero denominator is not a zero rate."
      ]
    },
    {
      "heading": "Limitations and next experiment",
      "paragraphs": [
        "A static showcase is not a production system. The private pilot needs security review, local tax/document requirements, suitable backups and client acceptance. Regional rollout requires currency, language and legal workflow validation.",
        "A before/after pilot can suggest operational improvement but seasonality, staff training and pricing can affect the result. Use matched periods and log confounders. The linked case study provides a blank measurement log; until client records exist, actual time savings, revenue uplift and adoption remain unmeasured."
      ]
    }
  ]
},
{
  "slug": "measuring-sme-automation-impact",
  "title": "How to measure whether business automation actually works",
  "date": "2027-01-01",
  "readingMinutes": 7,
  "tags": [
    "Research",
    "Measurement",
    "SMEs",
    "M&E"
  ],
  "excerpt": "An evaluation protocol for tracking quote turnaround, follow-up, collection and stock quality without confusing demo behavior with impact.",
  "evidenceStatus": "Proposed evaluation protocol; not a completed client study.",
  "sources": [
    {
      "label": "Pilot evidence log",
      "url": "https://github.com/collins-muchiri/kamama-sme-business-automation-toolkit/blob/main/docs/PILOT_EVIDENCE_LOG.csv"
    },
    {
      "label": "Magenta Book evaluation guidance",
      "url": "https://www.gov.uk/government/publications/the-magenta-book"
    },
    {
      "label": "Magenta Book analytical methods",
      "url": "https://www.gov.uk/government/publications/the-magenta-book/magenta-book-annex-a-analytical-methods-for-use-within-an-evaluation-html"
    }
  ],
  "sections": [
    {
      "heading": "Research problem and hypothesis",
      "paragraphs": [
        "Installing software is an output. Shorter quote turnaround, fewer missed enquiries and fewer reconciliation discrepancies are outcomes. The research question is whether a defined workflow intervention changes those outcomes for staff and customers, and how much of the change can reasonably be attributed to the intervention.",
        "My hypothesis is that shared records and validation reduce avoidable re-entry and exceptions. It must be tested, not treated as a sales claim. The evaluation method adapts the Magenta Book distinction between implementation and outcomes to a proportionate SME pilot."
      ]
    },
    {
      "heading": "Baseline and study design",
      "paragraphs": [
        "Interview the owner and staff, map one process, define the unit of observation (for example one complete customer request) and agree the start and end of the event. Collect a baseline for a comparable period before changing anything. Include incomplete and failed transactions in the eligibility register, with a reason for exclusion.",
        "Use a pre/post comparison with matched work type, complexity, staffing and volume. Where feasible use a parallel comparable workflow that has not yet received the intervention. A baseline is not a guessed value and an after-only dashboard cannot measure improvement."
      ]
    },
    {
      "heading": "Indicator design and calculation",
      "paragraphs": [
        "Quote turnaround is median minutes from complete request to issued quote. Follow-up coverage is the count of eligible enquiries with a documented contact divided by all eligible enquiries. Report the actual numerator and denominator alongside the rate. Stock discrepancy is physical quantity minus ledger quantity for a SKU at a matched count time.",
        "For a lower-is-better measure with positive baseline, relative reduction equals (baseline minus follow-up) divided by baseline times 100. For percentages, report percentage-point difference. A hypothetical change from 20 to 15 minutes equals 25% reduction; it is an example, not measured Kamama performance."
      ],
      "code": {
        "language": "python",
        "caption": "Illustrative calculation; None means the comparison is unavailable.",
        "snippet": "from statistics import median\n\ndef reduction(before, after):\n    if not before or not after:\n        return None\n    b, a = median(before), median(after)\n    return (b-a)/b*100 if b > 0 else None\n\n# Illustrative only, not client observations\nassert reduction([18,20,22], [13,15,17]) == 25.0"
      }
    },
    {
      "heading": "Evidence register and change control",
      "paragraphs": [
        "For each result keep the indicator definition, baseline and follow-up windows, sample count, source extract reference, exclusions, software release SHA, responsible reviewer, target and observed result. Log changes in process, configuration and staff training so that a later analyst can reproduce the comparison.",
        "For a paid pilot I would reconcile sampled invoices with verified receipts and confirm stock counts with staff. Ask the client to approve publication of aggregate values; retain confidential source records privately. A positive outcome is not accepted merely because a dashboard looks correct."
      ]
    },
    {
      "heading": "Interpretation and decision",
      "paragraphs": [
        "Inspect both the business outcome and acceptance tests. Even if turnaround improves, a higher error rate or failed security control can make deployment unacceptable. Assess time, data quality, staff adoption and a comparison of agreed costs with measured value.",
        "If sample sizes are small, report them and the uncertainty. Record whether to adopt, adjust, extend the pilot or stop; do not claim causal impact unless the research design supports that claim."
      ]
    }
  ]
},
{
  "slug": "data-quality-evidence-before-donor-reporting",
  "title": "From field data to defensible reporting: a data quality research design",
  "date": "2027-01-01",
  "readingMinutes": 7,
  "tags": [
    "MEAL",
    "Data quality",
    "Research",
    "Python"
  ],
  "excerpt": "A repeatable approach for detecting defects, documenting remediation and comparing indicator quality before and after an intervention.",
  "evidenceStatus": "Engineering method and proposed evaluation; no new programme-level impact claimed.",
  "sources": [
    {
      "label": "Responsible Data Quality Engine",
      "url": "https://github.com/collins-muchiri/responsible-dq-engine"
    },
    {
      "label": "SDG East Africa Insights Pipeline",
      "url": "https://github.com/collins-muchiri/un-sdg-east-africa-insights-pipeline"
    },
    {
      "label": "WHO data quality desk review",
      "url": "https://www.who.int/publications/i/item/9789240047389"
    }
  ],
  "sections": [
    {
      "heading": "Research question",
      "paragraphs": [
        "When a programme merges digital field submissions into reporting, missing required values, duplicate IDs and inconsistent categories can undermine an indicator. The question is how to detect material defects and trace a reported value back to its source without disclosing personal data.",
        "The WHO desk review offers useful dimensions such as completeness and consistency. This study adapts those dimensions to a synthetic survey and proposes a validation workflow for a real project. It does not establish a programme-wide improvement."
      ]
    },
    {
      "heading": "What I built",
      "paragraphs": [
        "The Responsible Data Quality Engine portfolio repository uses rule-based Python checks on synthetic survey exports and form definitions, severity-ranked findings and masked evidence. The complementary SDG East Africa Insights Pipeline separates raw inputs, transformation, provenance and reporting outputs. I use these artifacts to demonstrate validation before a dashboard is published.",
        "The workflow is raw file -> schema and identity checks -> quality report -> approved remediation -> rerun -> versioned clean extract -> reporting. Raw data remains unmodified; the rule version, extract ID and report become the audit trail."
      ]
    },
    {
      "heading": "Worked example and validation method",
      "paragraphs": [
        "Suppose a fictitious export contains ten records, two missing required responses and one repeated submission identifier. Completeness is eight of ten records, or 80%, when the specified field is required for all ten. Duplicate-row count is a separate metric; do not subtract it from completeness without a documented denominator rule.",
        "After remediation, validate again with the same rule version, and inspect whether legitimate records were incorrectly removed. A rule may detect a flag requiring human review, rather than proving a record is wrong."
      ],
      "code": {
        "language": "python",
        "caption": "Example: field completeness with a defined eligible denominator.",
        "snippet": "def completeness(rows, key):\n    eligible = [r for r in rows if r['eligible']]\n    if not eligible:\n        return None\n    present = sum(r.get(key) not in (None, '') for r in eligible)\n    return present, len(eligible), 100*present/len(eligible)"
      }
    },
    {
      "heading": "Track quality and resolution",
      "paragraphs": [
        "Record the number received, eligible, accepted, flagged, corrected, excluded and unresolved, with a source identifier and timestamps. Separate total flags from affected unique records. Review severity and spot-check masked evidence against authorized original records.",
        "Compare repeated weekly extracts with the same rules, but account for varying data collection volume or form versions. Track error rates, completeness, duplicate rate and reporting timeliness. Review false positives with field teams and preserve evidence of approved corrections."
      ]
    },
    {
      "heading": "Limits and next steps",
      "paragraphs": [
        "A synthetic fixture proves behavior for known examples, not completeness of all possible data defects. A real programme evaluation would require approved data access, consent and a sampling plan, a baseline and follow-up with comparable definitions.",
        "The next practical step is an independent review of rule accuracy and a matched-period evaluation of data correction time. Existing portfolio stories are not a substitute for the underlying verified dataset and calculation record."
      ]
    }
  ]
},

  {
    slug: "idempotent-field-pipelines",
    title: "Ingest Twice, Worry Once: Idempotent Field-Data Pipelines",
    date: "2026-09-17",
    readingMinutes: 5,
    tags: ["Pipelines", "PostgreSQL", "M&E"],
    excerpt:
      "Field networks retry and links drop mid-upload. Design ingestion so that running it twice changes nothing - the pattern that keeps donor numbers honest.",
    sections: [
      {
        heading: "The problem: field networks retry",
        paragraphs: [
          "Most data-for-development pipelines start with a simple INSERT: a submission arrives, we store it, we move on. That works until the network fails halfway through an upload. The collector on the phone does exactly what it should - it retries - and suddenly the same household survey exists twice in the database. Totals inflate, donor reports disagree with each other, and nobody can say which number is real.",
          "The fix is a design rule I now apply to every ingestion pipeline, including the climate and food-security platform (GCF-SIP): the same input can arrive any number of times, and the stored result is always the same. Engineers call this idempotency. It sounds abstract, but in practice it is three habits: a deterministic key, an upsert instead of an insert, and a raw payload you never mutate.",
        ],
      },
      {
        heading: "Challenge 1: duplicate submissions from retries",
        paragraphs: [
          "The first fix attempt was a naive duplicate check: does a row with this enumerator and timestamp exist? That broke the moment two legitimate submissions shared a timestamp, and it missed retries where the collector app re-sent a batch with a new connection ID. The lesson: the duplicate key must come from the content of the submission, not from connection metadata.",
          "What worked: build a deterministic submission key from things that are true about the data itself - form version, enumerator ID, submission timestamp and a hash of the answers. Then let the database enforce uniqueness. A plain INSERT becomes an upsert that does nothing when the key already exists, so retries are simply absorbed.",
        ],
        code: {
          language: "sql",
          caption: "Idempotent ingest: retries with the same key are absorbed, not duplicated.",
          snippet:
            "INSERT INTO survey_submissions (submission_key, form_version, enumerator_id, collected_at, answers)\nVALUES ($1, $2, $3, $4, $5)\nON CONFLICT (submission_key) DO NOTHING;\n\n-- submission_key is computed by the pipeline:\n-- sha256(form_version || enumerator_id || collected_at || canonical_json(answers))\n-- Same data resent ten times still produces exactly one row.",
        },
      },
      {
        heading: "Challenge 2: forms evolve, histories must not",
        paragraphs: [
          "Field forms change. A question gets reworded, a choice list gains an option, and suddenly this month's submissions have a different shape from last month's. My first version transformed submissions on arrival, which meant a transformation bug silently corrupted data that could never be re-processed.",
          "The solution is a staging layer. Submissions land exactly as received - full answer payload, form version, received timestamp - and nothing ever updates that row. A single documented transformation step (not ten spreadsheets, not analyst edits) moves clean data into the reporting model. When the transformation logic improves, we replay history from staging and every old number can be re-derived.",
        ],
        code: {
          language: "sql",
          caption: "Staging keeps the raw truth; the reporting model is always rebuildable.",
          snippet:
            "CREATE TABLE staging_submissions (\n  id             bigserial PRIMARY KEY,\n  submission_key text UNIQUE NOT NULL,      -- deterministic, from content\n  form_version   text NOT NULL,             -- shape of the payload\n  payload        jsonb NOT NULL,            -- exact answers, untouched\n  received_at    timestamptz NOT NULL DEFAULT now()\n);\n\n-- The only write is INSERT. Corrections happen downstream:\n-- fix the transformation, replay staging, reporting model is rebuilt.",
        },
      },
      {
        heading: "Best practices that keep it boring",
        paragraphs: [
          "Idempotency pays off only if you can prove it ran. Every ingestion run writes a small manifest: run ID, source, rows received, rows accepted, rows skipped as duplicates. If the numbers disagree with expectations, the pipeline stops instead of shipping a wrong dashboard.",
          "Three habits make this maintenance-free. Validate at the form, not the dashboard - a required field constraint at capture is ten times cheaper than a cleaning script. Alert on deltas - a sudden 40% duplicate rate means a collector app is stuck in a retry loop. And rehearse replays - re-running a week of staging data into a scratch schema takes minutes and proves the whole chain still works.",
        ],
      },
    ],
  },
  {
    slug: "cache-the-expensive-parts-rag",
    title: "Cache the Expensive Parts: Making RAG Fast and Cheap",
    date: "2026-09-03",
    readingMinutes: 5,
    tags: ["RAG", "LangChain", "AWS Lambda"],
    excerpt:
      "Every RAG query pays for embeddings, retrieval and generation. The caching order that cut repeat-question cost hard on the SDG 11 evidence system.",
    sections: [
      {
        heading: "Where the money actually goes",
        paragraphs: [
          "The SDG Knowledge Retrieval System answers policy questions over hundreds of UN-Habitat SDG 11 documents. Every single question pays three costs: an embedding call to turn the question into a vector, a vector search to pull candidate passages, and an LLM call (Llama 3.1) to compose the cited answer. The first two are small. The generation call is where latency and money live.",
          "When we watched real usage, a pattern appeared: people ask the same questions in slightly different words. \"Which documents define affordable housing targets?\" and \"What is the official definition of affordable housing?\" deserve the same answer. Treating every rewording as a brand-new question was burning budget for nothing.",
        ],
      },
      {
        heading: "Challenge 1: repeat questions burn tokens",
        paragraphs: [
          "The fix is a two-level cache in front of the pipeline. Level one: normalize the question (lowercase, strip punctuation, collapse whitespace) and hash it together with the model name. If that exact normalized question was answered recently, return the cached answer with its citations, untouched. Level two: cache the embedding vectors themselves, keyed by content hash, so even a cache miss on answers still skips the embedding API.",
          "On AWS Lambda this matters twice over, because a cold start that also calls an embedding API is the slowest path in the whole system. After this change, roughly a third of pilot-team questions never reached generation at all - and answer quality did not move, because a cached answer is the same answer.",
        ],
        code: {
          language: "python",
          caption: "Check the cheap caches before paying for generation.",
          snippet:
            "import hashlib, json\n\ndef cache_key(question: str, model: str) -> str:\n    normalized = \" \".join(question.lower().split())\n    normalized = normalized.replace(\"?\", \"\").replace(\",\", \"\")\n    raw = f\"{model}:{normalized}\"\n    return hashlib.sha256(raw.encode()).hexdigest()\n\ndef answer(question: str, model: str):\n    key = cache_key(question, model)\n    hit = cache_get(key)\n    if hit:\n        return hit  # same answer, same citations, zero token cost\n    result = rag_pipeline(question, model)\n    cache_put(key, result, ttl_hours=24)\n    return result",
        },
      },
      {
        heading: "Challenge 2: the corpus repeats itself",
        paragraphs: [
          "Policy corpora are repetitive: the same target text appears in a strategy brief, an indicator sheet and an annex. Near-duplicate chunks waste two things - retrieval returns three copies of one idea and pushes out diverse passages, and generation reads the same sentence three times and cites it three times.",
          "At ingest time I now collapse near-duplicates: embed every chunk once, compare cosine similarity inside each document section, and when two chunks are almost identical, keep the one with better metadata (section title, document date) and drop the other. The retrieval index gets smaller, searches get faster, and answers cite different sources instead of one source three ways.",
        ],
        code: {
          language: "python",
          caption: "Collapse near-duplicate chunks at ingest, keep the best-labeled one.",
          snippet:
            "def dedupe_chunks(chunks, threshold=0.96):\n    kept = []\n    for chunk in sorted(chunks, key=lambda c: -c.metadata_score):\n        if all(cosine(chunk.embedding, k.embedding) < threshold for k in kept):\n            kept.append(chunk)\n    return kept\n\n# metadata_score prefers chunks with section titles, dates and\n# table content - so the survivor is the most citable copy.",
        },
      },
      {
        heading: "Optimization tips that survived production",
        paragraphs: [
          "Caching a RAG answer is only safe if the cache respects the citation layer. Whatever is cached must carry the full source pointers, so a cached hit is verifiable exactly like a fresh answer - for a development-sector audience, an answer you cannot verify is worth nothing. Invalidate on corpus re-index: new documents in means yesterday's cached answers may be stale.",
          "Measure the hit rate, not just the bill. Log every cache miss with its normalized question and, once a month, turn the top missed questions into a golden test set. That set now doubles as the regression suite for chunking and prompt changes - which is how the system got faster and more trustworthy at the same time.",
        ],
      },
    ],
  },
  {
    slug: "inventory-ledger-cannot-lie",
    title: "An Inventory Ledger That Cannot Lie",
    date: "2026-08-28",
    readingMinutes: 5,
    tags: ["PostgreSQL", "Data Modeling", "Blockchain"],
    excerpt:
      "Mutable stock tables quietly drift. Append-only movement ledgers with computed balances and hard constraints keep reconciliation fast and audits boring.",
    sections: [
      {
        heading: "Why the stock table always disagrees with reality",
        paragraphs: [
          "The classic inventory schema is a products table with a quantity column. Every sale runs UPDATE products SET quantity = quantity - 1. It works in the demo, then drifts: two clerks edit at the same moment, a correction is typed directly into the row, a sync job double-applies, and the number in the database stops matching the shelf. Nobody can explain when it diverged, because the edit history does not exist.",
          "The Blockchain Inventory System takes the strong version of the fix - every stock event is an immutable transaction on an Ethereum ledger, and PostgreSQL is only the reporting layer. But the general lesson works with or without a chain: model inventory as events, not state. You never UPDATE a quantity. You INSERT a movement, and the balance is a consequence.",
        ],
      },
      {
        heading: "Challenge 1: concurrent edits make balances drift",
        paragraphs: [
          "With a mutable quantity column, the database cannot tell a legitimate adjustment from a bug - both are just an UPDATE. The ledger version removes that ambiguity. Stock movements are append-only rows: every RECEIVING, DISPATCH and ADJUSTMENT is a new record with the actor, the reference document and a timestamp. The balance for any SKU is not stored, it is computed - the sum of everything that ever happened to it.",
          "The last line of defense is a database constraint, not application code. Application layers get rewritten, hot-patched and bypassed; CHECK constraints do not forget. If a movement would ever drive a computed balance negative, the database refuses the insert no matter which service sent it.",
        ],
        code: {
          language: "sql",
          caption: "Append-only movements; balances are derived, never stored.",
          snippet:
            "CREATE TABLE stock_movements (\n  id          bigserial PRIMARY KEY,\n  sku         text NOT NULL,\n  qty         int  NOT NULL CHECK (qty <> 0),\n  kind        text NOT NULL CHECK (kind IN ('RECEIVE','DISPATCH','ADJUST')),\n  actor       text NOT NULL,\n  ref_doc     text NOT NULL,           -- GRN, invoice, tx id...\n  created_at  timestamptz NOT NULL DEFAULT now()\n);\n\n-- Balance for a SKU is always a query, never a column:\nSELECT sku,\n       SUM(CASE WHEN kind IN ('RECEIVE','ADJUST') THEN qty\n                ELSE -qty END) AS on_hand\nFROM stock_movements WHERE sku = $1 GROUP BY sku;",
        },
      },
      {
        heading: "Challenge 2: proving the trail to an auditor",
        paragraphs: [
          "Before this system, an audit meant walking back through who-edited-what, and usually ending at \"we are not sure\". With an append-only ledger, the audit trail is the data. Every movement carries its reference document - supplier GRN, sales invoice, and for high-value events the on-chain transaction ID that anchors it to the Ethereum ledger. Tamper evidence stops being a promise and becomes a property: rewriting history would require rewriting every subsequent record, which the chain makes evident.",
          "Reconciliation stopped being an archaeology project. The nightly job recomputes balances from movements, compares them against what the ops console shows, and reports any SKU where the two disagree. In practice the audit question changed from \"can we trust this number?\" to \"which document is this number built from?\" - and the answer is one query away. That discipline is what moved stock reconciliation to roughly 40% faster for the pilot.",
        ],
      },
      {
        heading: "Best practices",
        paragraphs: [
          "You do not need a blockchain to run this pattern - a well-constrained ledger table delivers immutability, derived balances and full audit trails on its own. What the chain adds is third-party verifiability: an auditor can confirm no one with database access rewrote history. Decide based on who needs to trust the data, not on fashion.",
          "If you adopt the pattern: index (sku, created_at) because every balance and reconciliation query walks it; keep ADJUST movements rare and reason-coded, because an adjustment storm means something upstream is lying; and never expose an UPDATE path on the ledger table - not to admins, not in an emergency. The whole design is worth exactly as much as its inability to be quietly edited.",
        ],
      },
    ],
  },
  {
    slug: "postgres-ha-500k-daily",
    title: "Running Tier 3 PostgreSQL HA for 500K+ Daily Transactions",
    date: "2026-08-18",
    readingMinutes: 4,
    tags: ["PostgreSQL", "HA", "DevOps"],
    excerpt:
      "Streaming replication, TLS everywhere and a rehearsed failover runbook - the checklist I use to keep merchant-facing databases at 99.9% uptime.",
    sections: [
      {
        heading: "Why HA is a design decision, not a product",
        paragraphs: [
          "Most outages I have been called into were not caused by the database engine - they were caused by a single-node design that was never asked the hard questions. Before writing a line of application code, I now agree on three numbers with the client: recovery point objective (how much data can we lose), recovery time objective (how long can we be down), and the maintenance window they can actually live with.",
          "For a retail group processing 500,000+ transactions a day, those numbers translated into a Tier 3 setup: a primary, at least one streaming replica in a second availability zone, and an application tier that connects through a health-aware proxy rather than hard-coded hosts.",
        ],
      },
      {
        heading: "The boring things that prevent the loud incidents",
        paragraphs: [
          "TLS on every hop, including replica traffic. pg_hba rules reviewed as code, not clicked together in a console. Backups that are restored - verified monthly, not assumed. WAL archiving shipped off-host so a corrupted primary does not take the backups with it.",
          "The other half is observability. Replication lag, connection saturation, cache hit ratio and long-running transactions go onto the same dashboard the operations team already watches. An alert nobody sees is the same as no alert.",
        ],
      },
      {
        heading: "Failover is a rehearsal, not an improvisation",
        paragraphs: [
          "We run failover drills quarterly. The first drill always exposes the same surprises: apps holding pooled connections to a dead primary, monitoring that keeps paging the wrong channel, and runbooks that say \"promote the replica\" without saying who is allowed to press the button.",
          "After each drill the runbook gets shorter and the recovery gets faster. Uptime is not a feature you ship once - it is a muscle you keep training.",
        ],
      },
    ],
  },
  {
    slug: "rag-for-sdg-evidence",
    title: "Building a RAG System for UN-Habitat SDG 11 Evidence",
    date: "2026-07-02",
    readingMinutes: 5,
    tags: ["RAG", "LangChain", "Llama 3.1"],
    excerpt:
      "What worked when I turned a large SDG 11 document corpus into a cited-answer machine: chunking for policy text, enforcing citations, and deployment on AWS Lambda.",
    sections: [
      {
        heading: "The problem: hours lost to document archaeology",
        paragraphs: [
          "SDG 11 (sustainable cities) guidance lives in hundreds of reports, indicator sheets and policy briefs. Analysts told me they regularly lost an hour or more tracking down the source of a single figure. Keyword search fails here because the vocabulary of the question rarely matches the vocabulary of the source document.",
          "Retrieval-augmented generation fits this shape of problem: retrieve the few passages that actually matter, then let an LLM compose an answer grounded in them.",
        ],
      },
      {
        heading: "Chunking for policy text is not chunking for chat logs",
        paragraphs: [
          "Policy documents argue in long, structured arcs. Cutting on fixed token counts shredded tables and broke cross-references between indicators. What finally worked: split on document structure first (sections, annexes, tables kept whole), then on token budget, with generous overlap and section titles carried into every chunk's metadata.",
          "That metadata earns its keep twice - it improves retrieval recall, and it makes the citation layer possible.",
        ],
      },
      {
        heading: "No citation, no answer",
        paragraphs: [
          "The system refuses to answer unless retrieval confidence clears a threshold, and every generated sentence carries a pointer to its source passage. For a development-sector audience this is the difference between a toy and a tool: analysts can verify in seconds, which is exactly what made adoption happen.",
          "Serving runs on AWS Lambda behind a REST API, with encryption aligned to GDPR expectations for the document store. Net result measured with the pilot team: roughly 40% faster retrieval of policy evidence, and a lot fewer \"where did this number come from?\" threads.",
        ],
      },
    ],
  },
  {
    slug: "odk-to-donor-dashboard",
    title: "From ODK Forms to Donor Dashboards: an M&E Pipeline That Survives the Field",
    date: "2026-05-27",
    readingMinutes: 4,
    tags: ["M&E", "KoboToolbox", "Power BI"],
    excerpt:
      "Four thematic pillars, PEPFAR-funded reporting deadlines and patchy field connectivity - the data pipeline design decisions that kept numbers trustworthy.",
    sections: [
      {
        heading: "Design for the field first",
        paragraphs: [
          "Digital data collection fails in the field before it fails in the cloud. Forms are versioned like code, every revision is backwards-compatible with in-flight submissions, and enumerators can export and re-import when connectivity drops. Once that discipline exists in ODK/KoboToolbox, everything downstream gets easier.",
          "Validation happens at the form level - constraints, skip logic and required fields - because fixing nonsense at the point of capture is ten times cheaper than cleaning it in a dashboard.",
        ],
      },
      {
        heading: "One transformation layer, not ten spreadsheets",
        paragraphs: [
          "Submissions flow into a staging store, then through a single, documented transformation step into the reporting model that Power BI reads. The discipline that matters: no analyst-ever-edited copies. When a donor asks how a number was produced, the answer is a pipeline, not a person's memory.",
          "For the SSK programme across four thematic pillars, that meant milestone indicators refresh automatically instead of via a fortnightly spreadsheet merge - and the field teams I trained now trust the dashboard enough to argue with it, which is exactly the point.",
        ],
      },
      {
        heading: "Accuracy is a training outcome",
        paragraphs: [
          "Tooling aside, the measurable gain came from training field teams on digital reporting discipline - data accuracy rose by about 30% once enumerators understood how their entries became reports. People maintain data quality; pipelines just preserve it.",
        ],
      },
    ],
  },
];

export function getNote(slug: string): Note | undefined {
  return notes.find((n) => n.slug === slug);
}

export function formatDateLong(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}
