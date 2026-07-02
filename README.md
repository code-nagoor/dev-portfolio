# Dev Portfolio

A modern, premium personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Firebase**.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)
![Firebase](https://img.shields.io/badge/Firebase-Enabled-orange)

## Features

- **Premium UI** — Glassmorphism, gradient accents, smooth Framer Motion animations
- **Fully Responsive** — Mobile-first design with sticky navbar and scroll-to-top
- **Dark/Light Mode** — Theme persistence via localStorage
- **Dynamic Projects** — Loaded from Firebase Firestore with search, filters, and pagination
- **Admin Dashboard** — Secure CRUD for projects, skills, experience, certificates, settings, and messages
- **Contact Form** — Validated with React Hook Form + Zod, stored in Firestore
- **SEO Optimized** — Meta tags, Open Graph, sitemap, robots.txt
- **Sample Data** — Works out of the box without Firebase configuration

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Glassmorphism |
| Animation | Framer Motion |
| Backend | Firebase Auth, Firestore, Storage |
| Forms | React Hook Form, Zod |
| Icons | React Icons |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Firebase project (optional for demo mode)

### Installation

```bash
# Clone and install
cd dev-portfolio
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Firebase Setup

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Authentication** (Email/Password)
3. Create a **Firestore** database
4. Enable **Storage**
5. Copy your web app config to `.env.local`
6. Deploy security rules:

```bash
firebase deploy --only firestore:rules,storage
```

7. Create an admin user in Firebase Authentication
8. Set `NEXT_PUBLIC_ADMIN_EMAIL` to your admin email

### Firestore Collections

| Collection | Description |
|------------|-------------|
| `projects` | Portfolio projects |
| `skills` | Technical skills with proficiency |
| `experience` | Work experience timeline |
| `education` | Academic background |
| `certificates` | Certifications |
| `messages` | Contact form submissions |
| `blog` | Blog posts |
| `settings` | Hero, about, and site configuration |
| `users` | User profiles |

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── admin/            # Admin dashboard
│   ├── blog/             # Blog pages
│   └── projects/         # Projects page
├── components/
│   ├── admin/            # Admin-specific components
│   ├── layout/           # Navbar, Footer, etc.
│   ├── sections/         # Page sections (Hero, About, etc.)
│   └── ui/               # Reusable UI components
├── contexts/             # React contexts (Theme, Auth)
├── hooks/                # Custom hooks
├── lib/                  # Utilities, validations, sample data
├── services/             # Firebase service layer
└── types/                # TypeScript interfaces
```

## Admin Dashboard

Access the admin panel at `/admin/login`. Features include:

- Dashboard with analytics overview
- Manage projects (CRUD + image upload)
- Manage skills, experience, certificates
- View and manage contact messages
- Edit hero and about section content
- Analytics dashboard

## Deployment

### Vercel (Recommended)

```bash
npm run build
# Deploy via Vercel CLI or GitHub integration
```

### Firebase Hosting

For static export, add `output: 'export'` to `next.config.ts`. For full SSR with admin features, use [Firebase App Hosting](https://firebase.google.com/docs/app-hosting).

```bash
npm run build
firebase deploy
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Customization

1. Update sample data in `src/lib/sample-data.ts`
2. Replace `public/profile.svg` with your photo
3. Add your resume to `public/resume.pdf`
4. Configure Firebase and use the admin panel for live content management
5. Update site metadata in `src/app/layout.tsx`

## License

MIT
