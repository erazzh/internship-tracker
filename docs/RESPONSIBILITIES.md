# Individual Responsibilities & Governance Matrix

**Execution Mode:** Solo Execution Mode — **Yeraly Zhumagul (`@erazzh`)**  
Because this project is executed individually, responsibilities are explicitly separated into four functional governance hats to maintain engineering rigor, auditability, and full CLO1/CLO3 coverage.

## Functional Ownership Matrix

| Functional Role (Hat) | Owner | Primary Area of Responsibility | Key Artifacts / Tasks | CLO |
| --- | --- | --- | --- | --- |
| Product & Project Lead | Yeraly Zhumagul (`@erazzh`) | Project Charter, scope boundaries, 6-hour scope freeze, MVP prioritization, ticket acceptance | `docs/CHARTER.md`, `docs/MVP.md`, backlog prioritization & final DoD sign-off | CLO1, CLO3 |
| Repo & Governance Owner | Yeraly Zhumagul (`@erazzh`) | Repository layout, baseline capture, branch protection, PR template, GitHub Projects workflow | `docs/PRIOR_WORK.md`, `.github/pull_request_template.md`, GitHub Projects board & CLO tags | CLO1, CLO3 |
| Core Frontend Developer | Yeraly Zhumagul (`@erazzh`) | Implementing UI layout, application CRUD, status workflow counters, search/filter logic, `localStorage` | `src/index.html`, `src/styles.css`, `src/app.js` across feature branches (`feat/*`) | CLO3 |
| QA & Release Manager | Yeraly Zhumagul (`@erazzh`) | Manual end-to-end MVP testing, defect verification, PR self-review checklists, deployment & final docs | `tests/qa-checklist.md`, final `README.md`, GitHub Pages live demo deployment | CLO1, CLO3 |

## RACI Summary & Solo Self-Review Protocol
- **Accountable (A) & Responsible (R):** Yeraly Zhumagul (`@erazzh`) across all four tracks.
- **Consulted (C) / Informed (I):** Course Instructor / Product Owner (consulted on rubric alignment; informed via live demo and repository artifacts).
- **Solo Governance Control:** Direct pushes to `main` are blocked after baseline commit `2c8b56a`. Every deliverable is developed in an isolated branch (`docs/*`, `feat/*`, `qa/*`), linked to a GitHub Issue (`Closes #<id>`), validated against the Self-Review & QA Checklist inside the Pull Request, and merged only after passing all checks.