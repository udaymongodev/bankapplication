# Banking Web Application

Production-ready banking application built with Next.js App Router, TypeScript, Tailwind CSS, reusable ShadCN-style UI components, MongoDB + Mongoose, and JWT authentication.

## Tech Stack

- Frontend: Next.js (App Router), TypeScript, Tailwind CSS
- UI Components: Reusable component library under `components/ui`
- Backend: Next.js route handlers (`app/api/**`)
- Database: MongoDB + Mongoose
- Auth: JWT + HttpOnly cookie
- Validation: Zod

## Features Implemented

- User registration/login/logout
- Password hashing with bcrypt
- JWT-based auth and protected routes via `proxy.ts`
- Dashboard (profile, total balance, recent transactions)
- Account creation (savings/current) and account listing
- Deposit/withdraw/transfer with negative-balance protection
- Transaction history with pagination + search/filter
- Admin panel for:
  - viewing all users
  - viewing all accounts
  - viewing transactions
  - freezing/unfreezing accounts
- Modular architecture (`models`, `services`, `controllers`)
- Input validation and consistent API responses

## Pages

- `/login`
- `/register`
- `/dashboard`
- `/accounts`
- `/transactions`
- `/admin`

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/accounts`
- `POST /api/accounts`
- `GET /api/transactions`
- `POST /api/transactions`
- `GET /api/admin`
- `GET /api/admin/users`
- `GET /api/admin/accounts`
- `PATCH /api/admin/accounts/freeze`

## Folder Structure

```text
app/
  api/
    auth/{register,login,logout,me}/route.ts
    accounts/route.ts
    transactions/route.ts
    admin/{route.ts,users/route.ts,accounts/route.ts,accounts/freeze/route.ts}
  login/page.tsx
  register/page.tsx
  dashboard/page.tsx
  accounts/page.tsx
  transactions/page.tsx
  admin/page.tsx
components/
  app-shell.tsx
  logout-button.tsx
  ui/{button,input,card,select,textarea}.tsx
controllers/
lib/
models/
services/
validators/
types/
scripts/seed.mjs
proxy.ts
```

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Example values:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/banking_app
JWT_SECRET=replace-with-a-strong-secret
JWT_EXPIRES_IN=1d
NEXT_PUBLIC_APP_NAME=Banking Web App
```

## Database Schema (Mongoose Models)

- `User`
  - `name`, `email` (unique), `password`, `role` (`user|admin`)
- `Account`
  - `userId`, `accountNumber` (unique), `accountType`, `balance`, `isFrozen`
- `Transaction`
  - `accountId`, `toAccountId`, `type`, `amount`, `status`, `description`

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment:
   - create `.env.local` from `.env.example`
   - update `MONGODB_URI` and `JWT_SECRET`
3. Seed dummy data:
   ```bash
   npm run seed
   ```
4. Run development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

## Dummy Data Credentials

After seeding:

- Admin: `admin@bank.com` / `admin123`
- User: `john@bank.com` / `user1234`

## Production Check

- Lint: `npm run lint`
- Build: `npm run build`
"# bankapplication" 
