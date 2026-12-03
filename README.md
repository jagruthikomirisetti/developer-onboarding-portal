# Developer Onboarding Portal

A full-stack starter application with a React + TypeScript frontend and Node.js + Express + TypeScript backend. It uses in-memory sample data only; no database is required.

## Requirements
- Node.js 20+
- npm

## Run the backend
```bash
cd backend
npm install
npm run dev
```
API runs at http://localhost:5000

## Run the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (usually http://localhost:5173).

## Features
- Welcome dashboard with onboarding progress
- Onboarding task checklist (updates in backend memory)
- Starter learning path and schedule
- Team contacts
- Express REST API with health endpoint

## Notes
Data is stored in server memory and resets when the backend restarts. This is intentional because this project does not use a database.
