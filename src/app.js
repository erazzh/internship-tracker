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

const form = document.getElementById("application-form");
const errorEl = document.getElementById("form-error");
const listEl = document.getElementById("applications-list");
const statsEl = document.getElementById("stats-bar");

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
  if (applications.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        No internship applications yet. Add your first one above!
      </div>
    `;
    return;
  }

  listEl.innerHTML = applications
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

listEl.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest('button[data-action="delete"]');
  if (deleteBtn) {
    deleteApplication(deleteBtn.dataset.id);
  }
});

listEl.addEventListener("change", (event) => {
  const statusSelect = event.target.closest('select[data-action="status"]');
  if (statusSelect) {
    updateApplicationStatus(statusSelect.dataset.id, statusSelect.value);
  }
});

renderAll();