import { showToast } from "../components/toast.js";
import { showLoader, hideLoader } from "../components/loader.js";
import {
  getProjects,
  getProjectsByUser,
  createProject,
  updateProject,
  deleteProject,
  patchProjectStatus,
  getUsers,
  createActivity,
} from "../services/api.js";

export async function projects() {
  const user = JSON.parse(localStorage.getItem("user"));
  const list =
    user.role === "manager"
      ? await getProjects()
      : await getProjectsByUser(user.id);
  renderProjects(list, user);
}

function statusBadge(status) {
  if (status === "In Progress")
    return `<span class="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
      <span class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>${status}</span>`;
  if (status === "Done")
    return `<span class="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>${status}</span>`;
  return `<span class="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
      <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>${status}</span>`;
}

function renderProjects(list, user) {
  const isManager = user.role === "manager";

  const cards = list.map((p) => `
    <div class="project-card fade-in rounded-[14px] p-5 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-indigo-400 cursor-default
                bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-slate-900/30">
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-bold text-base leading-tight text-slate-900 dark:text-slate-100">${p.name}</h3>
        ${statusBadge(p.status)}
      </div>
      <p class="text-sm mb-3 leading-relaxed text-slate-500 dark:text-slate-400">${p.description}</p>
      <p class="text-xs mb-4 text-slate-400 dark:text-slate-500 opacity-70">
        <span>📅 Created:</span> ${p.createdAt}
      </p>
      <div class="flex gap-2 pt-3 border-t border-slate-200 dark:border-slate-700">
        ${
          isManager
            ? `<button class="btn-edit px-3.5 py-1.5 rounded-lg bg-amber-100 text-amber-800 text-xs font-semibold border border-amber-200 cursor-pointer transition-all duration-200 hover:bg-amber-200 hover:-translate-y-px hover:shadow-md active:translate-y-0 active:scale-[0.97]" data-id="${p.id}">✏️ Edit</button>
               <button class="btn-delete px-3.5 py-1.5 rounded-lg bg-red-100 text-red-800 text-xs font-semibold border border-red-200 cursor-pointer transition-all duration-200 hover:bg-red-200 hover:-translate-y-px hover:shadow-md active:translate-y-0 active:scale-[0.97]" data-id="${p.id}">🗑️ Delete</button>`
            : `<button class="btn-status px-3.5 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 cursor-pointer transition-all duration-200 hover:bg-emerald-200 hover:-translate-y-px hover:shadow-md active:translate-y-0 active:scale-[0.97]" data-id="${p.id}">🔄 Update Status</button>`
        }
      </div>
    </div>
  `).join("");

  document.getElementById("principal_content").innerHTML = `
    <div class="fade-in">
      <div class="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <div>
          <h1 class="text-2xl font-bold text-slate-900 dark:text-slate-100">Projects</h1>
          <p class="text-sm mt-0.5 text-slate-500 dark:text-slate-400">${list.length} project${list.length !== 1 ? 's' : ''} found</p>
        </div>

        <div class="flex flex-col sm:flex-row gap-2">
          <input
            id="search-project"
            type="text"
            placeholder="🔍 Search project..."
            class="px-3.5 py-2.5 rounded-[9px] border-[1.5px] text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-[3px] focus:ring-indigo-500/10
                   border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
          >
          <select id="filter-status"
            class="px-3.5 py-2.5 rounded-[9px] border-[1.5px] text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-[3px] focus:ring-indigo-500/10
                   border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
            <option value="all">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
          ${
            isManager
              ? `<button id="btn-new" class="px-4 py-2 rounded-[9px] bg-gradient-to-br from-indigo-500 to-violet-700 text-white text-sm font-semibold border-none cursor-pointer transition-all duration-200 shadow-[0_2px_8px_rgba(79,70,229,0.35)] hover:from-indigo-600 hover:to-violet-800 hover:-translate-y-px hover:shadow-[0_4px_14px_rgba(79,70,229,0.45)] active:translate-y-0 active:scale-[0.98]">+ New Project</button>`
              : ""
          }
        </div>
      </div>

      <div id="projects-grid" class="grid grid-cols-1 md:grid-cols-3 gap-4">
        ${cards || `<div class="col-span-full text-center py-12 text-slate-500 dark:text-slate-400">No projects found</div>`}
      </div>
    </div>
    <div id="modal"></div>
  `;

  document.getElementById("btn-new")?.addEventListener("click", () => showModal(null, list, user));

  document.querySelectorAll(".btn-edit").forEach((btn) =>
    btn.addEventListener("click", () => {
      const project = list.find((p) => p.id === Number(btn.dataset.id));
      showModal(project, list, user);
    })
  );

  document.querySelectorAll(".btn-delete").forEach((btn) =>
    btn.addEventListener("click", async () => {
      if (confirm("Delete this project?")) {
        showLoader();
        await deleteProject(btn.dataset.id);
        await createActivity({ user: user.name, action: `deleted a project`, date: new Date().toISOString() });
        hideLoader();
        showToast("Project deleted", "warning");
        projects();
      }
    })
  );

  document.querySelectorAll(".btn-status").forEach((btn) =>
    btn.addEventListener("click", () => showStatusModal(btn.dataset.id, list, user))
  );

  setupFilters(list, user);
}

