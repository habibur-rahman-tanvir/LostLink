# LostLink

LostLink is a community lost and found platform. People can report missing belongings, post found items, browse and filter listings, privately message a poster, and mark a listing resolved after a reunion.

## Features

- Responsive public pages, listing search and filters, pagination, and potential matches.
- MongoDB persistence through Mongoose models for users, items, and inquiries.
- Auth.js Credentials authentication with JWT sessions and bcrypt password hashing.
- Server-side ownership checks for every listing and inquiry mutation.
- Private inquiry messaging that never exposes an owner's email on a public listing.
- Cloudinary signed image uploads, previews, image limits, and deletion of listing images.
- Dashboard for listings, inquiries, and profile/password updates.
- Light and dark themes, accessible forms, client and server validation, and toast feedback.

## Technology

Next.js 16 App Router, React, TypeScript strict mode, Tailwind CSS 4, shadcn-style components on Radix UI, Auth.js, MongoDB, Mongoose, Zod, React Hook Form, Cloudinary, next-themes, Sonner, Lucide, and date-fns.

## Requirements

- Node.js 20.9 or later.
- pnpm.
- A MongoDB database (local or Atlas).
- Cloudinary account for image uploads (optional for browsing and text-only listings).

## Install and run

```powershell
pnpm install
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
pnpm dev
```

Set the values described below in `.env.local` before using registration, login, or database-backed features. Public pages continue to render when Cloudinary is not configured. Database-backed views show empty results until MongoDB is configured.

## Environment setup

| Variable                | Required for                  | Description                                                                                                                                                       |
| ----------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MONGODB_URI`           | Accounts and application data | MongoDB connection string.                                                                                                                                        |
| `AUTH_SECRET`           | Authentication                | Random secret used by Auth.js. Generate with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` and copy the output into `.env.local`. |
| `AUTH_URL`              | Local / self-hosted auth URL  | Usually `http://localhost:3000` in development.                                                                                                                   |
| `CLOUDINARY_CLOUD_NAME` | Image upload                  | Cloudinary cloud name.                                                                                                                                            |
| `CLOUDINARY_API_KEY`    | Image upload                  | Cloudinary API key.                                                                                                                                               |
| `CLOUDINARY_API_SECRET` | Image upload                  | Cloudinary API secret; server only.                                                                                                                               |

Never commit `.env.local` or expose `AUTH_SECRET`, `MONGODB_URI`, or the Cloudinary API secret to a browser.

## MongoDB local setup

Install and start MongoDB Community Server, then use a local URI such as:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/lostlink
```

The application creates collections and indexes through Mongoose when the first database operation runs.

## MongoDB Atlas setup

Create a cluster and database user in MongoDB Atlas, add your development IP to Network Access, and copy the application connection string. Replace the password placeholder, URL-encode special characters in credentials, and select the `lostlink` database, for example:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/lostlink?retryWrites=true&w=majority
```

Keep Atlas network access restricted to the addresses used by your development and hosting environments.

## Cloudinary setup

Create a Cloudinary account and copy its cloud name, API key, and API secret from the dashboard into `.env.local`. The app requests a per-account signed upload from an authenticated Node.js route, then sends the file directly to Cloudinary. The signing secret is never returned to the browser. Uploads accept JPEG, PNG, WebP, and AVIF images; the app limits each selected file to 5 MB and each listing to five images. Set an appropriate maximum upload size in Cloudinary Usage Limits as an additional account-level safeguard. Without these three variables, image upload is disabled while other public pages and text listings remain available.

## Authentication

Auth.js uses the Credentials provider and JWT sessions. Registration stores a bcrypt hash, not the original password. The session cookie is managed by Auth.js and is HTTP-only; production cookie security is enabled by Auth.js when served over HTTPS. Use a strong `AUTH_SECRET` in each environment. Password reset and email verification are not included in this first version.

## Commands

```bash
pnpm dev         # local development server
pnpm lint        # ESLint
pnpm typecheck   # TypeScript check
pnpm build       # production build
pnpm start       # serve the production build
```

## Project layout

```text
src/
  actions/       Server Actions for registration and protected mutations
  app/           App Router pages, layouts, API routes, and styles
  components/    Shared, item, dashboard, and form components
  lib/           Database connection, auth helpers, validation, Cloudinary
  models/        User, Item, and Inquiry Mongoose models
  types/         Auth.js session type augmentation
```

## Implementation notes

- MongoDB connections are cached across development reloads; models use `mongoose.models.Model || mongoose.model(...)` to prevent recompilation errors.
- Search, filters, date ranges, sorting, and pagination run in MongoDB, with URL parameters on the public browse page.
- Item detail pages expose only the poster's display name and optional avatar. The email address is never selected for public display.
- Every sensitive Server Action re-reads the Auth.js session and verifies ownership or inquiry permissions on the server.
- Potential matches are opposite-type active listings, preferring the same category and city. They are suggestions, not confirmed matches.
- Cloudinary image cleanup happens only after the caller has proved ownership of the listing.
- For deployment, provide the environment variables in the hosting platform and run `pnpm build` / `pnpm start` on a Node.js runtime. MongoDB routes must not use Edge Runtime.
