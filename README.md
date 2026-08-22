# SalesFam

SalesFam is a sales and referral management platform for companies, sales representatives, and clients. It provides authentication, company and project management, client and invoice workflows, sales meetings, commissions, earnings, contracts, invitations, and dashboard reporting.

## Features

- User registration, sign-in, password reset, and session management with NextAuth
- Company, project, client, invoice, and contract management
- Sales representative invitations and referral links
- Commission and earnings tracking
- Sales meetings and dashboard statistics
- Cloudinary-backed media support
- Email delivery through Resend
- Responsive UI built with Tailwind CSS, Radix UI, and reusable components

The referral tracking engine described in [SALESFAM_TRACKING_PRD.md](SALESFAM_TRACKING_PRD.md) is currently a design document. API key generation, event ingestion, and cross-session website tracking are not yet implemented.

## Tech Stack

- Next.js 14 with the App Router
- React 18 and TypeScript
- MongoDB with Mongoose
- NextAuth.js
- Tailwind CSS and Radix UI
- React Hook Form and Zod
- Cloudinary for media uploads
- Resend for transactional email

## Requirements

- Node.js 20.x
- npm
- A MongoDB database
- Accounts or credentials for any integrations used by your local environment

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root. Configure the variables required by the features you use:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/salesfam
   NEXTAUTH_SECRET=replace-with-a-long-random-secret
   NEXT_PUBLIC_NEXTAUTH_URL=http://localhost:8080
   NEXT_PUBLIC_API_URL=http://localhost:8080
   NEXT_PUBLIC_ADMIN_EMAIL=admin@example.com

   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret

   RESEND_API_KEY=your-resend-api-key
   IMGBB_HOSTING_KEY=your-imgbb-api-key
   ```

   Keep secrets in `.env.local` and do not commit them. `MONGODB_URI` and `NEXTAUTH_SECRET` are needed for the core application. Cloudinary, Resend, and ImgBB variables are needed only for the related upload and email features.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:8080](http://localhost:8080).

## Available Scripts

| Command                | Description                               |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start the development server on port 8080 |
| `npm run build`        | Create a production build                 |
| `npm run start`        | Start the production server               |
| `npm run typecheck`    | Run TypeScript without emitting files     |
| `npm run lint`         | Run the Next.js lint command              |
| `npm run lint:fix`     | Fix automatically fixable lint issues     |
| `npm run format:check` | Check Prettier formatting                 |
| `npm run format:write` | Format supported source files             |
| `npm run preview`      | Build and start on port 8081              |

## Project Structure

```text
app/            Routes, layouts, pages, and API route handlers
components/     Shared UI and feature components
config/         Application configuration
lib/            Database, authentication, uploads, and data helpers
models/         Mongoose models
public/         Static assets
styles/         Global styles
types/          Shared TypeScript types
```

API route handlers live under `app/api`. The main data models are in `models`, while database and authentication setup is in `lib/mongodb.js` and `lib/auth.js`.

## Development Notes

- The application expects Node.js 20.x, as specified in `package.json`.
- The development server uses port `8080`; `npm run preview` uses port `8081`.
- Public environment variables are exposed to browser code. Never place private credentials in variables prefixed with `NEXT_PUBLIC_`.
- The production metadata currently uses `https://salesfam.com` as its base URL. Update the application configuration when deploying to another domain.

## Roadmap

The tracking work is documented separately in [SALESFAM_TRACKING_PRD.md](SALESFAM_TRACKING_PRD.md). Planned work includes:

- Unique salesperson referral codes
- Company API key generation and rotation
- Domain allowlisting
- Referral persistence across sessions
- Event ingestion and real-time attribution

## License

No license has been specified for this repository.
