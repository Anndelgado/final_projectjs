export function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";

  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("#theme-toggle")) {
      toggleTheme();
    }
  });
}

export function toggleTheme() {
  const html = document.documentElement;
  html.classList.toggle("dark");

  const isDark = html.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");

  const icon = document.getElementById("theme-icon");
  const label = document.getElementById("theme-label");
  if (icon) icon.textContent = isDark ? "☀️" : "🌙";
  if (label) label.textContent = isDark ? "Light" : "Dark";
}

export default function layout() {
  const user = JSON.parse(localStorage.getItem("user"));
  const path = window.location.pathname;

  const navLinks = [
    { href: "/dashboard", label: "Dashboard", icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>` },
    { href: "/projects",  label: "Projects",  icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>` },
  ];

  const navHTML = navLinks.map(link => {
    const isActive = path === link.href;
    return `
      <a href="${link.href}" class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-indigo-200 text-sm font-medium no-underline transition-all duration-200 ${isActive ? 'bg-white/[0.18] text-white font-semibold shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]' : 'hover:bg-white/[0.12] hover:text-white'}">
        ${link.icon}
        ${link.label}
      </a>
    `;
  }).join("");

  const isDark = document.documentElement.classList.contains("dark");

  return `
  <header class="flex flex-col md:flex-row justify-between items-center gap-3 px-6 py-3
                 bg-gradient-to-br from-indigo-700 to-violet-800
                 dark:from-indigo-950 dark:to-slate-900
                 shadow-[0_2px_12px_rgba(67,56,202,0.35)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.4)]
                 transition-all duration-200">
    <div class="flex items-center gap-2">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      <span class="text-white font-bold text-lg tracking-tight">ProjectManager</span>
    </div>

    <div class="flex items-center gap-3">
      <button id="theme-toggle" class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.15] text-white text-xs font-medium border border-white/20 cursor-pointer transition-all duration-200 backdrop-blur-sm hover:bg-white/25 hover:-translate-y-px hover:shadow-lg active:translate-y-0">
        <span id="theme-icon">${isDark ? '☀️' : '🌙'}</span>
        <span id="theme-label">${isDark ? 'Light' : 'Dark'}</span>
      </button>

      <div class="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20">
        <div class="w-7 h-7 rounded-full bg-indigo-300 flex items-center justify-center text-indigo-900 text-xs font-bold">
          ${user?.name?.[0]?.toUpperCase() || 'U'}
        </div>
        <span class="text-indigo-200 text-xs font-medium">
          ${user?.name} <span class="opacity-60">— ${user?.role}</span>
        </span>
      </div>

      <button id="btn-logout" class="px-3.5 py-1.5 rounded-lg bg-white/95 text-indigo-700 text-xs font-semibold border-none cursor-pointer transition-all duration-200 hover:bg-white hover:-translate-y-px hover:shadow-lg active:translate-y-0">
        Logout
      </button>
    </div>
  </header>

  <section class="flex flex-col md:flex-row min-h-[calc(100vh-56px)]">
    <aside class="w-full md:w-52 py-4 px-3 flex flex-row md:flex-col gap-1
                  bg-gradient-to-b from-indigo-800 to-indigo-900
                  dark:from-gray-900 dark:to-slate-950
                  shadow-[2px_0_12px_rgba(55,48,163,0.2)] dark:shadow-[2px_0_12px_rgba(0,0,0,0.3)]">
      ${navHTML}
    </aside>

    <main
      id="principal_content"
      class="flex-1 p-6 transition-colors duration-300 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
    ></main>
  </section>
  `;
}
