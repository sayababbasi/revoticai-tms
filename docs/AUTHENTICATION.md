# Authentication & Security

## Method
Custom implementation using `jose` for JSON Web Tokens (JWT) and `bcryptjs` for password hashing.
Code located in: `src/lib/auth.ts`

## Session Management
- Tokens are stored in an HTTP-only, SameSite=strict cookie named `moon_session`.
- Tokens expire in 24 hours.

## Protection Mechanisms
- Next.js Middleware (`src/middleware.ts`) protects all routes under `/dashboard`, `/tasks`, and `/admin`.
- Unauthenticated users are redirected to `/login`.
- Authenticated users trying to access `/login` are redirected to `/dashboard`.

## Security Concerns & Limitations
- **No Password Reset**: There is no email verification or forgot password flow.
- **Session Revocation**: Because JWTs are stateless, there is no blacklist table to immediately revoke an active token before it expires (other than clearing the cookie on the client side).
- **Environment Variables**: A fallback secret (`revotictms_build_time_jwt_secret_placeholder_min32chars`) is used if `JWT_SECRET` is missing. This MUST be set securely in production.
