# Manual QA Verification Checklist — Internship Application Tracker (v1 MVP)

- **QA Date:** 2026-12-15
- **Tester:** Yeraly Zhumagul (`@erazzh`)
- **Environment:** Windows 11, Google Chrome (Desktop), Vanilla HTML/CSS/JS (`src/index.html`)
- **Storage Key Verified:** `localStorage["internship_tracker_apps_v1"]`

## End-to-End MVP Test Matrix

| Test ID | MVP Scope | Scenario & Steps | Expected Result | Status |
| --- | --- | --- | --- | --- |
| TC-01 | MVP-1 | Submit form with empty Company or Role | Submission blocked; inline error message shown; no card created | PASS |
| TC-02 | MVP-1 | Submit form with invalid URL (e.g., `example.com` without `http://`) | Validation error displayed; form not cleared | PASS |
| TC-03 | MVP-1 | Add valid application (Company, Role, Link, Deadline, Status) | Card renders immediately; form resets; zero console errors | PASS |
| TC-04 | MVP-1 | Click **Delete** on an existing card | Card disappears immediately; counters and `localStorage` update | PASS |
| TC-05 | MVP-2 | Change status via card dropdown (`Applied` → `Interview` → `Offer`) | Card badge color/text and top summary counters update live | PASS |
| TC-06 | MVP-2 | Reload browser page (`F5`) after adding and updating cards | All cards and updated statuses persist identically from `localStorage` | PASS |
| TC-07 | MVP-3 | Type partial company/role name in Search (mixed case) | List filters live (case-insensitive) and updates shown count | PASS |
| TC-08 | MVP-3 | Select specific stage in **Filter by Status** | Only matching cards display; non-matching query shows **Reset Filters** button | PASS |
| TC-09 | MVP-3 | Switch **Sort By** to **Nearest Deadline** (with mixed/empty dates) | Earliest dates appear first; cards with no deadline appear last | PASS |
| TC-10 | MVP-4 | Audit repository docs, branch protection, PR history, and board | All 5 docs complete, `main` protected, 100% Must-Have tickets closed via PRs | PASS |

## QA Sign-Off
- **Blocking Defects:** `0`
- **Release Readiness:** Approved for Track A Live Demo & Submission.