# Copilot Instructions

## Repository layout

- `client/`: React 19 single-page application built with Vite.
- `server/`: Express 5 API backed by MongoDB/Mongoose.
- `screenshots/`: project documentation images referenced by `README.md`.
- The frontend and backend are separate npm projects; install and run them independently.

## Setup and commands

Backend:

```powershell
cd server
npm install
Copy-Item .env.example .env
npm run dev
```

Set `MONGO_URI` and `JWT_SECRET` in `server/.env`; `PORT` defaults to `5000`. Run `npm start` instead of `npm run dev` for a non-watching server.

Frontend:

```powershell
cd client
npm install
npm run dev
npm run build
npm run lint
```

The frontend development server is Vite; it does not proxy API requests. In the current implementation, API calls use `http://localhost:5000` directly, so keep this matching the backend `PORT` when changing API configuration.

Useful targeted checks:

```powershell
cd client
npx eslint src/pages/Dashboard.jsx
npx eslint src/App.jsx
```

There is no test runner or test script in either package, so do not report `npm test` as available. Add or run tests only after introducing a test framework; `npm run lint` and `npm run build` are the existing frontend verification commands.

## Architecture

- `server/server.js` connects to MongoDB, creates the Express app, installs CORS and JSON middleware, and mounts route modules:
  - `/api/auth`
  - `/api/skills`
  - `/api/projects`
  - `/api/certificates`
  - `/api/public`
- Authentication is JWT-based. `server/middleware/authMiddleware.js` reads `Authorization: Bearer <token>` and places the decoded `{ id }` in `req.user`.
- Private resources are user-scoped. Project and certificate queries use `req.user.id` in both create and delete operations; the public portfolio route only adds resources belonging to the requested user.
- Mongoose models are in `server/models/`; `User` contains profile and skills data, while `Project` and `Certificate` each reference a user by ObjectId.
- `authController.js` contains registration, login, profile read, and profile update logic. The smaller skill, project, certificate, and public route modules follow the same Express/Mongoose data flow.
- `client/src/App.jsx` is the page switcher and uses local React state for login, registration, and dashboard views. It detects `/portfolio/<userId>` directly from `window.location.pathname`; there is no React Router dependency.
- `Dashboard.jsx` is the main authenticated view. It loads profile, skills, projects, and certificates with separate `fetch` calls and stores the JWT in `localStorage` as `token`.
- `PublicPortfolio.jsx` derives the user ID from the portfolio URL and calls the public API; password fields are excluded in the backend response.
- `Register.css` is a page-specific stylesheet; `App.css` and `index.css` hold the broader application styles.

## Code conventions

- Server files use CommonJS (`require`/`module.exports`). Client files use ES modules and JSX.
- Express route handlers return JSON, generally in `{ message, ...resource }` shape for mutations and `{ user|skills|projects|certificates }` shape for reads.
- Keep new protected endpoints behind `protect` and derive the resource owner from `req.user.id`, not a client-supplied user ID.
- Passwords must be hashed with bcryptjs for writes and omitted with `.select("-password")` or a non-password response object for reads.
- JWT claims contain the user ObjectId under `id`; authenticate frontend requests as `Authorization: Bearer ${token}`.
- Frontend API handlers should preserve the existing pattern: check `response.ok`, expose the returned `message` or a local fallback on failure, and refresh the relevant list after successful mutations.
- Technologies entered by the dashboard are comma-separated in the UI and converted to a trimmed array before the project API call.
- Skill deletion uses the URL-encoded skill text as `:skill`; project and certificate deletion use MongoDB document IDs.
- Public portfolio URLs are `/portfolio/:id`, where `:id` is the returned MongoDB user `_id`.
- Frontend state and one-off fetch helpers are kept in page components; do not add an API or router abstraction unless the task spans enough call sites to justify it.
