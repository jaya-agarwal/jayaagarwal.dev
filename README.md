# Jaya Agarwal — Portfolio

Personal portfolio site built with React + Vite, featuring a dark terminal/AI-inspired aesthetic, Three.js particle effects, and Framer Motion animations.

**Live site:** [jayaagarwal.dev](https://jayaagarwal.dev) <!-- update with your actual Vercel URL -->

## Tech Stack

- **Framework:** React 18 + Vite
- **Routing:** React Router DOM
- **Animation:** Framer Motion
- **3D/Graphics:** Three.js (particle canvas hero)
- **Icons:** React Icons
- **Styling:** Plain CSS (component-scoped)

## Features

- Dark terminal-inspired UI with a custom purple/cyan palette (Space Grotesk + JetBrains Mono)
- Interactive Three.js particle canvas hero with cursor reactivity
- Custom lagging cursor
- Sticky-scroll, stacked-card project showcase
- Fully responsive across desktop, tablet, and mobile
- Downloadable resume (PDF) directly from the Resume page
- Blog section with individual post pages
- Testimonials and contact sections

## Pages

| Route         | Description                          |
|---------------|---------------------------------------|
| `/`           | Home — hero, stats, testimonials      |
| `/about`      | About — education, skills             |
| `/projects`   | Project showcase (DevAPI Lite, Crapplet Innovations, Reply-Intent Classifier, Smart Udhaar Khaata) |
| `/resume`     | Resume — full breakdown + PDF download |
| `/blog`       | Blog listing                          |
| `/blogs/:id`  | Individual blog post                  |
| `/contact`    | Contact form + social links           |

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Installation

```bash
git clone https://github.com/jaya-agarwal/jayaagarwal.dev.git
cd jayaagarwal.dev
npm install
```

### Development

```bash
npm run dev
```

Runs the app locally, usually at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

`npm run build` outputs a production-ready build to the `dist/` folder. `npm run preview` serves that build locally to sanity-check before deploying.

## Deployment

This project is configured for zero-config deployment on **Vercel**:

1. Push the repo to GitHub.
2. Import the repo on [vercel.com](https://vercel.com) — Vercel auto-detects the Vite framework.
3. Deploy. No environment variables or extra config needed.

A `vercel.json` is included with a SPA rewrite rule so client-side routes (`/projects`, `/resume`, etc.) resolve correctly on direct load or refresh.

## Project Structure

```
portfolio/
├── public/
│   └── Jaya_Agarwal_Resume.pdf
├── src/
│   ├── assets/          # images
│   ├── component/       # page components (Home, About, Projects, Resume, Blogs, etc.)
│   ├── screens/
│   │   └── Dashboard.jsx
│   ├── App.jsx           # routes
│   ├── main.jsx
│   └── index.css
├── index.html
├── vercel.json
├── vite.config.js
└── package.json
```

## Contact

- **Email:** jayaagarwal712@gmail.com
- **LinkedIn:** [linkedin.com/in/jaya-agarwal-990b4b27b](https://www.linkedin.com/in/jaya-agarwal-990b4b27b)
- **GitHub:** [github.com/jaya-agarwal](https://github.com/jaya-agarwal)