function setupFilters(list, user) {
  const searchInput = document.getElementById("search-project");
  const statusFilter = document.getElementById("filter-status");

  const applyFilters = () => {
    const search = searchInput.value.toLowerCase().trim();
    const status = statusFilter.value;
    let filtered = [...list];
    filtered = filtered.filter(
      (p) => p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search)
    );
    if (status !== "all") filtered = filtered.filter((p) => p.status === status);
    renderFilteredCards(filtered, user);
  };

  searchInput.addEventListener("input", applyFilters);
  statusFilter.addEventListener("change", applyFilters);
}

function renderFilteredCards(list, user) {
  const isManager = user.role === "manager";
  const cards = list.map((p) => `
    <div class="rounded-[14px] p-5 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-indigo-400
                bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-slate-900/30">
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-bold text-base text-slate-900 dark:text-slate-100">${p.name}</h3>
        ${statusBadge(p.status)}
      </div>
      <p class="text-sm mb-3 text-slate-500 dark:text-slate-400">${p.description}</p>
      <p class="text-xs text-slate-400 dark:text-slate-500 opacity-70">📅 Created: ${p.createdAt}</p>
    </div>
  `).join("");

  document.getElementById("projects-grid").innerHTML =
    cards || `<div class="col-span-full text-center py-12 text-slate-500 dark:text-slate-400">No projects match your filters</div>`;
}

