import {
  getProjects,
  getProjectsByUser,
  getActivities
} from "../services/api.js"

export async function dashboard() {
  const user = JSON.parse(localStorage.getItem("user"))

  const projects = user.role === "manager"
    ? await getProjects()
    : await getProjectsByUser(user.id)

  const activities = await getActivities()

  const total = projects.length
  const active = projects.filter(p => p.status === "In Progress").length
  const done = projects.filter(p => p.status === "Done").length
  const pending = projects.filter(p => p.status === "Pending").length

  const recentActivities = activities
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  const activitiesHTML = recentActivities.length
    ? recentActivities.map(activity => `
        <div class="py-3.5 border-b last:border-b-0 border-slate-200 dark:border-slate-700">
          <p class="text-sm text-slate-900 dark:text-slate-100">
            <span class="font-semibold">${activity.user}</span>
            <span class="text-slate-500 dark:text-slate-400"> ${activity.action}</span>
          </p>
          <p class="text-xs mt-1 text-slate-500 dark:text-slate-400">
            ${new Date(activity.date).toLocaleString()}
          </p>
        </div>
      `).join("")
    : `<p class="text-sm py-4 text-center text-slate-500 dark:text-slate-400">No recent activity</p>`

  const statCards = [
    { label: "Total Projects", value: total,   color: "text-indigo-500",  bg: "bg-indigo-100 dark:bg-indigo-900/30",  dot: "bg-indigo-500"  },
    { label: "In Progress",    value: active,  color: "text-blue-500",    bg: "bg-blue-100 dark:bg-blue-900/30",      dot: "bg-blue-500"    },
    { label: "Completed",      value: done,    color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30",dot: "bg-emerald-500" },
    { label: "Pending",        value: pending, color: "text-amber-500",   bg: "bg-amber-100 dark:bg-amber-900/30",    dot: "bg-amber-400"   },
  ].map(s => `
    <div class="rounded-[14px] p-5 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg
                bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-slate-900/30">
      <div class="flex items-center justify-between mb-3">
        <p class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">${s.label}</p>
        <div class="w-8 h-8 rounded-lg flex items-center justify-center ${s.bg}">
          <div class="w-3 h-3 rounded-sm ${s.dot}"></div>
        </div>
      </div>
      <p class="text-4xl font-bold ${s.color}">${s.value}</p>
    </div>
  `).join("")

  document.getElementById("principal_content").innerHTML = `
    <div class="fade-in">
      <h1 class="text-2xl font-bold mb-1 text-slate-900 dark:text-slate-100">Dashboard</h1>
      <p class="text-sm mb-6 text-slate-500 dark:text-slate-400">Welcome back, ${user.name}</p>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        ${statCards}
      </div>

      <div class="rounded-[14px] p-5 border bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 shadow-sm dark:shadow-slate-900/30">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">Recent Activity</h2>
          <span class="text-xs px-2 py-1 rounded-full font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-500">Last 5 actions</span>
        </div>
        ${activitiesHTML}
      </div>
    </div>
  `
}
