import renderRoute from "../router/routes.js";
import { registerUser, emailExists } from "../services/registerUser.js";

export function register() {
  const form = document.getElementById("registerForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document
      .getElementById("email")
      .value
      .trim()
      .toLowerCase();

    const password = document.getElementById("password").value.trim();

    const confirmPassword = document
      .getElementById("confirmPassword")
      .value
      .trim();

    const errorMsg = document.getElementById("error-msg");

    errorMsg.classList.add("hidden");

    if (!name || !email || !password || !confirmPassword) {
      errorMsg.textContent = "Todos los campos son obligatorios";
      errorMsg.classList.remove("hidden");
      return;
    }

    if (name.length < 3) {
      errorMsg.textContent =
        "El nombre debe tener al menos 3 caracteres";
      errorMsg.classList.remove("hidden");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      errorMsg.textContent = "Ingresa un correo válido";
      errorMsg.classList.remove("hidden");
      return;
    }

    if (password.length < 6) {
      errorMsg.textContent =
        "La contraseña debe tener mínimo 6 caracteres";
      errorMsg.classList.remove("hidden");
      return;
    }

    if (password !== confirmPassword) {
      errorMsg.textContent =
        "Las contraseñas no coinciden";
      errorMsg.classList.remove("hidden");
      return;
    }

    if (await emailExists(email)) {
      errorMsg.textContent =
        "Este correo ya está registrado";
      errorMsg.classList.remove("hidden");
      return;
    }

    const newUser = {
      name,
      email,
      password,
      role: "collaborator"
    };

    await registerUser(newUser);

    window.history.pushState({}, "", "/login");

    renderRoute();
  });

  const loginLink = document.getElementById("go-login");

  loginLink?.addEventListener("click", (e) => {
    e.preventDefault();

    window.history.pushState({}, "", "/login");

    renderRoute();
  });
}