# MERN Stack Development (`R1US701B`) — Complete Step-by-Step Lab Manual

**Student:** Shruti  
**Admission No:** `23SCSE1011712`  
**Section:** `52`  
**University:** Galgotias University, Greater Noida  
**GitHub Repository:** https://github.com/ubosachin/shruti-exp.git

---

## Step 0: Clone & Common Prerequisites (Ek Baar Setup)

### 1. Repository Clone Karein
```bash
git clone https://github.com/ubosachin/shruti-exp.git
cd shruti-exp
```

### 2. Software Check Karein
```bash
node -v        # Node.js v18+ hona chahiye (Exp 4-9, 12 ke liye)
npm -v         # npm hona chahiye
mongod --version   # MongoDB Community Server (Exp 5-9 ke liye)
```

### 3. MongoDB Start Karein (Sirf Exp 5, 6, 7, 8, 9 Ke Liye Zaroori)
Agar local MongoDB chalani ho:
- **macOS (Homebrew):**
  ```bash
  brew services start mongodb-community
  ```
- **Ubuntu / Linux:**
  ```bash
  sudo systemctl start mongod
  ```
- **Windows:** Services app me `MongoDB Server (MongoDB)` start karein (ya `net start MongoDB`).
- **Verify MongoDB:**
  ```bash
  mongosh --eval "db.runCommand({ ping: 1 })"
  # Output: { ok: 1 }
  ```
*(Note: Agar local MongoDB nahi hai, toh kisi bhi backend ke `.env` me MongoDB Atlas ki `DATABASE_URL=mongodb+srv://...` daal kar chala sakte hain.)*

---

## Quick Overview Table

| Exp | Folder Name | Type | Frontend URL | Backend URL | MongoDB? |
|---|---|---|---|---|---|
| 1 | `Experiment-01-Portfolio-Homepage` | Static HTML5/CSS3 | File open (`index.html`) | — | No |
| 2 | `Experiment-02-College-Website` | Static HTML5/CSS3 | File open (`index.html`) | — | No |
| 3 | `Experiment-03-Weather-Info-System` | HTML + Fetch API | File open (`index.html`) | — | No |
| 4 | `Experiment-04-Student-Portal-Router` | React 18 + Router v6 | `http://localhost:5173` | — | No |
| 5 | `Experiment-05-Online-Library-REST-API` | Node + Express API | — (API only) | `http://localhost:4005/api/v1` | **Yes** |
| 6 | `Experiment-06-JWT-Auth-API` | Node + Express + JWT | — (API only) | `http://localhost:4006/api/v1/auth` | **Yes** |
| 7 | `Experiment-07-Employee-Document-Management` | MERN + Multer | `http://localhost:5175` | `http://localhost:4007/api/v1` | **Yes** |
| 8 | `Experiment-08-Student-Course-Registration` | MERN Stack | `http://localhost:5176` | `http://localhost:4008/api/v1` | **Yes** |
| 9 | `Experiment-09-LibraTrack-MERN-App` | Production MERN | `http://localhost:5177` | `http://localhost:4009/api/v1` | **Yes** |
| 10 | `Experiment-10-Cloud-Deployment-Report` | Cloud Docs & Config | Docs/Manifests only | — | Atlas (for deploy) |
| 11 | `Experiment-11-Student-Info-ES6` | HTML + ES6 Modules | `http://localhost:8080` | — | No |
| 12 | `Experiment-12-Student-Dashboard-Components` | React 18 Components | `http://localhost:5173` | — | No |

---

## Experiment 1 — Personal Portfolio Homepage (HTML5 Semantic Elements)

- **Folder:** `Experiment-01-Portfolio-Homepage/`
- **Files:** `index.html`

### Step-by-Step Kaise Run Hoga
1. File Explorer / Finder me `Experiment-01-Portfolio-Homepage/` folder kholein.
2. `index.html` par double-click karein (ya Chrome/Safari me open karein).
3. Terminal se open karne ke liye:
   ```bash
   # macOS:
   open Experiment-01-Portfolio-Homepage/index.html
   # Windows:
   start Experiment-01-Portfolio-Homepage/index.html
   ```
