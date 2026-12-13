# Agreed MVP — Internship Application Tracker

**Competition Track:** Track A — Speed-to-MVP Sprint (48-Hour Hackathon)  
**Scope Freeze Policy:** Locked before Hour 6 (`2026-12-14 03:40 +05`). No new features are permitted after scope freeze; newly discovered ideas are deferred to v2 to protect the 48-hour delivery window.

## Prioritized MVP Backlog

| ID | Feature / MVP Element | Priority | Definition of Done (DoD) |
| --- | --- | --- | --- |
| MVP-1 | Application CRUD (add & delete card with company, role, link, deadline, status) | Must Have | User can add a valid application, see it rendered immediately, and delete it without console errors |
| MVP-2 | Status workflow (`Applied`, `Test / OA`, `Interview`, `Offer`, `Rejected`), stage counters, and `localStorage` persistence | Must Have | Changing an application's status updates both the card badge and top summary counters; all records persist across page reloads |
| MVP-3 | Search by company/role, status filter, and deadline sorting | Must Have | Displayed list accurately updates in real time according to active search text, selected status filter, and nearest-deadline sort |
| MVP-4 | Repository & governance documentation (`README.md`, `CHARTER.md`, `MVP.md`, `PRIOR_WORK.md`, `RESPONSIBILITIES.md`, QA checklist) | Must Have | All docs are complete, structured, up to date, and linked to board tickets via PRs |
| MVP-5 | Job-board scraping, email/Telegram reminders, authentication, and cloud DB sync | Won't Have (v1) | Explicitly deferred to v2 to prevent scope creep and guarantee a tested, shippable v1 within 48 hours |

## Rationale for Deferring Out-of-Scope Features (MVP-5)
- **48-Hour Speed Constraint:** Implementing OAuth, backend APIs, cron-based email notifications, or third-party job scraping introduces external integration and security overhead that jeopardizes core delivery.
- **Core Value Validation First:** Browser `localStorage` with instant CRUD, status tracking, and filtering already solves the primary student pain point (losing track of applications and deadlines) with zero setup friction.