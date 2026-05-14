# Postman Lite (TypeScript Full Stack)

## Architecture
- Frontend: React + Vite + TypeScript + Tailwind + Zustand + Axios + Monaco
- Backend: Node + Express + TypeScript + MongoDB (Mongoose) + JWT + CORS + dotenv

## Project Structure
- `client/`
- `server/`

## Backend Setup
1. `cd server`
2. `cp .env.example .env`
3. `npm install`
4. `npm run dev`

## Frontend Setup
1. `cd client`
2. `cp .env.example .env`
3. `npm install`
4. `npm run dev`

## Seed Data
- `cd server && npm run seed`
- Demo email: `demo@example.com`
- Demo password hash is seeded for `password123`

## Example API Requests
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/collections` (Bearer token)
- `POST /api/requests/send` with `{ "requestId": "..." }`

## Implemented Core Features
- JWT auth (signup/login/logout)
- Protected routes
- Collections CRUD
- Request CRUD + duplicate
- Request execution + response viewer data
- History list + clear
- Environment variables with `{{VAR}}` replacement
- Monaco JSON editor UI

## Pending Refinements
- Folder-level organization inside collections
- Full request tabs management
- cURL import parser UI
- Search collections UI and advanced filtering
