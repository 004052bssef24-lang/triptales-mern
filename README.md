# TripTales: Travel Planning Website (MERN)

SE-385 Web Frameworks semester project. TripTales helps users explore tourist destinations in Pakistan, plan day-wise trips and calculate travel budgets.

## Live links
- Front end (Vercel): _add link_
- API (Render): _add link_
- GitHub: _add link_

## Demo logins
| Role  | Email                 | Password   |
|-------|-----------------------|------------|
| User  | user@triptales.com    | User@123   |
| Admin | admin@triptales.com   | Admin@123  |

## Tech stack
React (Vite, React Router, Context API, Axios) · Node.js + Express · MongoDB Atlas + Mongoose · JWT + bcrypt

## Run locally
```bash
# 1. API
cd server
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm install
npm run seed              # creates demo users, categories, destinations
npm run dev               # http://localhost:5000

# 2. Client (new terminal)
cd client
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

## Folder structure
```
server/   routes, controllers, models, middleware, config, seed.js
client/   src/components, pages, context, hooks, services
```

## Team
| Member | Area |
|--------|------|
| Sania Saeed | Setup, database connection, error handling, deployment, README |
| Zoya Mateen | Authentication, roles, protected routes |
| Khadija | Destinations, categories, admin dashboard |
| Aiman Fatima | Trips, itinerary, My Trips |
| Nimra Akhlaq | Explore, details, favourites, budget calculator, navbar |
