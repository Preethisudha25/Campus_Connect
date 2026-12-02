# CampusConnect — Student Placement & Training Portal

Full-stack web application featuring role-based logins (**Student**, **Coordinator**, **Trainer**), a **Node.js + Express + SQLite** backend API, and a built-in **Live Database Inspector** tab.

## Folder Structure
```text
campusconnect/
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   └── index.html
└── README.md
```

## Quick Start (Local)
1. Open a terminal in `backend/`:
   ```bash
   npm install
   npm start
   ```
   The API and SQLite database (`campusconnect.db`) will start on `http://localhost:5000`.
2. Open `frontend/index.html` in your browser.
3. Log in using any demo credential:
   - **Student:** `STU001` / `student123`
   - **Coordinator:** `COORD001` / `coord123`
   - **Trainer:** `TRAIN001` / `trainer123`
4. Click **Live Database** in the sidebar to view all live SQLite tables and persisted rows.

## Deploying to GitHub Pages + Render
1. Push this folder to a GitHub repository.
2. Deploy `backend/` on **Render.com** (Build: `npm install`, Start: `node server.js`).
3. Update `API_BASE` in `frontend/index.html` with your Render URL and commit.
4. Enable **GitHub Pages** in repository **Settings → Pages** pointing to `/frontend` (or move `index.html` to root).
