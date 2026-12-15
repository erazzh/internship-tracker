const STATUS_CLASS_MAP = {
  "Applied": "status-applied",
  "Test / OA": "status-test",
  "Interview": "status-interview",
  "Offer": "status-offer",
  "Rejected": "status-rejected",
};

let applications = [];

const form = document.getElementById("application-form");
const errorEl = document.getElementById("form-error");
const listEl = document.getElementById("applications-list");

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
  form.reset();
  renderApplications();
}

function deleteApplication(id) {
  applications = applications.filter((item) => item.id !== id);
  renderApplications();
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
            <button type="button" class="btn btn-danger" data-action="delete" data-id="${escapeHtml(app.id)}">
              Delete
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

form.addEventListener("submit", addApplication);

listEl.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest('button[data-action="delete"]');
  if (deleteBtn) {
    deleteApplication(deleteBtn.dataset.id);
  }
});

renderApplications();