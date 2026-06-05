import "./style.css";
import renderRoute from "./router/routes.js";
import { initTheme } from "./components/theme.js";

initTheme();

document.addEventListener("DOMContentLoaded", renderRoute);

window.addEventListener("popstate", renderRoute);