4. Top navbar links (`Home`, `Education`, `Skills`, `Projects`, `Contact`) par click karke smooth scrolling test karein.

- **Kya Hoga:** Semantic HTML5 portfolio (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) Shruti ki details aur `mailto:shruti0916choudhary@gmail.com` ke saath render hoga.
- **Kya Nahi Hoga:** Koi backend, database, ya contact form submission nahi hai (static HTML/CSS page hai).

---

## Experiment 2 — Responsive College Website Homepage (Flexbox & CSS Grid)

- **Folder:** `Experiment-02-College-Website/`
- **Files:** `index.html`

### Step-by-Step Kaise Run Hoga
1. `Experiment-02-College-Website/index.html` ko browser me open karein:
   ```bash
   # macOS:
   open Experiment-02-College-Website/index.html
   # Windows:
   start Experiment-02-College-Website/index.html
   ```
2. Browser window ko resize karke (ya DevTools `Cmd+Opt+I` / `F12` -> Mobile view) responsive layout check karein (`768px` par 2 columns aur `480px` par 1 column).
3. Hero section me **Explore More** button click karne par `https://www.galgotiasuniversity.edu.in/` open hota hai.

- **Kya Hoga:** Flexbox navbar, hero banner, 3-column CSS Grid (`Our Schools`), aur Flexbox `Campus Gallery` render hoga.
- **Kya Nahi Hoga:** Offline hone par Unsplash URLs se images load nahi hongi; alag routes nahi hain (single-page layout hai).

---

## Experiment 3 — Weather Information System (Fetch API & OpenWeather API)

- **Folder:** `Experiment-03-Weather-Info-System/`
- **Files:** `index.html`

### Step-by-Step Kaise Run Hoga
1. **API Key Set Karein (Zaroori):**
   - `Experiment-03-Weather-Info-System/index.html` open karein.
   - Line `401` par `const apiKey = "YOUR_API_KEY";` dhoondein.
   - `"YOUR_API_KEY"` ki jagah apni OpenWeatherMap API key paste karein aur file save karein.
2. **Browser me Open Karein:**
   ```bash
   open Experiment-03-Weather-Info-System/index.html
   ```
3. **Test Karein:**
   - Search box me city name (e.g., `Greater Noida` ya `Delhi`) type karein.
   - **Search** button click karein (ya `Enter` dabayein).

- **Kya Hoga:** Live temperature, feels like, humidity, wind speed, visibility, pressure, cloudiness, sunrise/sunset timings, aur 5-day forecast cards dikhenge.
- **Kya Nahi Hoga:** Bina valid OpenWeather API key daale (ya internet ke bina) live data nahi aayega aur `"City not found. Please try again!"` error dikhega.

---

## Experiment 4 — Student Portal Using React Router (`StudentDesk 2.0`)

- **Folder:** `Experiment-04-Student-Portal-Router/frontend/`

### Step-by-Step Kaise Run Hoga
1. Frontend folder me jaayein:
   ```bash
   cd Experiment-04-Student-Portal-Router/frontend
   ```
2. Dependencies install karein:
   ```bash
   npm install
   ```
3. Vite development server start karein:
   ```bash
   npm run dev
   ```
4. Terminal me dikhe URL (usually `http://localhost:5173`) ko browser me open karein (automatically `/login` par redirect hoga).
5. **Portal Use Karein:**
   - **Student Portal** card selected hai (`23SCSE1011712` / Shruti prefilled) — **Enter Student Portal** button click karein (ya `Lab Coordinator` / `Faculty Mentor` card select karein, ya `New Student Sign Up` tab try karein).
   - Sidebar se **Dashboard** (`/dashboard`), **Registered Courses** (`/courses`), **Inspect / Open Details** (`/courses/R1US701B`), aur **Student Profile** (`/profile`) test karein.
   - Top bar se `EN/HI` language toggle aur Light/Dark theme toggle test karein.

