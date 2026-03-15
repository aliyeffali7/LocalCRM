# Local CRM

Azerbaijani-language CRM application for managing projects and leads, built with Next.js 14, Prisma, SQLite, Tailwind CSS, and shadcn/ui.

## Setup

```bash
npm install
npx prisma db push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Features

- Project management with logo, name, description
- Lead tracking per project
- Sales status tracking (11 statuses)
- Sales purpose categorization (4 types)
- Filter leads by status and purpose
- Full CRUD for projects and leads
- Azerbaijani UI

## Deployment (Vercel + PostgreSQL)

1. Create a free [Neon](https://neon.tech) PostgreSQL database
2. Update `.env`:
   ```
   DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
   ```
3. Update `prisma/schema.prisma` datasource:
   ```
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
4. Run `npx prisma db push`
5. Deploy to Vercel and set `DATABASE_URL` as environment variable

## Tech Stack

- **Next.js 14** (App Router, Server Actions)
- **Prisma** ORM with SQLite (local) / PostgreSQL (production)
- **Tailwind CSS** for styling
- **shadcn/ui** components (Dialog, Select, AlertDialog, etc.)
- **lucide-react** icons
