const STORAGE_KEY = "internship_tracker_apps_v1";

const STAGES = ["Applied", "Test / OA", "Interview", "Offer", "Rejected"];

const STATUS_CLASS_MAP = {
  "Applied": "status-applied",
  "Test / OA": "status-test",
  "Interview": "status-interview",
  "Offer": "status-offer",
  "Rejected": "status-rejected",
};

const STAT_CLASS_MAP = {
  "Applied": "stat-applied",
  "Test / OA": "stat-test",
  "Interview": "stat-interview",
  "Offer": "stat-offer",
  "Rejected": "stat-rejected",
};

let applications = loadApplications();
let searchQuery = "";
let statusFilter = "All";
let sortOrder = "newest";

const form = document.getElementById("application-form");
const errorEl = document.getElementById("form-error");
const listEl = document.getElementById("applications-list");
const statsEl = document.getElementById("stats-bar");
const resultsCountEl = document.getElementById("results-count");
const searchInput = document.getElementById("search-input");
const filterStatusSelect = document.getElementById("filter-status");
const sortOrderSelect = document.getElementById("sort-order");

function loadApplications() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Failed to load applications from localStorage:", err);
    return [];
  }
}

function saveApplications() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function generateId() {
  return `app_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function addApplication(event) {
  event.preventDefault();
  errorEl.textContent = "";

  const company = form.company.value.trim();
  const role = form.role.value.trim();
  const link = form.link.value.trim();
  const deadline = form.deadline.value;
  const status = form.status.value;

  if (!company || !role) {
    errorEl.textContent = "Please enter both Company and Role.";
    return;
  }

  if (link && !/^https?:\/\/.+/i.test(link)) {
    errorEl.textContent = "Job link must start with http:// or https://";
    return;
  }

  const newApp = {
    id: generateId(),
    company,
    role,
    link,
    deadline,
    status,
    createdAt: new Date().toISOString(),
  };

  applications.unshift(newApp);
  saveApplications();
  form.reset();
  renderAll();
}

function updateApplicationStatus(id, newStatus) {
  if (!STAGES.includes(newStatus)) return;
  applications = applications.map((item) =>
    item.id === id ? { ...item, status: newStatus } : item
  );
  saveApplications();
  renderAll();
}

function deleteApplication(id) {
  applications = applications.filter((item) => item.id !== id);
  saveApplications();
  renderAll();
}

function clearFilters() {
  searchQuery = "";
  statusFilter = "All";
  sortOrder = "newest";
  searchInput.value = "";
  filterStatusSelect.value = "All";
  sortOrderSelect.value = "newest";
  renderApplications();
}

function getFilteredApplications() {
  const query = searchQuery.trim().toLowerCase();

  const filtered = applications.filter((app) => {
    const matchesStatus = statusFilter === "All" || app.status === statusFilter;
    const matchesQuery =
      !query ||
      app.company.toLowerCase().includes(query) ||
      app.role.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  if (sortOrder === "deadline") {
    return [...filtered].sort((a, b) => {
      if (!a.deadline && !b.deadline) return 0;
      if (!a.deadline) return 1;
      if (!b.deadline) return -1;
      return a.deadline.localeCompare(b.deadline);
    });
  }

  return [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function renderStats() {
  const counts = STAGES.reduce((acc, stage) => {
    acc[stage] = 0;
    return acc;
  }, {});

  applications.forEach((app) => {
    if (counts[app.status] !== undefined) {
      counts[app.status] += 1;
    }
  });

  const stageCards = STAGES.map(
    (stage) => `
      <div class="stat-card ${STAT_CLASS_MAP[stage]}">
        <span class="stat-label">${escapeHtml(stage)}</span>
        <span class="stat-value">${counts[stage]}</span>
      </div>
    `
  ).join("");

  statsEl.innerHTML = `
    <div class="stat-card">
      <span class="stat-label">Total</span>
      <span class="stat-value">${applications.length}</span>
    </div>
    ${stageCards}
  `;
}

function renderApplications() {
  const visibleApps = getFilteredApplications();
  resultsCountEl.textContent = `${visibleApps.length} of ${applications.length} shown`;

  if (applications.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        No internship applications yet. Add your first one above!
      </div>
    `;
    return;
  }

  if (visibleApps.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <p>No applications match your current search or filter.</p>
        <button type="button" class="btn btn-secondary" data-action="clear-filters">
          Reset Filters
        </button>
      </div>
    `;
    return;
  }

  listEl.innerHTML = visibleApps
    .map((app) => {
      const badgeClass = STATUS_CLASS_MAP[app.status] || "status-applied";
      const deadlineText = app.deadline ? app.deadline : "No deadline set";
      const linkMarkup = app.link
        ? `<a href="${escapeHtml(app.link)}" target="_blank" rel="noopener noreferrer">Open Job Posting ↗</a>`
        : `<span>No link provided</span>`;

      const statusOptions = STAGES.map(
        (stage) =>
          `<option value="${escapeHtml(stage)}" ${
            app.status === stage ? "selected" : ""
          }>${escapeHtml(stage)}</option>`
      ).join("");

      return `
        <article class="app-card" data-id="${escapeHtml(app.id)}">
          <div class="app-card-header">
            <div>
              <div class="app-company">${escapeHtml(app.company)}</div>
              <div class="app-role">${escapeHtml(app.role)}</div>
            </div>
            <span class="status-badge ${badgeClass}">${escapeHtml(app.status)}</span>
          </div>

          <div class="app-meta">
            <div><strong>Deadline:</strong> ${escapeHtml(deadlineText)}</div>
            <div>${linkMarkup}</div>
          </div>

          <div class="app-card-footer">
            <select
              class="status-select"
              aria-label="Update status for ${escapeHtml(app.company)}"
              data-action="status"
              data-id="${escapeHtml(app.id)}"
            >
              ${statusOptions}
            </select>
            <button type="button" class="btn btn-danger" data-action="delete" data-id="${escapeHtml(app.id)}">
              Delete
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAll() {
  renderStats();
  renderApplications();
}

form.addEventListener("submit", addApplication);

searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value;
  renderApplications();
});

filterStatusSelect.addEventListener("change", (event) => {
  statusFilter = event.target.value;
  renderApplications();
});

sortOrderSelect.addEventListener("change", (event) => {
  sortOrder = event.target.value;
  renderApplications();
});

listEl.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest('button[data-action="delete"]');
  if (deleteBtn) {
    deleteApplication(deleteBtn.dataset.id);
    return;
  }

  const resetBtn = event.target.closest('button[data-action="clear-filters"]');
  if (resetBtn) {
    clearFilters();
  }
});

listEl.addEventListener("change", (event) => {
  const statusSelect = event.target.closest('select[data-action="status"]');
  if (statusSelect) {
    updateApplicationStatus(statusSelect.dataset.id, statusSelect.value);
  }
});

renderAll();