- **Kya Hoga:** Full React Router v6 client-side navigation + `ProtectedRoute` guard + toast notifications chalenge.
- **Kya Nahi Hoga:** Backend/MongoDB connected nahi hai — browser page refresh (`F5`) karne par React memory state reset ho kar wapas `/login` par chala jayega.

---

## Experiment 5 — Online Library REST API (Node.js + Express + MongoDB)

- **Folder:** `Experiment-05-Online-Library-REST-API/`
- **Files:** `API_SPEC.md`, `backend/`

### Step-by-Step Kaise Run Hoga
1. Ensure karein ki MongoDB (`127.0.0.1:27017`) chal raha hai (Step 0 dekhein).
2. Backend folder me jaayein aur `.env` banayein:
   ```bash
   cd Experiment-05-Online-Library-REST-API/backend
   cp .env.example .env
   ```
3. Dependencies install karein:
   ```bash
   npm install
   ```
4. Server start karein:
   ```bash
   npm start
   ```
   Output dikhega: `MongoDB connected for Online Library REST API` aur `Online Library API running on port 4005`.
5. **Doosre Terminal (ya Postman) se APIs Test Karein:**
   - **Step 5a — Health Check:**
     ```bash
     curl http://localhost:4005/api/v1/health
     ```
   - **Step 5b — Book Add Karein (`201 Created`):**
     ```bash
     curl -X POST http://localhost:4005/api/v1/books \
       -H "Content-Type: application/json" \
       -d '{"title":"Full-Stack React & Node","author":"Anthony Accomazzo","isbn":"978-0991344628","category":"Web Development","totalCopies":4}'
     ```
   - **Step 5c — Books Search Karein (`200 OK`):**
     ```bash
     curl "http://localhost:4005/api/v1/books?search=React"
     ```
   - **Step 5d — Member Register Karein (`201 Created`):**
     ```bash
     curl -X POST http://localhost:4005/api/v1/members \
       -H "Content-Type: application/json" \
       -d '{"name":"Shruti","email":"shruti0916choudhary@gmail.com","admissionNo":"23SCSE1011712","department":"CSE"}'
     ```
   - **Step 5e — Book Issue & Return (`<BOOK_ID>`, `<MEMBER_ID>`, `<BORROW_ID>` JSON response se copy karein):**
     ```bash
     curl -X POST http://localhost:4005/api/v1/borrow/issue \
       -H "Content-Type: application/json" \
       -d '{"bookId":"<BOOK_ID>","memberId":"<MEMBER_ID>","days":14}'

     curl -X PUT http://localhost:4005/api/v1/borrow/return/<BORROW_ID>
     ```

- **Kya Hoga:** Sabhi CRUD, search, pagination, atomic copy decrement, aur return endpoints MongoDB ke saath kaam karenge.
- **Kya Nahi Hoga:** Is experiment me koi frontend UI ya JWT login nahi hai; browser me sirf `/api/v1/health` aur GET routes dikhenge, POST/PUT ke liye `curl`/Postman use karna hoga.

---

## Experiment 6 — Login & Registration APIs Using JWT Authentication

- **Folder:** `Experiment-06-JWT-Auth-API/backend/`

### Step-by-Step Kaise Run Hoga
1. Ensure karein ki MongoDB (`127.0.0.1:27017`) chal raha hai.
2. Backend folder me jaayein aur `.env` banayein:
   ```bash
   cd Experiment-06-JWT-Auth-API/backend
   cp .env.example .env
   ```
3. Dependencies install karein aur server start karein:
   ```bash
   npm install
   npm start
   ```
   Output: `MongoDB connected for JWT Auth API` aur `JWT Auth API running on port 4006`.
