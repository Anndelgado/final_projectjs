export default function notFound(){
    return `<div class="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div class="text-center">
          <h1 class="text-6xl font-bold text-violet-500 mb-4">404</h1>
          <p class="text-slate-400 text-xl mb-6">Page not found</p>
          <button
            onclick="history.back()"
            class="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-xl transition"
          >
            Go Back
          </button>
        </div>
      </div>`
}