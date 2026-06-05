import renderRoute from "../router/routes.js";
import { loginUser } from "../services/loginUser.js";

export async function login() {
  const form = document.getElementById("loginForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document
      .getElementById("email")
      .value
      .trim()
      .toLowerCase();

    const password = document.getElementById("password").value.trim();

    const errorMsg = document.getElementById("error-msg");

    errorMsg.classList.add("hidden");

    if (!email || !password) {
      errorMsg.textContent = "Todos los campos son requeridos";
      errorMsg.classList.remove("hidden");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      errorMsg.textContent = "Ingresa un correo válido";
      errorMsg.classList.remove("hidden");
      return;
    }

    const user = await loginUser(email, password);

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));

      window.history.pushState({}, "", "/dashboard");

      renderRoute();
    } else {
      errorMsg.textContent = "Email o contraseña incorrectos";
      errorMsg.classList.remove("hidden");
    }
  });

  const registerLink = document.getElementById("go-register");

  registerLink?.addEventListener("click", (e) => {
    e.preventDefault();

    window.history.pushState({}, "", "/register");

    renderRoute();
  });
}