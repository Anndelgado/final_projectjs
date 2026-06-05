# ProjectManager

A lightweight, role-based project management web application built with vanilla JavaScript, Vite, and Tailwind CSS. It features a JSON Server backend, full dark mode support, and a clean, professional UI.

---

## Description

ProjectManager is a single-page application (SPA) that allows teams to manage projects with different levels of access control. Managers can create, edit, and delete projects and assign them to collaborators. Collaborators can view their assigned projects and update statuses. All actions are logged in a live activity feed on the dashboard.

---

## Technologies

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | Vanilla JavaScript (ES Modules)     |
| Bundler     | Vite 6                              |
| Styling     | Tailwind CSS v4                     |
| Backend     | JSON Server (REST mock API)         |
| Routing     | Custom client-side SPA router       |
| Storage     | localStorage (session persistence)  |

---

## Installation

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/your-username/project_js.git
cd project_js

# 2. Install dependencies
npm install
```

---

## Running the Project

The app requires two processes running simultaneously: the Vite dev server and the JSON Server mock API.

**Terminal 1 — Start the mock API:**
```bash
npm run server
```
The API will be available at `http://localhost:3000`.

**Terminal 2 — Start the frontend:**
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

> Both servers must be running at the same time for the app to function correctly.

---

## Running JSON Server

JSON Server reads from `database/db.json` and exposes a full REST API automatically.

```bash
npm run server
# or manually:
npx json-server --watch database/db.json --port 3000
```

**Available endpoints:**

| Method | Endpoint              | Description                  |
|--------|-----------------------|------------------------------|
| GET    | `/users`              | List all users               |
| GET    | `/projects`           | List all projects            |
| GET    | `/projects?assignedTo=<id>` | Filter by assigned user |
| POST   | `/projects`           | Create a new project         |
| PUT    | `/projects/:id`       | Full update of a project     |
| PATCH  | `/projects/:id`       | Partial update (e.g. status) |
| DELETE | `/projects/:id`       | Delete a project             |
| GET    | `/activities`         | List all activity logs       |
| POST   | `/activities`         | Log a new activity           |

---

## Test Users

These accounts are pre-loaded in `database/db.json`:

| Role          | Email              | Password | Access                                      |
|---------------|--------------------|----------|---------------------------------------------|
| Manager       | manager@test.com   | asdasd   | Create, edit, delete, assign all projects   |
| Collaborator  | user@test.com      | sasa     | View assigned projects, update their status |

> You can also register new collaborator accounts from the `/register` page.

---

## Project Structure

```
project_js/
├── database/
│   └── db.json                   # JSON Server data store (users, projects, activities)
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/                   # Static assets (images, SVGs)
│   ├── components/
│   │   ├── layout.js             # Header + sidebar shell (rendered on protected routes)
│   │   ├── loader.js             # Full-screen loading overlay
│   │   ├── theme.js              # Dark/light mode logic + localStorage persistence
│   │   └── toast.js             # Notification toasts (success, error, warning, info)
│   ├── controllers/
│   │   ├── dashboard.controller.js   # Fetches stats and activity feed; fills #principal_content
│   │   ├── login.controller.js       # Handles login form submission and validation
│   │   ├── projects.controller.js    # CRUD logic, filters, modals for projects
│   │   └── register.controller.js    # Handles registration form and user creation
│   ├── router/
│   │   └── routes.js             # SPA router: maps paths → views + controllers, handles guards
│   ├── services/
│   │   ├── api.js                # All fetch calls to JSON Server (projects, users, activities)
│   │   ├── loginUser.js          # Finds a matching user in /users for authentication
│   │   └── registerUser.js       # POSTs a new user to /users
│   ├── views/
│   │   ├── dashboardView.js      # Returns the dashboard shell HTML string
│   │   ├── loginView.js          # Login form HTML (with gradient background)
│   │   ├── notFound.js           # 404 page
│   │   ├── projectsView.js       # Returns the projects shell HTML string
│   │   └── registerView.js       # Registration form HTML
│   ├── main.js                   # Entry point: initializes theme, mounts router
│   └── style.css                 # Global styles + CSS custom properties (dark/light vars)
├── index.html                    # SPA shell — single <div id="app">
├── package.json
└── vite.config.js
```

---

## Role Permissions

| Feature                        | Manager | Collaborator |
|-------------------------------|---------|--------------|
| View all projects              | ✅      | ❌            |
| View own assigned projects     | ✅      | ✅            |
| Create new project             | ✅      | ❌            |
| Edit project details           | ✅      | ❌            |
| Delete project                 | ✅      | ❌            |
| Update project status          | ✅      | ✅            |
| View dashboard & activity feed | ✅      | ✅            |
| Register new users             | Public  | Public        |

Role is assigned at registration and stored in `db.json`. The router reads the role from `localStorage` on every navigation and enforces these permissions in the UI.

---

## Technical Decisions

**Vanilla JS over a framework** — The project intentionally avoids React or Vue to demonstrate a solid understanding of the underlying web platform: DOM manipulation, event delegation, ES Modules, async/await, and client-side routing from scratch.

**Custom SPA Router** — A small `routes.js` module maps URL paths to view functions and controller functions. Navigation uses `history.pushState` to avoid page reloads. Route guards check `localStorage` for a session before rendering protected pages.

**View + Controller pattern** — Each page is split into a view (returns an HTML string for the initial DOM shell) and a controller (fetches data and populates the DOM after render). This mirrors MVC and keeps concerns separated.

**JSON Server as backend** — A zero-config REST API powered by a single JSON file. This lets the app demonstrate real HTTP verbs (GET, POST, PUT, PATCH, DELETE) without needing a custom server, making the project fully runnable locally with a single `npm install`.

**CSS Custom Properties for theming** — Dark mode is implemented with a `.dark` class on `<html>` toggling CSS variables (`--color-bg-primary`, `--color-text-primary`, etc.) defined in `style.css`. This approach avoids Tailwind's JIT dark-mode compilation issues and ensures every component responds to the theme instantly without a page reload. The preference is persisted in `localStorage`.

**Event delegation for the theme toggle** — The theme button lives inside layout HTML strings injected dynamically. Rather than wiring an event listener after each render (and risking stale references), `theme.js` attaches a single delegated listener to `document` at startup that catches all clicks on `#theme-toggle` regardless of when the DOM is rebuilt.
