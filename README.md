# MERN Stack Development (`R1US701B`) — Complete Lab Guide

**Student:** Shruti  
**Admission No:** `23SCSE1011712`  
**Section:** `52`  
**University:** Galgotias University, Greater Noida  

---

## Global Prerequisites (System Requirements)

| Tool | Required For | Notes |
|---|---|---|
| **Web Browser** (Chrome / Safari / Edge) | Exp 1–4, 7–9, 11–12 | Required to view HTML/React apps |
| **Node.js (v18+) & npm** | Exp 4–9, 12 (and optional local server for Exp 11) | Run `node -v` and `npm -v` to verify |
| **MongoDB Community Server** (`mongod` on `127.0.0.1:27017`) | Exp 5, 6, 7, 8, 9 | Must be running before starting any backend (`npm start`), unless using a MongoDB Atlas `DATABASE_URL` in `.env` |
| **Postman / Thunder Client / `curl`** | Exp 5, 6 (and API testing in Exp 7–9) | Exp 5 & 6 are backend-only APIs with no frontend UI |
| **OpenWeatherMap API Key** | Exp 3 | Required for live weather fetch in `Experiment-03-Weather-Info-System/index.html` |

> **Important Note on `node_modules`:** Code folders are clean and do not ship with `node_modules`. For any Node/React folder, run `npm install` inside that folder once before running `npm start` or `npm run dev`.

---

## Quick Overview Table

| Exp | Folder Name | Type | Frontend Port | Backend Port | MongoDB Needed? |
|---|---|---|---|---|---|
| 1 | `Experiment-01-Portfolio-Homepage` | Static HTML/CSS | Direct file (`index.html`) | — | No |
| 2 | `Experiment-02-College-Website` | Static HTML/CSS | Direct file (`index.html`) | — | No |
| 3 | `Experiment-03-Weather-Info-System` | HTML/CSS/JS + Fetch API | Direct file (`index.html`) | — | No |
| 4 | `Experiment-04-Student-Portal-Router` | React 18 + Router v6 (Vite) | `5173` | — | No |
| 5 | `Experiment-05-Online-Library-REST-API` | Node + Express + MongoDB API | — (API only) | `4005` | **Yes** |
| 6 | `Experiment-06-JWT-Auth-API` | Node + Express + JWT + MongoDB | — (API only) | `4006` | **Yes** |
| 7 | `Experiment-07-Employee-Document-Management` | Full-Stack MERN + Multer | `5175` | `4007` | **Yes** |
| 8 | `Experiment-08-Student-Course-Registration` | Full-Stack MERN | `5176` | `4008` | **Yes** |
| 9 | `Experiment-09-LibraTrack-MERN-App` | Full-Stack MERN (Production) | `5177` | `4009` | **Yes** |
| 10 | `Experiment-10-Cloud-Deployment-Report` | Deployment Configs & Report | Docs/Config only | — | Atlas (for deploy) |
| 11 | `Experiment-11-Student-Info-ES6` | HTML + CSS + ES6 Modules | Local HTTP server (e.g. `5500`/`8080`) | — | No |
| 12 | `Experiment-12-Student-Dashboard-Components` | React 18 Components (Vite) | `5173` | — | No |

---

## Experiment-Wise Detailed Guide

### Experiment 1 — Personal Portfolio Homepage (HTML5 Semantic Elements)
- **Folder:** `Experiment-01-Portfolio-Homepage/`
- **Files:** `index.html`
- **Kaise Run Hoga:**
  - Double-click `Experiment-01-Portfolio-Homepage/index.html` (or open in any browser).
  - No `npm install`, no server, no database needed.
- **Kya Hoga (Features):**
  - Semantic HTML5 structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) displaying Shruti's profile, education, skills, projects, and `mailto:shruti0916choudhary@gmail.com` link.
- **Kya Nahi Hoga:**
  - Backend form submission or database persistence nahi hai; contact section static email/phone links dikhata hai.

---

### Experiment 2 — Responsive College Website Homepage (Flexbox & CSS Grid)
- **Folder:** `Experiment-02-College-Website/`
- **Files:** `index.html`
- **Kaise Run Hoga:**
  - Open `Experiment-02-College-Website/index.html` in a browser.
- **Kya Hoga (Features):**
  - Flexbox navigation bar, hero banner (`Explore More` button linking to `galgotiasuniversity.edu.in`), 3-column CSS Grid for `Our Schools`, Flexbox `Campus Gallery`, and responsive mobile breakpoints (`768px`, `480px`).
