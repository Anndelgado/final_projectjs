export default function registerView() {
  return `
    <div class="min-h-screen w-full grid place-items-center bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950">
      
      <div class="bg-white/95 backdrop-blur-sm p-10 rounded-3xl shadow-2xl w-[400px] border border-white/20">

        <div class="text-center mb-8">
          <h1 class="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-500">
            Crear Cuenta
          </h1>

          <p class="text-slate-500 text-sm mt-2">
            Regístrate para continuar
          </p>
        </div>

        <form id="registerForm" class="flex flex-col gap-5">

          <div>
            <label class="text-xs font-semibold text-slate-700 uppercase tracking-wider ml-1">
              Nombre
            </label>

            <input
              id="name"
              type="text"
              placeholder="Tu nombre"
              class="w-full border-slate-200 border-2 rounded-xl p-3 mt-1 outline-none transition-all duration-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <div>
            <label class="text-xs font-semibold text-slate-700 uppercase tracking-wider ml-1">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="correo@empresa.com"
              class="w-full border-slate-200 border-2 rounded-xl p-3 mt-1 outline-none transition-all duration-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <div>
            <label class="text-xs font-semibold text-slate-700 uppercase tracking-wider ml-1">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="••••••••"
              class="w-full border-slate-200 border-2 rounded-xl p-3 mt-1 outline-none transition-all duration-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <div>
            <label class="text-xs font-semibold text-slate-700 uppercase tracking-wider ml-1">
              Confirmar Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              class="w-full border-slate-200 border-2 rounded-xl p-3 mt-1 outline-none transition-all duration-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <p
            id="error-msg"
            class="text-rose-500 text-xs font-medium text-center hidden bg-rose-50 p-2 rounded-lg"
          ></p>

          <button
            class="mt-2 bg-violet-600 hover:bg-violet-700 active:scale-95 text-white font-bold py-3 rounded-xl shadow-lg shadow-violet-200 transition-all duration-300"
          >
            Registrarse
          </button>

        </form>

        <div class="mt-8 text-center">
          <a
            href="/login"
            id="go-login"
            class="text-xs text-slate-400 hover:text-violet-600 transition-colors"
          >
            ¿Ya tienes cuenta? Inicia sesión
          </a>
        </div>

      </div>

    </div>
  `;
}