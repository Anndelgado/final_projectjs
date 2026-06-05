export function showLoader() {
  const loader = document.createElement("div");
  loader.id = "global-loader";
  loader.innerHTML = `
    <div class="fixed inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center z-50">
      <div class="p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-3 border
                  bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
        <div class="animate-spin h-9 w-9 border-[3px] border-indigo-500 border-t-transparent rounded-full"></div>
        <p class="text-xs font-medium text-slate-500 dark:text-slate-400">Loading...</p>
      </div>
    </div>
  `;
  document.body.appendChild(loader);
}

export function hideLoader() {
  document.getElementById("global-loader")?.remove();
}
