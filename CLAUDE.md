@AGENTS.md

# Project Overview
This is a Next.js full-stack project using Prisma ORM and PostgreSQL database.

# Tech Stack
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Styling: Tailwind CSS

# Project Structure
```
src/
├── app/              # Next.js App Router pages
│   ├── api/          # API routes
│   └── (routes)/     # Page components
├── components/       # Reusable UI components
├── lib/              # Utility functions
│   └── prisma.ts     # Prisma client instance
└── types/            # TypeScript type definitions
prisma/
├── schema.prisma     # Database schema
└── migrations/       # Database migrations
```

# Coding Rules

## General
- Always use TypeScript, never plain JavaScript
- Component names must always be PascalCase (e.g. `UserCard`, `ProductList`)
- Function and variable names must be camelCase
- Never use the `any` type

## Next.js
- Always use App Router, never Pages Router
- Properly separate Server Components and Client Components
- Always add `"use client"` directive to Client Components
- API routes must be placed inside `src/app/api/`

## Prisma & Database
- Always import Prisma Client from `lib/prisma.ts`
- Avoid raw SQL queries, use Prisma ORM instead
- Always handle database queries with `try/catch`
- Never modify the database directly without a migration

```typescript
//Correct — Prisma Client import
import { prisma } from "@/lib/prisma";

//Correct — Query with error handling
const users = await prisma.user.findMany().catch((err) => {
  console.error(err);
  return [];
});
```

## API Routes
- Always return the correct HTTP status code in every API response
- Always send error messages in JSON format
- Never expose sensitive data in responses

```typescript
//Correct API response format
return Response.json({ data }, { status: 200 });
return Response.json({ error: "Not found" }, { status: 404 });
```

# Useful Commands
```bash
npm run dev                          # Start development server
npm run build                        # Production build
npm run lint                         # Run lint check
npx prisma studio                    # Open database GUI
npx prisma migrate dev --name <n>    # Create a new migration
npx prisma generate                  # Update Prisma Client
npx prisma db push                   # Push schema changes to database
```

# Environment Variables
The `.env` file must contain the following:
```
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```