async function showModal(project, list, user) {
  const users = await getUsers();
  const usersOptions = users.map((u) =>
    `<option value="${u.id}" ${Number(project?.assignedTo) === u.id ? "selected" : ""}>${u.name}</option>`
  ).join("");

  const isEdit = !!project;

  const inputClasses = `w-full px-3.5 py-2.5 rounded-[9px] border-[1.5px] text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-[3px] focus:ring-indigo-500/15
                        border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100`;

  document.getElementById("modal").innerHTML = `
    <div class="modal-overlay fixed inset-0 flex items-center justify-center z-10 bg-black/55 backdrop-blur-[4px]">
      <div class="modal-card w-full max-w-md mx-4 rounded-[18px] p-7 border shadow-[0_20px_60px_rgba(0,0,0,0.25)]
                  bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100">
        <h2 class="text-lg font-bold mb-5 text-slate-900 dark:text-slate-100">
          ${isEdit ? "✏️ Edit" : "➕ New"} Project
        </h2>

        <div class="flex flex-col gap-4">
          <div>
            <label class="block text-xs font-semibold mb-1.5 uppercase tracking-wider text-slate-500 dark:text-slate-400">Name</label>
            <input id="p-name" class="${inputClasses}" placeholder="Project name" value="${project?.name || ""}">
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1.5 uppercase tracking-wider text-slate-500 dark:text-slate-400">Description</label>
            <textarea id="p-desc" class="${inputClasses} resize-none" rows="3" placeholder="Brief description">${project?.description || ""}</textarea>
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1.5 uppercase tracking-wider text-slate-500 dark:text-slate-400">Status</label>
            <select id="p-status" class="${inputClasses}">
              <option ${project?.status === "Pending" ? "selected" : ""}>Pending</option>
              <option ${project?.status === "In Progress" ? "selected" : ""}>In Progress</option>
              <option ${project?.status === "Done" ? "selected" : ""}>Done</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1.5 uppercase tracking-wider text-slate-500 dark:text-slate-400">Assigned To</label>
            <select id="p-assigned" class="${inputClasses}">${usersOptions}</select>
          </div>
        </div>

        <div class="flex gap-3 justify-end mt-6">
          <button id="btn-cancel" class="px-4 py-2 rounded-[9px] text-sm font-medium transition-all duration-200 hover:opacity-80 border-none cursor-pointer
                                         bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
            Cancel
          </button>
          <button id="btn-save" class="px-4 py-2 rounded-[9px] bg-gradient-to-br from-indigo-500 to-violet-700 text-white text-sm font-semibold border-none cursor-pointer transition-all duration-200 shadow-[0_2px_8px_rgba(79,70,229,0.35)] hover:from-indigo-600 hover:to-violet-800 hover:-translate-y-px hover:shadow-[0_4px_14px_rgba(79,70,229,0.45)] active:translate-y-0 active:scale-[0.98]">
            ${isEdit ? "Save Changes" : "Create Project"}
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("btn-cancel").addEventListener("click", () => {
    document.getElementById("modal").innerHTML = "";
  });

  document.getElementById("btn-save").addEventListener("click", async () => {
    const data = {
      name: document.getElementById("p-name").value,
      description: document.getElementById("p-desc").value,
      status: document.getElementById("p-status").value,
      assignedTo: Number(document.getElementById("p-assigned").value),
      createdAt: project?.createdAt || new Date().toISOString().split("T")[0],
    };

    showLoader();
    if (isEdit) {
      await updateProject(project.id, data);
      await createActivity({ user: user.name, action: `updated project "${data.name}"`, date: new Date().toISOString() });
      hideLoader();
      showToast("Project updated successfully");
    } else {
      await createProject(data);
      await createActivity({ user: user.name, action: `created project "${data.name}"`, date: new Date().toISOString() });
      hideLoader();
      showToast("Project created successfully");
    }
    projects();
  });
}

function showStatusModal(id, list, user) {
  const inputClasses = `w-full px-3.5 py-2.5 rounded-[9px] border-[1.5px] text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-[3px] focus:ring-indigo-500/15 mb-5
                        border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100`;

  document.getElementById("modal").innerHTML = `
    <div class="modal-overlay fixed inset-0 flex items-center justify-center z-10 bg-black/55 backdrop-blur-[4px]">
      <div class="modal-card w-80 rounded-[18px] p-7 border shadow-[0_20px_60px_rgba(0,0,0,0.25)]
                  bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100">
        <h2 class="text-lg font-bold mb-4 text-slate-900 dark:text-slate-100">🔄 Update Status</h2>
        <select id="new-status" class="${inputClasses}">
          <option>Pending</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>
        <div class="flex gap-3 justify-end">
          <button id="btn-cancel" class="px-4 py-2 rounded-[9px] text-sm font-medium transition-all duration-200 hover:opacity-80 border-none cursor-pointer
                                         bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
            Cancel
          </button>
          <button id="btn-save-status" class="px-3.5 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 cursor-pointer transition-all duration-200 hover:bg-emerald-200 hover:-translate-y-px hover:shadow-md">Save Status</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("btn-cancel").addEventListener("click", () => {
    document.getElementById("modal").innerHTML = "";
  });

  document.getElementById("btn-save-status").addEventListener("click", async () => {
    const status = document.getElementById("new-status").value;
    showLoader();
    await patchProjectStatus(id, status);
    await createActivity({ user: user.name, action: `changed project status to "${status}"`, date: new Date().toISOString() });
    hideLoader();
    showToast("Status updated", "info");
    projects();
  });
}
