# Internship Application Tracker

A lightweight, zero-dependency web application for university students to track internship applications, hiring pipeline stages, and upcoming OA/interview deadlines.

Built under **Track A: Speed-to-MVP Sprint (48-Hour Hackathon)** in **Solo Execution Mode** to demonstrate CLO1 (Project Planning & Chartering) and CLO3 (Collaboration, Tooling & Execution Governance).

---

## Live Demo & Workspace Links
- **Live Demo (GitHub Pages):** https://erazzh.github.io/internship-tracker/src/
- **Repository:** https://github.com/erazzh/internship-tracker
- **Task Board (GitHub Projects):** https://github.com/erazzh/internship-tracker/projects
- **Baseline Commit (`main`):** `2c8b56a` (`2026-12-13 21:40 +05`)

---

## Key Features (v1 Agreed MVP)
- **Application CRUD (`MVP-1`):** Add applications with validation (Company, Role, optional Job Link, Deadline, Status) and delete entries cleanly.
- **Stage Workflow & Persistence (`MVP-2`):** Switch between 5 stages (`Applied`, `Test / OA`, `Interview`, `Offer`, `Rejected`) with live summary counters and automatic `localStorage` persistence.
- **Search, Filter & Sort (`MVP-3`):** Live case-insensitive search by company/role, status filtering with one-click reset, and sorting by newest or nearest deadline.

---

## Project Governance & Documentation (`CLO1` & `CLO3`)

| Artifact | Purpose | CLO |
| --- | --- | --- |
| [`docs/CHARTER.md`](docs/CHARTER.md) | Problem statement, stakeholders, objectives, in/out-of-scope, measurable success criteria | CLO1 |
| [`docs/MVP.md`](docs/MVP.md) | Prioritized Must-Have backlog with Definition of Done and v2 deferral rationale | CLO1 |
| [`docs/PRIOR_WORK.md`](docs/PRIOR_WORK.md) | Kickoff baseline snapshot (`2c8b56a`), pre-sprint artifacts, and initial risks | CLO3 |
| [`docs/RESPONSIBILITIES.md`](docs/RESPONSIBILITIES.md) | Solo Execution Mode functional ownership matrix (RACI) and self-review protocol | CLO1, CLO3 |
| [`docs/research-notes.md`](docs/research-notes.md) | Pre-kickoff student internship-tracking pain points | CLO1 |
| [`docs/data-model-draft.md`](docs/data-model-draft.md) | Baseline JSON schema for `localStorage` | CLO3 |
| [`tests/qa-checklist.md`](tests/qa-checklist.md) | End-to-end manual QA verification report (10/10 passing, 0 blockers) | CLO3 |

---

## Repository Structure

```text
internship-tracker/
├── .github/
│   └── pull_request_template.md   # Mandatory linked-issue & self-review QA checklist
├── docs/
│   ├── CHARTER.md
│   ├── MVP.md
│   ├── PRIOR_WORK.md
│   ├── RESPONSIBILITIES.md
│   ├── research-notes.md
│   └── data-model-draft.md
├── src/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── tests/
│   └── qa-checklist.md
└── README.md
```

---

## Workflow & Governance Highlights
- **Protected `main` Branch:** Zero direct pushes post-baseline (`2c8b56a`); deletions and force pushes blocked via GitHub Branch Ruleset.
- **100% Traceability:** Every deliverable moved from `CHARTER`/`MVP` → GitHub Issue (`#1`–`#5`) → isolated feature/docs branch → Pull Request with `Closes #<id>` and completed Self-Review checklist → auto-moved to `Done`.
- **6-Hour Scope Freeze:** Charter and MVP locked within 2 hours of kickoff (`2026-12-13 23:25 +05`); zero scope creep added during implementation.

---

## Running Locally
No build tools or dependencies required:
1. Clone the repository:
   ```bash
   git clone [https://github.com/erazzh/internship-tracker.git](https://github.com/erazzh/internship-tracker.git)
   ```
2. Open `src/index.html` directly in any modern browser.