# Backend

The Express API provides JSON authentication endpoints backed by PostgreSQL and Prisma.

## Configuration

Set these variables in `backend/.env` (do not commit that file):

- `DATABASE_URL`: PostgreSQL connection string.
- `JWT_SECRET`: a private random secret of at least 32 bytes.
- `FRONTEND_ORIGIN`: allowed browser origin; defaults to `http://localhost:3000`.
- `PORT`: API port; defaults to `4000`.

Install dependencies and generate Prisma Client:

```sh
npm install
npm run db:generate
```

The Prisma schema and baseline migration represent the existing database structure. For an already-populated database that matches this schema, mark the baseline as applied once:

```sh
npx prisma migrate resolve --applied 20261124121000_existing_schema_baseline
```

This records migration history only; it does not create, drop, or modify application tables or data. Do not use `prisma migrate reset` on a database containing data. For a new empty database, run `npm run db:deploy` to create the schema. Registration also requires a `CUSTOMER` row in the `roles` table.

Start the API with:

```sh
npm run dev
```

## Authentication API

- `POST /api/auth/register` accepts `{ "name", "email", "phoneNumber", "password" }`, creates an account with the `CUSTOMER` role, and returns `201` with `{ "user", "token" }`.
- `POST /api/auth/login` accepts `{ "email", "password" }` and returns `200` with `{ "user", "token" }`.

The returned one-hour JWT is intended for bearer authentication on protected API routes. Passwords are stored as bcrypt hashes and never included in responses.
