# TripTales: Team Guide (read this first)

This ZIP contains the **complete working project**. This guide tells your 5 members exactly who does what, which files each person adds to GitHub, and every step in VS Code and GitHub.

> **IMPORTANT (marks):** GitHub teamwork is marked **per person** (5 marks) and the viva is marked **per person** (6 marks). So **each member must add her own files herself, on her own branch, through her own pull requests**. Do NOT let one person upload the whole project. Also read your own files and understand them. The teacher will ask you about your own code, and the report needs an "AI use" section that honestly says you used AI to help build this.

---

## 0. The two folders you will have on your computer

| Folder | What it is |
|---|---|
| `triptales-reference` | This ZIP, extracted (e.g. `Desktop/triptales-reference`). **Never commit from here.** It is your source of files to copy, and where you can run the full app to test. |
| `triptales-mern` | Your **clone** of the GitHub repo (e.g. `Documents/triptales-mern`). You copy your files into it, then commit and push. |

---

## 1. Who does what

Team Leader = **Sania** (change names if you want, but keep one leader).

Each member makes **2 PRs of her own** (and Sania 3), and **reviews 2 PRs** of a teammate.

### Member 1: Sania Saeed (Leader): setup, database connection, error handling, deployment

**PR 1** branch `setup/project-setup`: title "Add project setup files"
```
.gitignore
README.md
server/package.json
server/.env.example
client/package.json
client/vite.config.js
client/index.html
client/.env.example
client/vercel.json
client/public/favicon.svg
client/src/constants.js
client/src/main.jsx
client/src/index.css
client/src/components/Footer.jsx
client/src/components/Loader.jsx
client/src/components/Alert.jsx
client/src/components/EmptyState.jsx
```
**PR 2** branch `feature/server-core`: title "Add Express server, DB connection, error handling, seed"
```
server/server.js
server/config/db.js
server/middleware/asyncHandler.js
server/middleware/errorHandler.js
server/seed.js
```
**PR 3** branch `feature/app-routing` (merge LAST): title "Add App routing and deploy"
```
client/src/App.jsx
```
Plus: MongoDB Atlas, Render and Vercel deployment (section 8), demo logins in README, final testing.

### Member 2: Zoya Mateen: authentication and roles

**PR A** branch `feature/auth-backend`: "Add user model, JWT auth and role middleware"
```
server/models/User.js
server/middleware/auth.js
server/controllers/authController.js
server/routes/authRoutes.js
```
**PR B** branch `feature/auth-frontend`: "Add AuthContext, login, register and protected routes"
```
client/src/services/api.js
client/src/context/AuthContext.jsx
client/src/hooks/useAuth.js
client/src/components/ProtectedRoute.jsx
client/src/components/FormField.jsx
client/src/pages/Login.jsx
client/src/pages/Register.jsx
```

### Member 3: Khadija: destinations, categories and admin dashboard

**PR A** branch `feature/destinations-backend`: "Add destination and category models and CRUD API"
```
server/models/Category.js
server/models/Destination.js
server/controllers/categoryController.js
server/controllers/destinationController.js
server/routes/categoryRoutes.js
server/routes/destinationRoutes.js
```
**PR B** branch `feature/admin-dashboard`: "Add admin dashboard for destinations and categories"
```
client/src/components/ConfirmDialog.jsx
client/src/components/DestinationForm.jsx
client/src/components/CategoryManager.jsx
client/src/pages/AdminDashboard.jsx
```

### Member 4: Aiman Fatima: trips, itinerary, My Trips

**PR A** branch `feature/trips-backend`: "Add Trip model and trips CRUD API"
```
server/models/Trip.js
server/controllers/tripController.js
server/routes/tripRoutes.js
```
**PR B** branch `feature/trip-planner`: "Add trip planner, itinerary editor and My Trips page"
```
client/src/components/TripCard.jsx
client/src/components/TripForm.jsx
client/src/components/ItineraryEditor.jsx
client/src/pages/TripPlanner.jsx
client/src/pages/MyTrips.jsx
```

### Member 5: Nimra Akhlaq: explore, details, favourites, budget, navbar

**PR A** branch `feature/favorites-backend`: "Add favourites API"
```
server/controllers/favoriteController.js
server/routes/favoriteRoutes.js
```
**PR B** branch `feature/explore-and-ui`: "Add navbar, explore, details, favourites and budget pages"
```
client/src/hooks/useFetch.js
client/src/hooks/useFavorites.js
client/src/components/Navbar.jsx
client/src/components/DestinationCard.jsx
client/src/components/SearchFilterBar.jsx
client/src/components/BudgetCalculator.jsx
client/src/pages/Home.jsx
client/src/pages/Explore.jsx
client/src/pages/DestinationDetails.jsx
client/src/pages/Favorites.jsx
client/src/pages/Budget.jsx
client/src/pages/NotFound.jsx
```

### Review rotation (everyone reviews BOTH PRs of one person)
- Sania reviews **Zoya**'s PRs
- Zoya reviews **Khadija**'s PRs
- Khadija reviews **Aiman**'s PRs
- Aiman reviews **Nimra**'s PRs
- Nimra reviews **Sania**'s PRs

