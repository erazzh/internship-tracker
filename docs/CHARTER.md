# Project Charter — Internship Application Tracker

**Track:** Track A — Speed-to-MVP Sprint (48-Hour Hackathon)  
**Kickoff Date:** 2026-12-13  
**Target Delivery:** 2026-12-15  
**Scope Freeze Deadline:** 2026-12-14 03:40 (+05) — 6 hours after kickoff

---

## 1. Problem Statement
University students applying for technical internships routinely lose track of submitted applications, online assessment deadlines, and interview stages because they rely on scattered spreadsheets, browser bookmarks, and personal chat notes without a unified status view.

## 2. Stakeholders

| Stakeholder | Role / Interest | Influence | Engagement Strategy |
| --- | --- | --- | --- |
| Instructor / Product Owner | Evaluates CLO1/CLO3 alignment, Track A discipline, MVP quality, and governance traceability | High | Live demo, repository & task board audit, defense Q&A |
| Solo Developer & Project Lead (Yeraly Zhumagul) | Owns chartering, scope freeze, implementation, self-review PR governance, and QA verification | High | Structured sprint checkpoints, PR self-review checklists, board updates |
| Target End User (University Student / Internship Applicant) | Needs a fast, zero-setup tool to log applications, update stages, and spot upcoming deadlines | Medium | End-to-end usability walkthrough against core MVP scenarios |

## 3. Objectives
- **Academic Objective:** Demonstrate practical competency in project initiation, strict MVP scoping, repository/board governance, baseline traceability, and verified delivery aligned with CLO1 and CLO3 under Track A 48-hour sprint constraints.
- **Product Objective:** Ship a working, client-side web prototype (`HTML/CSS/JS` + `localStorage`) enabling users to create/manage internship application cards, track hiring stage counters, and search/filter applications by status and deadline.

## 4. Scope (In-Scope vs. Out-of-Scope)

### In-Scope (Included in Project & v1 MVP)
- Adding, editing status, and deleting internship application cards (company, role, posting link, deadline, status).
- Five-stage status workflow (`Applied`, `Test / OA`, `Interview`, `Offer`, `Rejected`) with automatic stage summary counters.
- Search by company/role, filtering by status, and sorting by nearest deadline.
- Client-side persistence using browser `localStorage`.
- Complete governance documentation (`README.md`, `docs/CHARTER.md`, `docs/MVP.md`, `docs/PRIOR_WORK.md`, `docs/RESPONSIBILITIES.md`), protected `main` branch, PR workflow, and configured GitHub Projects board.

### Out-of-Scope (Excluded from v1)
- Automated job-board scraping (LinkedIn, HeadHunter, Indeed).
- Email, Telegram, or push deadline notifications.
- User authentication, cloud database synchronization, and multi-device accounts.
- Built-in resume/CV builder or AI cover-letter generation.

## 5. Success Criteria
1. **Charter & Scope Freeze Compliance:** All 5 Charter sections and `MVP.md` are finalized within the first 6 hours of the sprint with zero unplanned features added afterward.
2. **Workspace & Governance Readiness:** Repository has protected `main` branch (zero direct pushes post-baseline), PR template, configured GitHub Projects board with WIP limits and CLO tags, and 100% issue-to-PR traceability.
3. **Functional MVP Verification:** 100% of `Must Have` MVP tickets (`MVP-1` to `MVP-4`) reach `Done` via reviewed PRs, and all core user flows (create, update status, filter/search, reload persistence, delete) pass manual QA without blocking defects.
4. **Baseline Integrity:** `docs/PRIOR_WORK.md` accurately records the kickoff date, repository URL, baseline commit hash (`2c8b56a`), pre-sprint artifacts, and initial risks.