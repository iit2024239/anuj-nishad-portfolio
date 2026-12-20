# Anuj Nishad — 3D Developer Portfolio

Personal portfolio website for **Anuj Nishad**, 3rd-year B.Tech Information Technology undergraduate at **Indian Institute of Information Technology, Allahabad (IIIT Allahabad)**.

Built with React, Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber, Lucide Icons, and an optional Express + Nodemailer backend for the contact form.

## Features

- **Dark Developer Theme** (`#08090D` / `#10121A`) with electric blue, cyan, and violet accents and glassmorphism cards
- **Interactive 3D Hero Scene** using Three.js & React Three Fiber (lazy-loaded, DPR-capped, WebGL fallback, `prefers-reduced-motion` support)
- **Mouse-Responsive Ambient Backdrop** & smooth scroll-triggered reveals
- **Sticky Glass Navigation** with IntersectionObserver active section highlighting and responsive mobile drawer
- **Interactive Skills Filter** categorized with clean icons and **no fake percentages**
- **Featured Projects Showcase** with bespoke high-DPI conceptual visuals (DRIFT-SEPSIS as the primary featured project, and Personal Developer Portfolio Website)
- **Education Timeline** & **Editable Achievement Placeholders** (no fabricated accomplishments)
- **Live GitHub Integration** fetching public profile and repository data for `IIT2024239` from the GitHub REST API (no fake stats)
- **Validated Contact Form** connected to Express + Nodemailer (`server/index.js`) with honest error handling and a prefilled `mailto:` fallback when SMTP is not configured
- **Print-Ready Resume Modal** generated strictly from verified portfolio details until your official PDF is placed in `public/resume/`

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the frontend development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`.

3. **Run the contact form backend (optional, required for live email delivery):**
   - Copy `.env.example` to `.env` and fill in your SMTP credentials:
     ```bash
     cp .env.example .env
     ```
   - Start the server in a separate terminal:
     ```bash
     npm run server
     ```
   Vite proxies `/api` requests to `http://localhost:3001`.

4. **Build for production:**
   ```bash
   npm run build
   npm run preview
   ```

## Customization Guide

All personal details, links, projects, education, and editable placeholders live in one file:

- `src/data/portfolio.js`

Optional assets:
- **Profile Photo**: Loaded from `public/profile.jpg`. Replace that file if you ever want to update your portrait.
- **Resume PDF**: Place `Anuj_Nishad_Resume.pdf` in `public/resume/` and set `resumeUrl: '/resume/Anuj_Nishad_Resume.pdf'`.
- **LinkedIn URL**: Set `linkedinUrl` in `src/data/portfolio.js`.
- **Project Links**: Set `githubUrl` and `demoUrl` for each project once published.
