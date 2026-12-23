const APPS = [
  {
    id: "sky9code",
    name: "Sky9code",
    version: "v1.0.0",
    category: "tool",
    tag: "9-Bit Tool",
    description:
      "Scan and generate 9-cell (3x3, 9-bit) secret language codes via camera, image upload, or manual keypad.",
    webUrl: "./sky9code.html",
    apkUrl: "./downloads/Sky9code-v1.0.0.apk",
    apkFilename: "Sky9code-v1.0.0.apk",
    iconPattern: [1, 0, 1, 0, 1, 0, 1, 1, 0]
  },
  {
    id: "next-app",
    name: "Next Sky App",
    version: "TBA",
    category: "upcoming",
    tag: "Coming Soon",
    description: "More tools and projects will be added here."
  }
];

let activeFilter = "all";
let searchQuery = "";

const appGrid = document.getElementById("appGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");
const toastEl = document.getElementById("toast");

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2000);
}

function buildIconMarkup(pattern) {
  const cells = pattern
    .map((bit) => `<span class="${bit === 1 ? "on" : "off"}"></span>`)
    .join("");
  return `<div class="app-icon" aria-hidden="true">${cells}</div>`;
}

function renderApps() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = APPS.filter((app) => {
    const matchesFilter = activeFilter === "all" || app.category === activeFilter;
    const matchesSearch =
      !q ||
      app.name.toLowerCase().includes(q) ||
      app.description.toLowerCase().includes(q) ||
      app.tag.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    appGrid.innerHTML = `<div class="empty-state">No apps matched your search.</div>`;
    return;
  }

  appGrid.innerHTML = filtered
    .map((app) => {
      if (app.category === "upcoming") {
        return `
          <article class="card card-dashed">
            <p class="coming-tag">${app.tag}</p>
            <h2 class="card-title" style="margin-top: 4px;">${app.name}</h2>
            <p class="card-desc" style="margin-top: 4px;">${app.description}</p>
          </article>
        `;
      }

      return `
        <article class="card">
          <div class="card-top">
            ${buildIconMarkup(app.iconPattern)}
            <div>
              <h2 class="card-title">${app.name}</h2>
              <p class="card-meta">${app.version} &middot; ${app.tag}</p>
              <p class="card-desc">${app.description}</p>
            </div>
          </div>
          <div class="card-actions">
            <a href="${app.webUrl}" class="btn btn-secondary">Open Web App</a>
            <a href="${app.apkUrl}" download="${app.apkFilename}" class="btn btn-primary" data-download="${app.name}">Download APK</a>
          </div>
        </article>
      `;
    })
    .join("");

  appGrid.querySelectorAll("[data-download]").forEach((link) => {
    link.addEventListener("click", () => {
      showToast(`Downloading ${link.dataset.download} APK...`);
    });
  });
}

// Search & Filter Events
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderApps();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    renderApps();
  });
});

// Theme Toggle (persisted in localStorage)
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "light" ? "Dark Mode" : "Light Mode";
  localStorage.setItem("sky_apps_theme", theme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});

// Init
const savedTheme = localStorage.getItem("sky_apps_theme") || "dark";
applyTheme(savedTheme);
renderApps();