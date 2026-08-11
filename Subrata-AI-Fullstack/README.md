# Subrata AI — Full Stack

Frontend:
- React
- Vite
- Tailwind CSS v4
- class-variance-authority
- Lucide React
- React Router

Backend:
- Node.js
- Express
- SQLite (better-sqlite3)
- bcryptjs password hashing
- JWT authentication
- CORS
- dotenv

## 1. Frontend install
From the project root:
```bash
npm install
```

## 2. Backend install
```bash
cd server
npm install
cd ..
```

## 3. Start backend
Open terminal 1:
```bash
npm run server
```
API: http://localhost:4000

## 4. Start frontend
Open terminal 2:
```bash
npm run dev
```
Website: http://localhost:5173

The backend automatically creates `server/subrata-ai.db`.

Real production deployment should use a strong JWT secret, HTTPS, secure cookie/session strategy, validation/rate limiting, and a production database.
