# Prior-Work Snapshot

- **Snapshot Date:** 2026-12-13
- **Competition Track:** Track A — Speed-to-MVP Sprint (48-Hour Hackathon)
- **Repository Baseline:** https://github.com/erazzh/internship-tracker (`main` branch, baseline commit `2c8b56a` — `chore: initial repository baseline setup`)

## Work Completed Prior to Sprint Start
1. **Problem Discovery Notes (`/docs/research-notes.md`):** Summarized recurring internship-tracking pain points among undergraduate students (scattered trackers, missed OA deadlines, lack of funnel visibility).
2. **Initial Data Schema (`/docs/data-model-draft.md`):** Defined the JSON object structure for internship applications and selected browser `localStorage` (`internship_tracker_apps_v1`) as the v1 storage layer.
3. **Tech Stack & Tooling Selection:** Chose zero-dependency Vanilla HTML5, CSS3, and JavaScript for rapid 48-hour delivery, GitHub Pages for live demo hosting, and GitHub Projects + Issues for end-to-end traceability.
4. **Baseline Repository Setup:** Initialized directory layout (`docs/`, `src/`, `tests/`), `.gitignore`, starter `README.md`, and `.github/pull_request_template.md`.

## Initial Risks at Kickoff
1. **Tight 48-Hour Window (Solo Delivery):** All planning, coding, documentation, and testing are executed by one contributor; mitigated by strict 6-hour scope freeze and minimal 3-feature MVP.
2. **Scope Creep:** Temptation to add extra UI animations, charts, or backend storage mid-sprint; mitigated by locking `MVP.md` and enforcing WIP limits on the task board.
3. **Single-Reviewer Blind Spots:** Working solo eliminates peer code review; mitigated by enforcing branch protection (PR-only merges into `main`) paired with a mandatory Self-Review & QA checklist on every Pull Request.