4. **Doosre Terminal / Postman se Test Karein:**
   - **Step 4a — Student Register (`201` + JWT token milega):**
     ```bash
     curl -X POST http://localhost:4006/api/v1/auth/register \
       -H "Content-Type: application/json" \
       -d '{"name":"Shruti","email":"shruti0916choudhary@gmail.com","password":"password123","role":"student","admissionNo":"23SCSE1011712"}'
     ```
   - **Step 4b — Login (`200` + JWT token):**
     ```bash
     curl -X POST http://localhost:4006/api/v1/auth/login \
       -H "Content-Type: application/json" \
       -d '{"email":"shruti0916choudhary@gmail.com","password":"password123"}'
     ```
   - **Step 4c — Bina Token Protected Profile (`401 Unauthorized`):**
     ```bash
     curl http://localhost:4006/api/v1/auth/profile
     ```
   - **Step 4d — Student JWT ke Saath Profile (`200 OK`) & Admin Route (`403 Forbidden`):**
     ```bash
     curl http://localhost:4006/api/v1/auth/profile -H "Authorization: Bearer <STUDENT_TOKEN>"
     curl http://localhost:4006/api/v1/auth/admin -H "Authorization: Bearer <STUDENT_TOKEN>"
     ```
   - **Step 4e — Admin Register & Admin Route (`200 OK`):**
     ```bash
     curl -X POST http://localhost:4006/api/v1/auth/register \
       -H "Content-Type: application/json" \
       -d '{"name":"SCSE Admin","email":"admin@galgotiasuniversity.edu.in","password":"adminpassword123","role":"admin","admissionNo":"FAC001"}'
     # Login se mila <ADMIN_TOKEN> use karein:
     curl http://localhost:4006/api/v1/auth/admin -H "Authorization: Bearer <ADMIN_TOKEN>"
     ```

- **Kya Hoga:** `bcryptjs` password hashing, HS256 JWT signing/verification, `401` missing/invalid token guard, aur `403`/`200` role guard kaam karega.
- **Kya Nahi Hoga:** Koi frontend UI nahi hai — API testing `curl`/Postman se karni hogi.

---

## Experiment 7 — Employee Document Management System (MERN + Multer)

- **Folder:** `Experiment-07-Employee-Document-Management/` (`backend/` + `frontend/`)

### Step-by-Step Kaise Run Hoga
1. Ensure karein ki MongoDB (`127.0.0.1:27017`) chal raha hai.
2. **Terminal 1 — Backend Start Karein (Port `4007`):**
   ```bash
   cd Experiment-07-Employee-Document-Management/backend
   cp .env.example .env
   npm install
   npm start
   ```
   Output: `MongoDB connected for Employee Document Vault` aur `Document Vault API running on port 4007`.
3. **Terminal 2 — Frontend Start Karein (Port `5175`):**
   ```bash
   cd Experiment-07-Employee-Document-Management/frontend
   npm install
   npm run dev
   ```
4. **Browser me Open & Test Karein (`http://localhost:5175`):**
   - Pehli baar **Register** tab par click karein (`Shruti`, `EMP1712`, `Engineering`, `shruti0916choudhary@gmail.com` prefilled hain) aur **Create Account** click karein. *(Baad me `Login` tab use kar sakti hain.)*
   - Left form me Document Title daalein, Category choose karein, aur `.pdf`/`.docx`/`.png`/`.jpg` file (max 5 MB) select karke **Upload Document** click karein.
   - Right side table me **Search**, **Category Filter**, **Download**, aur **Delete** test karein.
   - Rejection test karne ke liye koi `.exe` ya `.txt` file upload karne ki koshish karein — server `HTTP 400` error message dikhayega.

- **Kya Hoga:** Authenticated JWT file upload, Multer extension + MIME allowlist, 5 MB cap, path-safe download, aur delete kaam karega.
- **Kya Nahi Hoga:** Backend ke bina login/upload nahi chalega. Files local `backend/uploads/` me save hoti hain, cloud storage me nahi.

---

## Experiment 8 — Student Course Registration System (MERN)

- **Folder:** `Experiment-08-Student-Course-Registration/` (`backend/` + `frontend/`)

### Step-by-Step Kaise Run Hoga
1. Ensure karein ki MongoDB (`127.0.0.1:27017`) chal raha hai.
2. **Terminal 1 — Backend Start Karein (Port `4008`):**
   ```bash
   cd Experiment-08-Student-Course-Registration/backend
   cp .env.example .env
   npm install
   npm start
   ```
   *(Backend start hote hi 5 semester courses automatically MongoDB me seed ho jate hain.)*
