# Aerupilli Bhaskara Rao — Developer & Data Engineering Portfolio

A clean, responsive personal portfolio website and full-stack CMS built with **Next.js 14**, **Prisma**, and **Tailwind CSS** for **Aerupilli Bhaskara Rao** (B.Tech Information Technology student & Google Cloud Certified Professional Data Engineer).

---

## ✨ Key Features

- **Scroll-Aware Hero Video Background**: Auto-playing ambient hero video (`BackgroundVideoSlideshow`) with mute/unmute control that smoothly fades out and pauses automatically when scrolling past the hero section to keep content readable and conserve CPU/GPU resources.
- **Minimalist Glassmorphic UI & Typography**: Styled with `Inter` and `JetBrains Mono` via `next/font/google`, frosted glass cards (`card-clean`), dark/light mode support, and smooth scrolling via Lenis.
- **Featured Engineering Projects (`ProjectsGrid`)**: Filterable project showcase with detailed architecture modals covering:
  - *Autonomous Deep Research Agent* (Python, FastAPI, LangChain, OpenAI, Playwright)
  - *Post Model System // AI Publishing Platform* (Python, Django, PostgreSQL, Groq LLM)
  - *AI-Powered Interview Simulation System* (MERN Stack, Face-API.js, Web Speech API, LLM)
  - *Skill Buddy – AI-Powered Skill Mapping Platform* (MERN Stack, REST APIs)
  - *Steam Game Recommendation System* (Python, Pandas, Scikit-learn, EDA)
- **Verified Certificates Gallery (`CertificatesSection`)**: Framed certificate previews stored locally under `public/uploads/certificates/` with category filters and a full-view `MediaLightbox` modal linking to original credentials.
- **Skills Matrix & Career Timeline**: Categorized technical skills (`SkillsRadar`), internship & academic timeline (`ExperienceTimeline`), and database-backed contact form (`ContactSection`).
- **Admin Control Panel (`/admin`)**: NextAuth-protected dashboard for managing projects, certificates, skills, experience, testimonials, hero settings, messages, and media uploads.

---

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router), React 18, TypeScript
- **Styling & Motion**: Tailwind CSS, Framer Motion, Lenis, Lucide React
- **Database & ORM**: Prisma ORM with SQLite (local) / PostgreSQL (production)
- **Authentication**: NextAuth.js (Credentials Provider with `bcryptjs`)
- **Forms & Validation**: React Hook Form, Zod, Sonner

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** (v18.17+ or v20+)
- **npm**

### 2. Installation
```bash
npm install
```

### 3. Initialize Database & Seed Data
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Admin Dashboard Access

- **Admin URL**: [http://localhost:3000/admin](http://localhost:3000/admin)
- **Default Email**: `admin@portfolio.com`
- **Default Password**: `Admin123!`

*(Configured via `.env` — change these credentials before deploying to production.)*

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
# Database connection (SQLite for local, PostgreSQL for production)
DATABASE_URL="file:./dev.db"

# NextAuth Configuration
NEXTAUTH_SECRET="your-secure-secret-key-at-least-32-chars"
NEXTAUTH_URL="http://localhost:3000"

# Admin Seed Credentials
ADMIN_EMAIL="admin@portfolio.com"
ADMIN_PASSWORD="Admin123!"
ADMIN_NAME="Aerupilli Bhaskara Rao"

# Cloudinary (Optional)
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

---

## 📁 Project Structure

```text
portfolio/
├── prisma/
│   ├── schema.prisma          # Database models (Project, Certificate, Skill, Experience, etc.)
│   └── seed.ts                # Database seed script
├── public/
│   ├── backgrounds/           # Static background assets
│   ├── uploads/certificates/  # Certificate preview thumbnails
│   └── videos/                # Hero background video assets
├── src/
│   ├── app/
│   │   ├── api/               # Next.js App Router API routes
│   │   ├── admin/             # NextAuth-protected admin dashboard pages
│   │   ├── layout.tsx         # Root layout (Inter & JetBrains Mono fonts, Lenis, Toaster)
│   │   ├── page.tsx           # Server-rendered portfolio home page
│   │   └── globals.css        # Theme variables and glass card styles
│   ├── components/
│   │   ├── public/            # HeroSection, BackgroundVideoSlideshow, ProjectsGrid, CertificatesSection, etc.
│   │   └── admin/             # Admin CRUD tables and media components
│   ├── lib/                   # Prisma client, NextAuth config, upload & utility helpers
│   └── types/                 # Shared TypeScript interfaces
```

---

## 📄 License

MIT License.
