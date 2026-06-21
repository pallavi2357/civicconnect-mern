# CivicConnect — Smart Community Issue Reporting Portal

A full-stack **MERN** application (MongoDB, Express, React, Node.js) that lets
citizens report public issues (potholes, garbage, broken streetlights, water
leakage, damaged roads, etc.) and lets municipal authorities track and resolve
them.

Built as a final-year student internship project.

---

## Tech Stack

| Layer       | Technology                                 |
| ----------- | ------------------------------------------ |
| Frontend    | React 18 + Vite, React Router, Axios       |
| Styling     | Hand-written CSS (no Tailwind / UI kits)   |
| Backend     | Node.js + Express                          |
| Database    | MongoDB + Mongoose                         |
| Auth        | JWT (access tokens) + bcrypt password hash |
| File upload | Multer (local `server/uploads/` folder)    |

---

## Folder Structure

```
civicconnect-mern/
├── server/                 # Express API
│   ├── config/db.js
│   ├── models/             # Mongoose schemas
│   ├── middleware/         # auth, error handler, upload
│   ├── controllers/        # route logic
│   ├── routes/             # /api/auth, /api/issues, /api/admin
│   ├── uploads/            # uploaded issue photos (gitignored)
│   ├── .env.example
│   ├── server.js
│   └── package.json
└── client/                 # React frontend (Vite)
    ├── public/
    ├── src/
    │   ├── api/            # axios instance + endpoint helpers
    │   ├── components/     # Navbar, IssueCard, StatusBadge, ProtectedRoute, ...
    │   ├── context/        # AuthContext
    │   ├── pages/          # Home, Login, Register, Report, MyIssues, IssueDetail, Admin, Dashboard
    │   ├── styles/         # global.css, components.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    └── package.json
```

---

## Quick Start

### 1. Prerequisites

- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017/civicconnect`)
  or a free MongoDB Atlas cluster URI.

### 2. Backend

```bash
cd server
cp .env.example .env        # fill in MONGO_URI and JWT_SECRET
npm install
npm run dev                 # starts on http://localhost:5000
```

### 3. Frontend

```bash
cd client
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                 # starts on http://localhost:5173
```

### 4. Promote a user to admin

After registering a normal account, open a Mongo shell and run:

```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } });
```

Admins see the **Admin** link in the navbar and can update issue statuses.

---

## Features

**Citizen**
- Register / login (JWT)
- Report a new issue with category, description, location, and a photo
- View list of own reports with current status
- View issue detail page with status history

**Admin**
- See all reported issues with filters (status, category)
- Update status: `Pending` → `In Progress` → `Resolved` (or `Rejected`)
- Add resolution notes
- Dashboard with simple stats (counts per status / category)

**General**
- Responsive layout (mobile + desktop)
- Loading states and error messages on every async action
- Form validation (client + server)
- Protected routes (citizen and admin)

---

## API Overview

| Method | Endpoint                       | Auth        | Purpose                       |
| ------ | ------------------------------ | ----------- | ----------------------------- |
| POST   | `/api/auth/register`           | public      | Create account                |
| POST   | `/api/auth/login`              | public      | Get JWT                       |
| GET    | `/api/auth/me`                 | user        | Current user                  |
| GET    | `/api/issues`                  | user        | List own issues               |
| POST   | `/api/issues`                  | user        | Create issue (multipart/form) |
| GET    | `/api/issues/:id`              | user        | Issue detail                  |
| GET    | `/api/admin/issues`            | admin       | List all issues + filters     |
| PATCH  | `/api/admin/issues/:id/status` | admin       | Update status + note          |
| GET    | `/api/admin/stats`             | admin       | Dashboard stats               |

---

## Notes for Reviewers

- All code is written from scratch — no UI kits, no template starters.
- CSS uses BEM-style class names and a single CSS variable theme.
- Error handling uses a central Express error middleware + a frontend
  toast helper.
- Passwords are hashed with bcrypt (10 rounds). JWTs expire in 7 days.
- Uploaded files are stored on disk under `server/uploads/` and served
  statically at `/uploads/<filename>`. Swap for S3 in production.