- **Kya Nahi Hoga:**
  - Agar internet off hai toh Unsplash background/gallery photos load nahi hongi (HTML/CSS layout fir bhi kaam karega). Multi-page routing nahi hai (single-page anchor links hain).

---

### Experiment 3 — Weather Information System (Fetch API & OpenWeather API)
- **Folder:** `Experiment-03-Weather-Info-System/`
- **Files:** `index.html`
- **Setup Before Running:**
  - `index.html` me line 401 par `const apiKey = "YOUR_API_KEY";` hai — isme apni valid OpenWeatherMap API key daalein.
- **Kaise Run Hoga:**
  - API key daalne ke baad `Experiment-03-Weather-Info-System/index.html` ko browser me open karein, city name enter karein, aur **Search** (ya Enter) dabayein.
- **Kya Hoga (Features):**
  - Live current temperature, feels-like, humidity, wind speed, visibility, pressure, cloudiness, sunrise/sunset timings, aur 5-day weather forecast cards render hote hain.
- **Kya Nahi Hoga:**
  - Agar `"YOUR_API_KEY"` replace nahi kiya ya internet nahi hai, toh live weather data nahi aayega aur `"City not found. Please try again!"` error message dikhega.

---

### Experiment 4 — Student Portal with React Router (`StudentDesk 2.0`)
- **Folder:** `Experiment-04-Student-Portal-Router/frontend/`
- **Kaise Run Hoga:**
  ```bash
  cd Experiment-04-Student-Portal-Router/frontend
  npm install
  npm run dev
  ```
  Browser me Vite URL open karein (default `http://localhost:5173`).
- **Kya Hoga (Features):**
  - Split Login & New Student Sign Up portal (`/login`) pre-configured for **Shruti (`23SCSE1011712`, Sec 52)**, Lab Coordinator (`Ananya Sharma`), aur Faculty Mentor (`Dr. R. K. Verma`).
  - Protected routes (`/dashboard`, `/courses`, `/courses/:courseId`, `/profile`) using `ProtectedRoute` + `Outlet`.
  - Light/Dark theme toggle, EN/Hindi language switch, live course search/category filter, aur editable profile page.
- **Kya Nahi Hoga:**
  - Yeh frontend-only React Router experiment hai: backend/MongoDB nahi hai, isliye page refresh karne par in-memory login state reset ho kar `/login` par wapas aa jayega.

---

### Experiment 5 — Online Library REST API (Collaborative API Design)
- **Folder:** `Experiment-05-Online-Library-REST-API/`
- **Files:** `API_SPEC.md`, `backend/`
- **Kaise Run Hoga:**
  1. Ensure MongoDB local server (`127.0.0.1:27017`) chal raha hai.
  2. Start backend:
     ```bash
     cd Experiment-05-Online-Library-REST-API/backend
     npm install
     npm start
     ```
  3. Server runs at `http://localhost:4005/api/v1`.
- **Main Endpoints (`API_SPEC.md`):**
  - `GET /api/v1/health`
  - `POST /api/v1/books`, `GET /api/v1/books?search=&category=&page=1&limit=10`, `GET/PUT/DELETE /api/v1/books/:id`
  - `POST /api/v1/members`, `GET /api/v1/members`, `GET /api/v1/members/:id`
  - `POST /api/v1/borrow/issue`, `PUT /api/v1/borrow/return/:id`, `GET /api/v1/borrow`
- **Kya Hoga:**
  - Book CRUD, regex search + pagination, atomic copy decrement (`availableCopies > 0`), duplicate active borrow prevention (`409`), aur book return par stock increment.
- **Kya Nahi Hoga:**
  - Isme frontend UI aur JWT login middleware nahi hai — testing `curl` ya Postman se karni hogi. Bina running MongoDB ke server start nahi hoga.

---

### Experiment 6 — Login and Registration APIs with JWT Authentication
- **Folder:** `Experiment-06-JWT-Auth-API/backend/`
- **Kaise Run Hoga:**
  1. Ensure MongoDB (`127.0.0.1:27017`) chal raha hai.
  2. Start backend:
     ```bash
     cd Experiment-06-JWT-Auth-API/backend
     npm install
     npm start
     ```
  3. Server runs at `http://localhost:4006/api/v1/auth`.