3. **Terminal 2 — Frontend Start Karein (Port `5176`):**
   ```bash
   cd Experiment-08-Student-Course-Registration/frontend
   npm install
   npm run dev
   ```
4. **Browser me Open & Test Karein (`http://localhost:5176`):**
   - Pehli baar **Register & Enter** click karein (Shruti / `23SCSE1011712` / Section `52` prefilled hai; next time **Login** tab use karein).
   - **Course Catalog** (`/catalog`) me kisi course par **Enroll** click karein -> `Seats Left` 1 kam ho jayega aur button `Enrolled` ho jayega.
   - Top bar se **My Registered Courses** (`/my-courses`) kholein -> enrolled courses aur `Total Credits: X / 24` dikhega, aur **Drop Course** se course drop kar sakti hain.

- **Kya Hoga:** Live seat decrement, compound unique index se duplicate enrollment rok (`409 Conflict`), 24-credit limit check, aur course drop kaam karega.
- **Kya Nahi Hoga:** Frontend me naya course create karne ka Admin form nahi hai (courses `backend/seedCourses.js` se automatically seed hote hain).

---

## Experiment 9 — LibraTrack Production-Ready MERN Application

- **Folder:** `Experiment-09-LibraTrack-MERN-App/` (`backend/` + `frontend/`)

### Step-by-Step Kaise Run Hoga
1. Ensure karein ki MongoDB (`127.0.0.1:27017`) chal raha hai.
2. **Terminal 1 — Backend Start Karein (Port `4009`):**
   ```bash
   cd Experiment-09-LibraTrack-MERN-App/backend
   cp .env.example .env
   npm install
   npm start
   ```
   Output: `LIBRATRACK SERVER RUNNING AT PORT 4009`
   *(Startup par 5 books aur ek seeded Admin Librarian account automatically create hota hai: `librarian@galgotiasuniversity.edu.in` / `admin123`.)*
3. **Terminal 2 — Frontend Start Karein (Port `5177`):**
   ```bash
   cd Experiment-09-LibraTrack-MERN-App/frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
4. **Browser me Test Karein (`http://localhost:5177`):**
   - **Student Flow:**
     1. Register/Login karein (`Shruti`, `23SCSE1011712`, `shruti0916choudhary@gmail.com`).
     2. **Catalog** (`/catalog`) me search/category filter test karein aur kisi book par **Issue Book** click karein (`Book issued for 14 days`).
     3. **My Issued Books** (`/my-books`) me due date dekhein aur **Return Book** click karke return karein.
   - **Admin Flow:**
     1. **Logout** click karein -> **Login** tab par `librarian@galgotiasuniversity.edu.in` / `admin123` se sign in karein.
     2. Top nav me **Admin** tab (`/admin`) khul jayega jahan se new books add ya delete kar sakti hain.
   - **Health Check:** Browser ya `curl` se `http://localhost:4009/api/v1/health` open karke JSON check karein.

- **Kya Hoga:** `helmet`, `express-rate-limit`, strict `CLIENT_URL` CORS allowlist, `100kb` payload limit, JWT Axios interceptor, aur Student/Admin RBAC sab kaam karega.
- **Kya Nahi Hoga:** Agar frontend `5177` ke alawa kisi aur port par chalaya toh CORS reject karega jab tak `backend/.env` ke `CLIENT_URL` me woh port add na karein.

---

## Experiment 10 — Cloud Deployment Report & Manifests (Atlas + Render + Vercel/Netlify)

- **Folder:** `Experiment-10-Cloud-Deployment-Report/`
- **Files:** `DEPLOYMENT_REPORT.md`, `render.yaml`, `vercel.json`, `public/_redirects`, `corsOptions.js`

### Step-by-Step Kaise Use / Deploy Karein
1. **Report Padhein:** `Experiment-10-Cloud-Deployment-Report/DEPLOYMENT_REPORT.md` open karein.
2. **MongoDB Atlas Setup:**
   - MongoDB Atlas par free `M0` cluster banayein, database user create karein, aur `mongodb+srv://...` connection string copy karein.