### Recommended merge order
1. Sania PR 1 (setup), then Sania PR 2 (server core)
2. Zoya, Khadija, Aiman, Nimra backend PRs (any order)
3. Zoya, Khadija, Aiman, Nimra frontend PRs (any order)
4. Sania PR 3 (`App.jsx`) last

The app only runs fully once everything is merged. Until then, test using the full copy in `triptales-reference`.

---

## 2. Install tools (every member, once)
1. VS Code: https://code.visualstudio.com
2. Git: https://git-scm.com/downloads (default options)
3. Node.js LTS: https://nodejs.org
4. GitHub account: https://github.com

Check in the VS Code terminal (**Terminal > New Terminal**):
```bash
git --version
node --version
npm --version
```
Tell Git who you are (same email as GitHub):
```bash
git config --global user.name "Your Full Name"
git config --global user.email "you@example.com"
```
In VS Code: click the **Accounts** icon (bottom-left) > **Sign in with GitHub** > Authorize.

Extract this ZIP to `Desktop/triptales-reference`.

---

## 3. Sania (Leader): create the GitHub repository

1. github.com > **+** (top right) > **New repository**.
2. Name: `triptales-mern`. Choose **Public**. Tick **Add a README file**. Add `.gitignore`: **Node**. Click **Create repository**.
3. **Settings > Collaborators > Add people**: add the 4 teammates **and the instructor** by GitHub username. Everyone must accept the invite (email or the bell icon).
4. **Settings > Branches > Add branch ruleset** (or "Add rule"): pattern `main`, enable **Require a pull request before merging**, required approvals **1**. Save.
5. **Issues**: create one issue per PR above (section 5) and assign it.

---

## 4. Everyone: clone the repo and do your PRs

### 4.1 Clone (once)
VS Code: **Ctrl+Shift+P** > `Git: Clone` > Clone from GitHub > `triptales-mern` > choose `Documents` > **Open**.
Or terminal:
```bash
cd Documents
git clone https://github.com/<LEADER-USERNAME>/triptales-mern.git
cd triptales-mern
code .
```

### 4.2 For EACH of your PRs (repeat the steps)

**Step 1: update main**
```bash
git checkout main
git pull origin main
```
**Step 2: create your branch** (name from section 1)
```bash
git checkout -b feature/auth-backend
```
**Step 3: copy your files.** Open `triptales-reference`, copy each file from your list into the **same folder path** inside `triptales-mern` (create folders if missing). Example: `triptales-reference/server/models/User.js` goes to `triptales-mern/server/models/User.js`. In VS Code you can drag files into the Explorer panel.

**Step 4: read the files** you copied. Understand what each does (section 9 explains them).

**Step 5: commit in several small commits** (shows regular work):
```bash
git add server/models/User.js
git commit -m "Add User model with bcrypt password hashing"
git add server/middleware/auth.js
git commit -m "Add JWT protect and adminOnly middleware"
git add server/controllers/authController.js server/routes/authRoutes.js
git commit -m "Add register, login and me endpoints"
```
(Or use the **Source Control** icon in VS Code: click **+** next to a file, type a message, click **Commit**.)

**Step 6: push**
```bash
git push -u origin feature/auth-backend
```
**Step 7: open the PR.** On GitHub click **Compare & pull request**. Write the title from section 1. In the description write what you did and `Closes #N` (N = your issue number). Set a **Reviewer** (section 1 rotation). Click **Create pull request**.

**Step 8: wait for review.** If changes are requested, fix them, commit and push again. The PR updates by itself.

**Step 9: merge.** After approval click **Merge pull request > Confirm merge > Delete branch**. Then:
```bash
git checkout main
git pull origin main
```

---

## 5. Issues to create (Sania creates them, assigns each to the member)

| # | Title | Assignee |
|---|---|---|
| 1 | Add project setup files and shared components | Sania |
| 2 | Add Express server, DB connection, error handling and seed | Sania |
| 3 | Add App routing | Sania |
| 4 | Deploy database, API and front end; write README | Sania |
| 5 | User model, JWT auth and role middleware | Zoya |
| 6 | AuthContext, login, register and protected routes | Zoya |
| 7 | Destination and category CRUD API with search | Khadija |
| 8 | Admin dashboard for destinations and categories | Khadija |
| 9 | Trip model and trips CRUD API | Aiman |
| 10 | Trip planner, itinerary editor and My Trips | Aiman |
| 11 | Favourites API | Nimra |
| 12 | Navbar, Explore, Details, Favourites, Budget and 404 pages | Nimra |

Use `Closes #5` etc. in the matching PR so the issue closes automatically.

---

## 6. Run the full project locally (to test)

**MongoDB Atlas (Sania does once, shares the string privately):**
1. mongodb.com/atlas > create a free cluster.
2. **Database Access**: create a user and password.
3. **Network Access**: add `0.0.0.0/0`.
4. **Connect > Drivers**: copy the `mongodb+srv://...` string. Add `/triptales` before the `?` (database name).