- **Main Endpoints:**
  - `POST /api/v1/auth/register` — Password `bcryptjs` (10 rounds) se hash hota hai aur JWT token return hota hai.
  - `POST /api/v1/auth/login` — Credentials verify karke JWT token deta hai.
  - `GET /api/v1/auth/profile` — Protected route (`Authorization: Bearer <token>`, missing/invalid token par `401`).
  - `GET /api/v1/auth/admin` — Role-guarded route (`role === "admin"` zaroori; student token par `403`).
- **Kya Nahi Hoga:**
  - Isme frontend UI nahi hai — Postman/`curl` se test karna hoga. Bina MongoDB ke chalne par connection error aayega.

---

### Experiment 7 — Employee Document Management System (MERN + Multer)
- **Folder:** `Experiment-07-Employee-Document-Management/` (`backend/` + `frontend/`)
- **Kaise Run Hoga:**
  1. Ensure MongoDB (`127.0.0.1:27017`) chal raha hai.
  2. **Terminal 1 (Backend — port `4007`):**
     ```bash
     cd Experiment-07-Employee-Document-Management/backend
     npm install
     npm start
     ```
  3. **Terminal 2 (Frontend — port `5175`):**
     ```bash
     cd Experiment-07-Employee-Document-Management/frontend
     npm install
     npm run dev
     ```
  4. Browser me `http://localhost:5175` open karein. First time **Register** tab use karke account create karein (default values Shruti / `EMP1712` prefilled hain).
- **Kya Hoga (Features):**
  - JWT-protected upload (`POST /api/v1/documents/upload`), search & category filter (`GET /api/v1/documents`), safe download (`GET /api/v1/documents/:id/download`), aur delete (`DELETE /api/v1/documents/:id`).
  - Sirf `.pdf`, `.docx`, `.png`, `.jpg/.jpeg` (max **5 MB**) allowed hain; `.exe` ya unsupported files `HTTP 400` se reject hoti hain.
- **Kya Nahi Hoga:**
  - Backend start kiye bina frontend login/upload kaam nahi karega. Uploaded files local `backend/uploads/` folder me save hoti hain (cloud S3 storage nahi hai).

---

### Experiment 8 — Student Course Registration System (MERN)
- **Folder:** `Experiment-08-Student-Course-Registration/` (`backend/` + `frontend/`)
- **Kaise Run Hoga:**
  1. Ensure MongoDB (`127.0.0.1:27017`) chal raha hai.
  2. **Terminal 1 (Backend — port `4008`):**
     ```bash
     cd Experiment-08-Student-Course-Registration/backend
     npm install
     npm start
     ```
     *(Startup par 5 semester courses automatically MongoDB me seed ho jate hain.)*
  3. **Terminal 2 (Frontend — port `5176`):**
     ```bash
     cd Experiment-08-Student-Course-Registration/frontend
     npm install
     npm run dev
     ```
  4. Browser me `http://localhost:5176` open karein aur **Register & Enter** (prefilled for Shruti `23SCSE1011712`) par click karein.
- **Kya Hoga (Features):**
  - Live Course Catalog (`/catalog`) with real-time seat count updates.
  - Duplicate enrollment protection (`409 Conflict`), seat capacity check, aur **24-credit limit** validation.
  - My Registered Courses (`/my-courses`) page showing total credits and **Drop Course** functionality.
- **Kya Nahi Hoga:**
  - Admin course creation UI nahi hai (courses `seedCourses.js` se automatically populate hote hain). Backend ke bina catalog load nahi hoga.

---

### Experiment 9 — LibraTrack Production-Ready MERN Application
- **Folder:** `Experiment-09-LibraTrack-MERN-App/` (`backend/` + `frontend/`)
- **Kaise Run Hoga:**
  1. Ensure MongoDB (`127.0.0.1:27017`) chal raha hai.
  2. **Terminal 1 (Backend — port `4009`):**
     ```bash
     cd Experiment-09-LibraTrack-MERN-App/backend
     npm install
     npm start
     ```
     *(Startup par 5 books aur ek Librarian Admin user automatically seed ho jata hai: `librarian@galgotiasuniversity.edu.in` / `admin123`.)*
  3. **Terminal 2 (Frontend — port `5177`):**
     ```bash
     cd Experiment-09-LibraTrack-MERN-App/frontend
     npm install
     npm run dev
     ```
  4. Browser me `http://localhost:5177` open karein:
     - **Student flow:** Register/Login as Shruti (`23SCSE1011712`) -> Catalog se book issue karein -> `My Issued Books` se return karein.
     - **Admin flow:** `librarian@galgotiasuniversity.edu.in` / `admin123` se login karein -> `Admin` tab par new books add/delete karein.
