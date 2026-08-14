# Deployment Information

The project is configured for deployment on standard Next.js hosting platforms (e.g., Vercel).

## Configuration Files
- `next.config.ts`: Contains basic Next.js configuration.
- `drizzle.config.ts`: Configures the Drizzle ORM to connect to the Neon Serverless PostgreSQL database using `DATABASE_URL`.

## Environment Variables Needed for Production
- `DATABASE_URL`: The Neon PostgreSQL connection string (e.g., `postgresql://user:pass@ep-cool-mountain.region.aws.neon.tech/neondb?sslmode=require`).
- `JWT_SECRET`: A secure, randomly generated string (min 32 characters) used to sign the session cookies.

## Build Process
1. `npm install`
2. Run database migrations: `npm run db:push` or `npm run db:migrate` (if using sql files).
3. `npm run build`
4. `npm start` (or automatically deployed via Vercel).

## Database Seeding
An initial admin user needs to be created. This can be done by running:
`npm run db:seed`
This executes `src/db/seed.ts`, which sets up the base admin account (`admin@revotictms.com` / `adminpassword`).
