# SkillForge — AI-Powered Learning Platform

A full-stack, production-quality online course platform built with Next.js 14, Express.js, MongoDB, Clerk Auth, and Gemini AI.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS, TanStack Query, Zustand, React Hook Form + Zod |
| Backend | Node.js, Express.js, TypeScript, MongoDB + Mongoose |
| Auth | Clerk (Google OAuth + email, RBAC) |
| AI | Google Gemini (gemini-1.5-flash) |
| Charts | Recharts |
| Deployment | Vercel (frontend) + Render/Railway (backend) + MongoDB Atlas |

---

## AI Features

### 1. AI Course Content Generator (Instructor Dashboard)
Instructors enter a course title, category, level, and target audience. Claude generates:
- Full course description (markdown)
- Short description (SEO)
- 5–7 learning outcomes
- 3–5 prerequisites
- 5–8 SEO tags
- Full 4–6 section curriculum with lesson titles and durations

**Route:** `POST /api/ai/generate-course`  
**Access:** Instructor + Admin only

### 2. AI Smart Learning Path Recommender (Student Dashboard)
Students input their career goal, current skills, and weekly available hours. Claude cross-references their enrolled courses against all platform courses and generates:
- Phased learning roadmap (3–6 phases)
- Recommended courses per phase (linked to real platform courses)
- Skill targets per phase
- Milestones and career outcomes
- Weekly study schedule

**Route:** `POST /api/ai/learning-path`  
**Access:** All authenticated users

---

## Project Structure

```
skillforge/
├── backend/                  # Express.js API
│   └── src/
│       ├── controllers/      # Business logic
│       ├── middleware/       # Auth + RBAC
│       ├── models/           # Mongoose schemas
│       ├── routes/           # Express routers
│       ├── index.ts          # Entry point
│       └── seed.ts           # DB seeder
│
└── frontend/                 # Next.js 14 App
    ├── app/                  # App Router pages
    │   ├── (public pages)    # Home, Courses, Blog, About, FAQ, Contact
    │   ├── dashboard/
    │   │   ├── student/      # Student dashboard (3 pages)
    │   │   ├── instructor/   # Instructor dashboard (4 pages + AI)
    │   │   └── admin/        # Admin dashboard (5 pages)
    │   └── sign-in / sign-up # Clerk auth pages
    ├── components/
    │   ├── ai/               # AI feature components
    │   ├── cards/            # Course cards + skeletons
    │   ├── dashboard/        # Sidebar + StatCard
    │   ├── layout/           # Navbar, Footer, Providers
    │   └── sections/         # 9 homepage sections
    ├── lib/                  # API client + utils
    └── types/                # TypeScript interfaces
```

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Clerk account
- Google Gemini API key (free at aistudio.google.com)

### Backend

```bash
cd backend
cp .env.example .env          # Fill in your values
npm install
npm run seed                  # Seed 8 courses + demo users
npm run dev                   # Starts on :5000
```

### Frontend

```bash
cd frontend
cp .env.local.example .env.local   # Fill in Clerk keys + API URL
npm install
npm run dev                        # Starts on :3000
```

---

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@skillforge.dev | adminControl@123 |
| Instructor | instructor@skillforge.dev | teachInstructor@123 |
| Student | student@skillforge.dev | learnStudent@123 |

> Create these users in Clerk dashboard and assign roles via `publicMetadata: { role: "admin" }` etc., or use the Admin > Users panel to update roles after first sign-in.

---

## Deployment

### Frontend → Vercel
```bash
cd frontend && vercel --prod
```
Set env vars in Vercel dashboard.

### Backend → Render / Railway
- Build command: `npm run build`
- Start command: `npm start`
- Set all `.env` variables in the platform dashboard
- **Important:** Remove `app.listen()` is NOT needed here (unlike serverless) since Render/Railway runs a persistent server.

### Database → MongoDB Atlas
- Create a free M0 cluster
- Whitelist `0.0.0.0/0` for Render/Railway IPs
- Use connection string in `MONGO_URI`

---

## Color Palette

| Name | Hex | Usage |
|---|---|---|
| Indigo | `#4F46E5` | Primary — buttons, links, active states |
| Cyan | `#06B6D4` | Accent — highlights, charts |
| Amber | `#F59E0B` | Warm — ratings, badges, warnings |
| Slate | `#0F172A / #F8FAFC` | Neutral — backgrounds, text |