**In `triptales-reference` (or in the repo after everything is merged):**
```bash
cd server
copy .env.example .env        # Mac/Linux: cp .env.example .env
```
Open `server/.env` and fill in `MONGO_URI` and a long random `JWT_SECRET`. Then:
```bash
npm install
npm run seed       # creates demo admin/user, categories, destinations
npm run dev        # API at http://localhost:5000
```
New terminal:
```bash
cd client
copy .env.example .env
npm install
npm run dev        # site at http://localhost:5173
```
Demo logins after seeding: `admin@triptales.com / Admin@123` and `user@triptales.com / User@123`.

**Never commit `.env`.** It is in `.gitignore`. Only `.env.example` goes to GitHub.

---

## 7. Merge conflicts
Only `App.jsx` and `server.js` touch everyone's files, and Sania owns them. If a conflict still appears, VS Code shows **Accept Current / Incoming / Both**. Pick the right one, run the app, then `git add .`, `git commit -m "Resolve merge conflict"`, `git push`.

---

## 8. Deployment (Sania, after all PRs are merged)

**Render (API)**
1. render.com > **New > Web Service** > connect the GitHub repo.
2. Root Directory: `server`. Build: `npm install`. Start: `npm start`.
3. Environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL, no trailing slash. You can set it after step below and redeploy).
4. Open `https://<your-api>.onrender.com/` and check it shows "TripTales API is running".

**Vercel (front end)**
1. vercel.com > **Add New > Project** > import the repo.
2. Root Directory: `client`. Framework: **Vite**.
3. Environment variable: `VITE_API_URL` = `https://<your-api>.onrender.com/api`.
4. Deploy. `vercel.json` is already included so page refresh works.
5. Copy the Vercel URL into Render's `CLIENT_URL`, then redeploy Render.

**Seed the live database:** run `npm run seed` locally with the Atlas `MONGO_URI` (the same database).

**Test everything** on the live site and on your phone. Put both links and the demo logins into README and the report. Open the site a minute before your demo, because Render sleeps when idle.

---

## 9. What each part does (study your own part for the viva)

- **User.js**: schema with validation (required, minlength, unique email, role enum), `select:false` on password, bcrypt hashing in a `pre('save')` hook, `favorites` array with `ref: 'Destination'`.
- **auth.js**: `protect` reads the `Bearer` token, verifies the JWT, loads the user (401 if bad); `adminOnly` returns 403 unless `role === 'admin'`.
- **authController.js**: register (validates, role forced to `user`), login (compares bcrypt hash, returns JWT), me.
- **Category/Destination models + controllers**: CRUD, `?search=`, `?region=`, `?category=` filters, `populate('category')`, admin-only writes.
- **Trip model/controller**: trip belongs to a `user` and a `destination` (`ref` + `populate`), itinerary array, budget object, virtual `totalCost` and `costPerTraveller`, ownership check returns 403 for other people's trips.
- **favoriteController**: `$addToSet` and `$pull` on `user.favorites`, populate to return full destinations.
- **errorHandler.js**: one central middleware that turns Mongoose validation, duplicate-key and cast errors into clean 400 messages.
- **server.js**: CORS limited to `CLIENT_URL`, mounts all routes, uses `process.env.PORT`.
- **api.js**: one Axios instance, `VITE_API_URL`, adds the token header automatically, all API functions in one place.
- **AuthContext + useAuth**: `useContext` shares user/token; `localStorage` keeps login after refresh; `logout` clears it.
- **useFetch / useFavorites**: custom hooks that use `useEffect` with dependency arrays.
- **ProtectedRoute**: redirects logged-out users to Login; `adminOnly` blocks non-admins.
- **FormField, Alert, Loader, EmptyState, ConfirmDialog**: reusable components (props) for labels + errors, feedback, loading, empty states, "Are you sure?".
- **Pages**: controlled forms with validation messages, `map()` with unique `key`, search/filter, submit button disabled while saving.

---

## 10. Report checklist (due 23 Dec)
1. Title page (names, roll numbers, roles)
2. Signed proposal
3. Live links, GitHub link, demo logins
4. Screenshots (desktop and mobile)
5. Database diagram: **User, Destination, Category, Trip**. `Destination.category -> Category`, `Trip.user -> User`, `Trip.destination -> Destination`, `User.favorites -> Destination`. Plus 3 to 5 design decisions, each with one line of "why" (e.g. JWT for stateless auth; roles in the token's user record; Axios in `services/api.js`; Context for auth; Atlas/Render/Vercel because they are free)
6. Who did what (use section 1 and each member's PR links)
7. AI use (half a page, be honest about which tools you used and for what)
8. Marking rubric form

## 11. Timeline
| Dates | Goal |
|---|---|
| 4 to 6 Dec | Tools installed, repo created, issues created, Sania's PR 1 and 2 merged |
| 7 to 11 Dec | Everyone's PR A (backend) opened, reviewed, merged |
| 12 to 16 Dec | Everyone's PR B (frontend) opened, reviewed, merged; Sania's PR 3 |
| 17 to 19 Dec | Deploy, test on phone, fix bugs, add live links |
| 20 to 22 Dec | Report, screenshots, slides, viva practice |
| 23 Dec | Submit report |
| 24 Dec | Presentation and viva |
