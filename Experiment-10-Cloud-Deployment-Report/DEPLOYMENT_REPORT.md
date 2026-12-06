# Cloud Deployment Report — LibraTrack MERN Stack Application (Experiment 10)

**Student:** Shruti (`23SCSE1011712`, Section 52)
**Course:** MERN Stack Development (`R1US701B`) — Galgotias University
**Target Application:** LibraTrack Campus Library Management System (Experiment 9)

---

## 1. Application Architecture

The application follows a three-tier cloud architecture separating static client delivery, stateless REST API logic, and managed cloud database persistence:

- **Frontend Tier (Vercel / Netlify):** Hosts the compiled React 18 + Vite static bundle (`dist/`). Uses SPA fallback routing (`vercel.json` rewrites and `_redirects`) so React Router v6 routes (`/catalog`, `/my-books`, `/login`) resolve cleanly on browser refresh.
- **Backend Tier (Render Web Service):** Runs the Node.js + Express REST API (`backend/index.js`) with `helmet` HTTP security headers, `express-rate-limit`, `cors` origin allowlisting, JWT verification middleware, and `/api/v1/health` monitoring.
- **Database Tier (MongoDB Atlas M0 Cluster):** Stores `users`, `books`, and `borrows` collections over TLS (`mongodb+srv://`), connected through Mongoose using the `DATABASE_URL` environment variable.

```text
[Client Browser (HTTPS)]
        |
        +---> [Vercel / Netlify Edge CDN] (React SPA Static Bundle)
        |
        +---> [Render Web Service] (Express API + JWT Auth + CORS + Helmet)
        |
        +---> [MongoDB Atlas Cluster] (Users, Books, Borrows)
```

---

## 2. Cloud Provisioning Steps

### 2.1 MongoDB Atlas Setup
1. Create a free M0 cluster in MongoDB Atlas (`ap-south-1` Mumbai region for low latency).
2. Create a database user with `readWrite` permissions (`libratrack_shruti`) under **Database Access**.
3. Configure **Network Access** IP allowlist for Render outbound connections and copy the `mongodb+srv://` connection string.

### 2.2 Render Backend Deployment
1. Connect the GitHub repository (`backend/` root directory) using `render.yaml`.
2. Set Build Command to `npm install` and Start Command to `node index.js`.
3. Set Health Check Path to `/api/v1/health`.
4. Add secret environment variables (`DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, `JWT_EXPIRES_IN`).

### 2.3 Vercel / Netlify Frontend Deployment
1. Set Root Directory to `frontend/`, Build Command to `npm run build`, and Output Directory to `dist`.
2. Configure `VITE_API_BASE_URL=https://libratrack-sc-api.onrender.com/api/v1`.
3. Include `vercel.json` (for Vercel) and `public/_redirects` (for Netlify) to support client-side routing.

---

## 3. Environment Variables & Secrets Configuration

| Variable | Service | Purpose |
|---|---|---|
| `PORT` | Render Backend | Listening HTTP port (`4009` or platform injected) |
| `DATABASE_URL` | Render Backend | MongoDB Atlas `mongodb+srv://` URI |
| `JWT_SECRET` | Render Backend | HMAC SHA-256 secret key for signing JWT access tokens |
| `JWT_EXPIRES_IN` | Render Backend | Token validity window (`24h`) |
| `CLIENT_URL` | Render Backend | Allowed frontend origin for strict CORS policy |
| `VITE_API_BASE_URL` | Vercel / Netlify | Production API endpoint consumed by Axios client |

---

## 4. Security Measures & CORS Hardening

- **JWT Authentication & Role Guards:** Passwords are hashed using `bcryptjs` (10 salt rounds). Protected endpoints require `Authorization: Bearer <token>`, while catalog mutation routes (`/api/v1/books` POST/DELETE) require `role === "admin"`.
- **Strict Origin Allowlist (CORS):** `corsOptions.js` restricts cross-origin browser requests exclusively to `CLIENT_URL`, rejecting unknown origins.
- **HTTP Security Headers & Rate Limiting:** `helmet()` attaches `X-Content-Type-Options`, `X-Frame-Options`, and HSTS headers; `express-rate-limit` caps `/api/v1/auth` requests at 100 requests per 15-minute window.
- **Payload Bound & Centralized Errors:** `express.json({ limit: "100kb" })` caps JSON body sizes and `errorHandler.js` prevents stack-trace leakage.

---

## 5. Deployment Targets

- **Frontend (Vercel):** `https://libratrack-sc.vercel.app`
- **Frontend (Netlify Mirror):** `https://libratrack-sc.netlify.app`
- **Backend API (Render):** `https://libratrack-sc-api.onrender.com/api/v1`
