# Initial Data Model Draft

Storage mechanism: Browser `localStorage` under key `internship_tracker_apps_v1`.

## Application Object Schema (JSON)
- `id` (string): Unique identifier (e.g., timestamp/UUID)
- `company` (string, required): Company name
- `role` (string, required): Position title (e.g., Frontend Intern)
- `link` (string, optional): Job posting URL
- `deadline` (string, ISO date `YYYY-MM-DD`, optional): Next test/interview deadline
- `status` (enum, required): `Applied` | `Test / OA` | `Interview` | `Offer` | `Rejected`
- `createdAt` (string, ISO timestamp): Creation date