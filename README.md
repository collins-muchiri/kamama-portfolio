# Kamama Portfolio: AI & Data Systems Engineering

*A portfolio of data engineering, M&E / MEAL information systems and applied AI prototypes for public service, humanitarian operations and business; Next.js 16.*

![category](https://img.shields.io/badge/category-web-platform-EC4899?style=flat-square) ![language](https://img.shields.io/badge/language-TypeScript-2563EB?style=flat-square) ![maintenance](https://img.shields.io/badge/maintenance-active-16A34A?style=flat-square) ![repo](https://img.shields.io/badge/repo-kamama--portfolio-111827?style=flat-square)

---

> **Muchiri Collins Kamama** · AI & Data Systems Engineer · Data Engineering · M&E / MEAL Data Systems · Applied AI
> Nairobi, Kenya (UTC+3): available for full-time and part-time local, hybrid and eligible remote employment.

Portfolio for **Kamama Consulting Solutions**: applied data science, digital products,
humanitarian and public-sector technology, and open learning curricula for the UN system,
NGOs, government and enterprise across East Africa.

**Contact:** [muchiri.collin@aol.com](mailto:muchiri.collin@aol.com) (Founder) ·
[kamamamuchiri@yahoo.com](mailto:kamamamuchiri@yahoo.com) · +254 700 845 084

## 2027 employment and client journeys

- [Employer enquiries](https://kamama-portfolio.vercel.app/?tab=contact&topic=Employment%20opportunity): role, location and next steps; budget optional.
- [Business services](https://kamama-portfolio.vercel.app/?tab=services): five scoped service packages, indicative KES setup and monthly support estimates, and discovery enquiry.
- [SME Toolkit public demo](https://collins-muchiri.github.io/kamama-sme-business-automation-toolkit/): fictional data. Version 0.3.0 is a local pilot candidate, not certified fiscal software or a hosted private app.
- Public CV: `public/resume/Collins_Kamama_Public_Resume_2027.pdf`. Existing CVs are retained; referee contacts available only on request.

## Research and evidence notes

- [SME workflow case study](https://kamama-portfolio.vercel.app/?tab=notes&n=sme-automation-from-process-to-evidence): problem, method, reproducible sample results and limits.
- [Measuring automation impact](https://kamama-portfolio.vercel.app/?tab=notes&n=measuring-sme-automation-impact): baseline, indicator definitions and pilot evaluation.
- [Data quality research design](https://kamama-portfolio.vercel.app/?tab=notes&n=data-quality-evidence-before-donor-reporting): field data, validation, remediation and evidence.
- Each new note links sources and labels its evidence status. Historical reported metrics are explicitly distinguished from independently verified outcomes.

## Technical stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript 5 |
| UI | Tailwind CSS 4 · shadcn/ui (New York) · framer-motion · lucide-react |
| Data | Prisma ORM + SQLite (`ContactMessage`, `ReleaseLog`) |
| Deploy | Vercel (connected to GitHub: auto-deploy on push) |

## Views

- **Home**: hero bento, architecture philosophy (Trust & Ingestion → Intelligence →
  Decision & Action → Deployment & Ops), trust bar, skills bento, featured systems and five open learning platforms.
- **Work**: selected engineering systems, five learning platforms, live GitHub stats and solution-cluster filters.
- **About**: career timeline, education, certifications, references.
- **Contact**: qualifying form (project type + budget) + direct lines. Founder email first.

## Learning Platforms

Five open, project-led curricula maintained alongside the engineering portfolio.

| Academy | Scope | Course site | Decision-first notes |
|---|---|---|---|
| Kamama Data Analysis Academy | 24 units · Python + R | [Open](https://collins-muchiri.github.io/kamama-data-analysis-academy/) | [Notes](https://github.com/collins-muchiri/kamama-data-analysis-academy/blob/main/curriculum/DECISION_FIRST_NOTES.md) |
| AI and ML Course Complete | 27 units · 4 levels | [Open](https://collins-muchiri.github.io/ai-ml-course-complete/) | [Notes](https://github.com/collins-muchiri/ai-ml-course-complete/blob/main/DECISION_FIRST_NOTES.md) |
| Kamama 2026 R Data Science | 41 modules · 9 stages | [Open](https://collins-muchiri.github.io/Kamama_2026_R_Data_Science_Course/) | [Notes](https://github.com/collins-muchiri/Kamama_2026_R_Data_Science_Course/blob/main/docs/DECISION_FIRST_NOTES.md) |
| Power Platform Academy | 14 modules · Power Apps + Power Automate | [Open](https://collins-muchiri.github.io/power-platform-academy/) | [Notes](https://github.com/collins-muchiri/power-platform-academy/blob/main/docs/DECISION_FIRST_NOTES.md) |
| Humanitarian MEAL Boot Camp | 15 modules · 60 lessons · 20-day intensive + 24-chapter Mastery | [Open](https://collins-muchiri.github.io/humanitarian-meal-bootcamp/) | [Notes](https://collins-muchiri.github.io/humanitarian-meal-bootcamp/decision-first-notes.html) |

Every note begins with an observable learner action, starts from a course artefact, explains the decision in plain language, identifies a common wrong intuition and provides optional formalism for advanced learners.

## APIs

| Route | Method | Purpose |
|---|---|---|
| `/api/contact` | POST | zod-validated lead capture → Prisma → email notification + visitor auto-reply |
| `/api/admin/leads` | GET/PATCH/DELETE | Key-gated lead inbox (`x-admin-key` header, rate-limited) |
| `/api/github/repos` | GET | Live star/fork/push stats for featured repos (10-min cache) |
| `/api/releases` | GET | GitHub Releases feed powering the footer changelog |

## Email sending (contact form)

Every accepted lead triggers two emails automatically:

1. **Founder notification**: full lead details (name, email, organization, project
   type, budget, message) sent to `MAIL_TO` (defaults to the founder inbox) with
   `Reply-To` set to the visitor, so replying goes straight to the lead.
2. **Visitor auto-reply**: branded acknowledgment with a copy of the submitted
   message and a 24-hour response expectation.

Transport is chosen automatically from environment variables (see `.env.example`):

| Transport | When | Setup |
|---|---|---|
| Resend | `RESEND_API_KEY` set | Create a free API key at resend.com: recommended on Vercel, zero dependencies |
| Log | `MAIL_TRANSPORT=log` | Local QA: renders the full email into the server log |
| None | nothing configured | Leads are still stored; emails are skipped gracefully |

> SMTP (Gmail app password, Zoho, Mailgun) via nodemailer was evaluated but
> deliberately left out: the extra dependency broke the Vercel install step.
> Resend's free tier (100 emails/day) covers the contact funnel; set
> `RESEND_API_KEY` and optionally `MAIL_FROM` once a domain is verified.

All user input is HTML-escaped before it enters email markup, and mail failures
never fail an accepted lead (the response reports `emailed: true/false`).

## Security

- **HTTPS**: automatic on Vercel; HSTS is preloaded via response headers
  (`max-age=63072000; includeSubDomains; preload`).
- **Headers**: Content-Security-Policy (self-only scripts, no framing),
  `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
  `Permissions-Policy` (camera/mic/geo off), `poweredByHeader` disabled.
- **Input validation**: every API body is zod-validated server-side; field
  lengths, enum whitelist and email format enforced.
- **Abuse protection**: per-IP sliding-window rate limits (contact: 5 per 10 min,
  admin: 40 per 10 min) plus honeypot + submit-timing bot traps.
- **Secrets**: all credentials live in server-side env vars only, never shipped
  to the client bundle and never committed (`.env*` is gitignored).
- **Admin inbox**: gated by the `ADMIN_KEY` header check, never authorized when
  unset; the key is compared server-side only.
- **Email safety**: user input is HTML-escaped in all outbound mail templates.

## Release management (logged + tagged)

Every update is **committed, tagged and released** on GitHub:

```bash
# patch (default) | minor | major
bash scripts/release.sh patch "one-line summary of the update"
```

The script: bumps version → updates CHANGELOG.md check → commit → annotated tag
`vX.Y.Z` → push `main` + tag → GitHub Release (notes from CHANGELOG) → `ReleaseLog`
row. The site footer reads releases live via `/api/releases`.

Manual flow: commit → `git tag -a v1.0.1 -m "..."` → push → create Release from tag.

## Local development

```bash
bun install
cp .env.example .env.local   # optional: enables live GitHub stats server-side
bun run db:push
bun run dev                  # http://localhost:3000
```

Environment variables (never committed):

- `DATABASE_URL`: SQLite file path (required)
- `GITHUB_TOKEN`: GitHub PAT (optional; powers live repo stats + releases feed)
- `ADMIN_KEY`: admin inbox key (optional; enables the leads API)
- `RESEND_API_KEY`: email transport (optional; see Email section)
- `MAIL_FROM`, `MAIL_TO`: sender identity and founder notification inbox

## License

© 2026 Collins Kamama · Kamama Consulting Solutions. All rights reserved.

## Flagship research case studies (January 2027)

- [Responsible Data Quality Engine: preventing invalid field-data releases](https://kamama-portfolio.vercel.app/?tab=notes&n=responsible-data-quality-engine-evidence) ([source evidence](https://github.com/collins-muchiri/responsible-dq-engine/blob/main/docs/EVIDENCE_CASE_STUDY.md)): Executed actual engine on synthetic fixtures (v0.1.0).
- [East Africa SDG pipeline: when year-on-year change is misleading](https://kamama-portfolio.vercel.app/?tab=notes&n=sdg-east-africa-pipeline-validation) ([source evidence](https://github.com/collins-muchiri/un-sdg-east-africa-insights-pipeline/blob/main/docs/EVIDENCE_CASE_STUDY.md)): Executed actual feature code with synthetic indicator values; limitations reproduced.
- [Mbumah Hardware POS and ERP: reconciling stock and sales](https://kamama-portfolio.vercel.app/?tab=notes&n=mbumah-pos-inventory-reconciliation) ([source evidence](https://github.com/collins-muchiri/mbumah-hardware-pos/blob/main/docs/EVIDENCE_CASE_STUDY.md)): Executed standalone SQLite business-invariant reference; POS integration not validated.
- [Humanitarian MEAL: from raw submissions to accountable indicators](https://kamama-portfolio.vercel.app/?tab=notes&n=humanitarian-meal-data-evidence) ([source evidence](https://github.com/collins-muchiri/humanitarian-meal-bootcamp/blob/main/docs/EVIDENCE_CASE_STUDY.md)): Executed read-only analysis of committed synthetic Project TUMAINI training datasets.
- [SDG knowledge retrieval: establish a baseline before trusting semantic search](https://kamama-portfolio.vercel.app/?tab=notes&n=sdg-knowledge-retrieval-evaluation) ([source evidence](https://github.com/collins-muchiri/sdg-rag-system/blob/main/docs/EVIDENCE_CASE_STUDY.md)): Executed offline lexical baseline; live semantic retrieval and generation not evaluated.
- [Cloud data engineering: prove the ingestion contract before cloud deployment](https://kamama-portfolio.vercel.app/?tab=notes&n=cloud-data-platform-ingestion-evidence) ([source evidence](https://github.com/collins-muchiri/cloud-data-platform/blob/main/docs/EVIDENCE_CASE_STUDY.md)): Architecture scaffold with executed local ingestion reference; AWS resources not deployed.
