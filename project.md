# Project: salvaNome

> **Rule:** Before implementing any new feature, read and review this file.

---

## Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express
- **Language:** TypeScript
- **ORM:** Sequelize
- **Database:** MySQL

### Frontend
- **Framework:** Next.js (App Router)
- **Styling:** TailwindCSS
- **Language:** TypeScript

---

## Architecture

### Backend — MVC Structure

```
backend/
  src/
    config/
      database.ts       ← Sequelize instance (MySQL connection)
    models/
      Name.ts           ← Sequelize model definitions
    controllers/
      nameController.ts ← Request handlers (business logic)
    routes/
      nameRoutes.ts     ← Express Router definitions
    app.ts              ← Express app setup (middleware, routes)
    server.ts           ← Entry point (DB sync + listen)
  .env
  .env.example
  package.json
  tsconfig.json
```

### Frontend — Next.js App Router

```
frontend/
  src/
    app/
      layout.tsx        ← Root layout (TailwindCSS global styles)
      page.tsx          ← Main UI page
  .env.local
  .env.local.example
  tailwind.config.ts
  postcss.config.js
  package.json
  tsconfig.json
```

---

## API Endpoints

| Method | Path    | Description       | Body             | Response       |
|--------|---------|-------------------|------------------|----------------|
| POST   | /names  | Save a name to DB | `{ "name": "" }` | 201 + saved record |

---

## General Rules

1. Keep code simple and clean — no over-engineering.
2. Use TypeScript types everywhere possible.
3. Follow the MVC folder structure strictly.
4. Follow REST API best practices (proper status codes, JSON responses).
5. **Always read this file before starting a new feature.**

---

## Environment Variables

### Backend (`.env`)
```
PORT=3001
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=yourpassword
DB_NAME=salvanome
```

### Frontend (`.env.local`)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```
