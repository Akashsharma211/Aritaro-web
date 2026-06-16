# CipherShield — Enterprise Cybersecurity Platform

Production-ready cybersecurity services platform built with Next.js 15, TypeScript, MongoDB Atlas, and Auth.js.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, ShadCN UI, Framer Motion, React Query
- **Backend:** Server Actions, API Routes, MongoDB Atlas, Mongoose
- **Auth:** Auth.js (NextAuth v5), JWT, RBAC
- **Deployment:** Vercel + MongoDB Atlas

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- SMTP credentials (optional, for email)

### Installation

```bash
cd ciphershield
npm install
cp .env.example .env.local
```

### Environment Variables

Edit `.env.local` with your values:

```env
MONGODB_URI=mongodb+srv://...
AUTH_SECRET=your-32-char-secret
AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Seed Database

On first request, the app auto-seeds:
- Admin account: `admin@ciphershield.com` / `Admin@123`
- Default roles (guest, client, admin)
- 4 security services

Or manually trigger: `POST /api/seed`

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── (public)/     # Public marketing site
│   ├── (auth)/       # Login, register, password reset
│   ├── dashboard/    # Client portal
│   ├── admin/        # Admin panel
│   └── api/          # API routes
├── actions/          # Server Actions
├── components/       # UI components
├── lib/              # Utilities, auth, db
├── models/           # Mongoose schemas
├── types/            # TypeScript types
└── middleware.ts     # Route protection & security headers
```

## User Roles

| Role   | Access                                    |
|--------|-------------------------------------------|
| Guest  | Public pages only                         |
| Client | Dashboard, enrollments, messages          |
| Admin  | Full platform control                     |

## Features

- Public marketing website with SEO optimization
- JWT authentication with email verification
- Client dashboard with service enrollment workflow
- Real-time messaging (polling-based)
- Admin panel with user, service, enrollment, CMS management
- Contact, quote, and free audit request handling
- CSV export for enrollments
- Rate limiting, XSS protection, security headers

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel + MongoDB Atlas deployment guide.

## Default Admin

```
Email: admin@ciphershield.com
Password: Admin@123
```

Change these credentials immediately in production.

## License

Proprietary — CipherShield Platform
