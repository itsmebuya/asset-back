# Internal Asset Management Platform Backend

## Overview

This backend provides authentication, role-based authorization, asset management, and user management for an internal asset platform.

## Tech stack

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT
- bcrypt
- Zod
- cors

## Setup

1. Start PostgreSQL locally:
   ```bash
   docker compose up -d
   ```
2. Create a PostgreSQL database and set the connection string in `.env`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run Prisma migration:
   ```bash
   npm run prisma:migrate
   ```
5. Generate Prisma client:
   ```bash
   npm run prisma:generate
   ```
6. Seed login users:
   ```bash
   npm run seed
   ```
7. Start the server:
   ```bash
   npm run dev
   ```

## Initial user setup

The seed script creates one account for each role:

- Admin: `admin@test.com` / `Admin123`
- Manager: `manager@test.com` / `Manager123`
- User: `user@test.com` / `User123`

## API endpoints

- POST /api/auth/login
- POST /api/auth/logout
- GET /api/assets
- POST /api/assets
- PUT /api/assets/:id
- DELETE /api/assets/:id
- GET /api/users
- PATCH /api/users/:id/role
- DELETE /api/users/:id/role