- **Kya Hoga (Features):**
  - `helmet` security headers, `express-rate-limit` (100 req / 15 min on auth), strict `CLIENT_URL` CORS allowlist, `100kb` JSON limit, `/api/v1/health` probe, JWT interceptors, aur Student/Admin role separation.
- **Kya Nahi Hoga:**
  - Agar aap frontend ko `5177` ke alawa kisi aur port par chalayenge toh CORS block karega jab tak `backend/.env` me `CLIENT_URL` update na karein.

---

### Experiment 10 — Cloud Deployment Configuration & Report (MongoDB Atlas, Render, Vercel/Netlify)
- **Folder:** `Experiment-10-Cloud-Deployment-Report/`
- **Files:** `DEPLOYMENT_REPORT.md`, `render.yaml`, `vercel.json`, `public/_redirects`, `corsOptions.js`
- **Kaise Use Hoga:**
  - Yeh **deployment config + report folder** hai (`Experiment-09-LibraTrack-MERN-App` ko cloud par deploy karne ke liye).
  - `DEPLOYMENT_REPORT.md` me MongoDB Atlas, Render (`render.yaml`), aur Vercel (`vercel.json`) / Netlify (`public/_redirects`) ke complete provisioning steps aur environment variables documented hain.
- **Kya Nahi Hoga:**
  - Is folder ke andar koi runnable Node/React app ya `package.json` nahi hai — yeh sirf deployment descriptors aur report files rakhta hai. Live cloud URLs (`libratrack-sc.vercel.app`, `libratrack-sc-api.onrender.com`) tabhi live chalenge jab aap GitHub repo push karke Render/Vercel par deploy karengi.

---

### Experiment 11 — Responsive Student Information Webpage (ES6+ Features)
- **Folder:** `Experiment-11-Student-Info-ES6/`
- **Files:** `index.html`, `css/style.css`, `js/data.js`, `js/Student.js`, `js/main.js`
- **Kaise Run Hoga:**
  - Kyunki `index.html` me `<script type="module" src="js/main.js">` use hua hai, ise **local HTTP server** ke through open karein:
    ```bash
    cd Experiment-11-Student-Info-ES6
    npx serve .
    ```
    (Ya Python se `python3 -m http.server 8080` aur `http://localhost:8080` open karein, ya VS Code **Live Server** use karein.)
- **Kya Hoga (Features):**
  - ES6 `Person` base class & `Student` subclass (`extends`, `super`), default/rest/spread operators, `Map` branch-wise CGPA summary, `Set` unique skills count, `Promise` + `async/await`, `map`/`filter`/`reduce`, aur live Add Student form + search/branch filter/sort.
- **Kya Nahi Hoga:**
  - **Double-click (`file://` protocol) se directly open karne par ES6 modules CORS error dekar load nahi honge** — HTTP server zaroori hai. Naye added students refresh par reset ho jate hain (in-memory array hai, backend nahi).

---

### Experiment 12 — Component-Based Student Dashboard (React)
- **Folder:** `Experiment-12-Student-Dashboard-Components/frontend/`
- **Files:** `src/App.jsx`, `src/data/studentData.js`, `src/components/` (`Header.jsx`, `Sidebar.jsx`, `ProfileCard.jsx`, `CourseList.jsx`, `Footer.jsx`)
- **Kaise Run Hoga:**
  ```bash
  cd Experiment-12-Student-Dashboard-Components/frontend
  npm install
  npm run dev
  ```
  Browser me Vite URL (`http://localhost:5173`) open karein.
- **Kya Hoga (Features):**
  - Five modular React components (`Header`, `Sidebar`, `ProfileCard`, `CourseList`, `Footer`) synced via props & state for **Shruti (`23SCSE1011712`, Sec 52)**, with live search, sidebar tab switching (`Overview`, `Course List`, `Student Profile`), aur status filter (`All`, `Active`, `Completed`).
- **Kya Nahi Hoga:**
  - Backend ya login authentication nahi hai; course/profile data static `studentData.js` se aata hai.