3. **Render Backend Deploy (Experiment 9 backend ke liye):**
   - GitHub repo ko Render se connect karein (`render.yaml` reference ke saath), Root Directory `Experiment-09-LibraTrack-MERN-App/backend`, Build Command `npm install`, Start Command `node index.js`, Health Check `/api/v1/health`.
   - Environment variables (`DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`) set karein.
4. **Vercel / Netlify Frontend Deploy (Experiment 9 frontend ke liye):**
   - Root Directory `Experiment-09-LibraTrack-MERN-App/frontend`, Build Command `npm run build`, Output Directory `dist`.
   - `VITE_API_BASE_URL` me Render API URL set karein aur SPA routing ke liye `vercel.json` / `public/_redirects` copy karein.

- **Kya Hoga:** Complete cloud deployment architecture, security checklist, environment table, aur platform config files ready milenge.
- **Kya Nahi Hoga:** Is folder me koi local `npm start` server nahi hai — yeh deployment configuration aur report documentation folder hai. Report me diye target URLs (`libratrack-sc.vercel.app`, etc.) tabhi live honge jab aap Render/Vercel par actually deploy karengi.

---

## Experiment 11 — Responsive Student Information Webpage (All Major ES6 Features)

- **Folder:** `Experiment-11-Student-Info-ES6/`
- **Files:** `index.html`, `css/style.css`, `js/data.js`, `js/Student.js`, `js/main.js`

### Step-by-Step Kaise Run Hoga
1. Terminal me folder open karein:
   ```bash
   cd Experiment-11-Student-Info-ES6
   ```
2. **Local HTTP Server Start Karein** (koi bhi ek option):
   - **Option A (Python — Mac/Linux/Windows):**
     ```bash
     python3 -m http.server 8080
     ```
   - **Option B (Node):**
     ```bash
     npx serve . -l 8080
     ```
   - **Option C (VS Code):** `index.html` par right-click -> **Open with Live Server**.
3. Browser me `http://localhost:8080` open karein.
4. **Test Karein:**
   - Top analytics cards (`Total Students`, `Average CGPA`, `Unique Skills (Set)`, `Top Performer`), branch-wise `Map` pills, aur dark ES6 console output dekhein.
   - Search box, Branch filter, Sort dropdown (`Highest CGPA` / `Name A-Z`), aur **Add Student Record** form test karein.

- **Kya Hoga:** ES6 `Person` -> `Student` inheritance, `Map`, `Set`, spread/rest, destructuring, `Promise`/`async`/`await`, aur `map`/`filter`/`reduce` live chalenge.
- **Kya Nahi Hoga:** **Agar `index.html` ko bina HTTP server ke direct double-click (`file://...`) se open kiya toh ES6 `<script type="module">` CORS error dega aur data load nahi hoga.** Refresh karne par naye added records reset ho jate hain (no backend/DB).

---

## Experiment 12 — Component-Based Student Dashboard (React)

- **Folder:** `Experiment-12-Student-Dashboard-Components/frontend/`
- **Components:** `Header.jsx`, `Sidebar.jsx`, `ProfileCard.jsx`, `CourseList.jsx`, `Footer.jsx`

### Step-by-Step Kaise Run Hoga
1. Frontend folder me jaayein:
   ```bash
   cd Experiment-12-Student-Dashboard-Components/frontend
   ```
2. Dependencies install karein:
   ```bash
   npm install
   ```
3. Dev server start karein:
   ```bash
   npm run dev
   ```
4. Browser me Vite URL (`http://localhost:5173`) open karein.
5. **Test Karein:**
   - Top search bar me subject name/code (e.g. `MERN` ya `R1UC702T`) search karein.
   - Sidebar se `Overview`, `Course List`, `Student Profile` tabs switch karein.
   - Course List ke upar `All`, `Active`, `Completed` filter buttons test karein.

- **Kya Hoga:** Sabhi 5 modular React components Shruti (`23SCSE1011712`, Section `52`) ke profile aur courses ke saath live state sync karenge.
- **Kya Nahi Hoga:** Koi backend API, database, ya authentication nahi hai — data `src/data/studentData.js` se aata hai.
