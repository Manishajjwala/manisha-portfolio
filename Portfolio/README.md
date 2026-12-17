# Manisha Jhunjhunwala - Full Stack Developer (MERN) Portfolio

A performant, responsive single-page portfolio website built using **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

This portfolio showcases the technical skills, work experience, projects, education, certifications, and achievements of **Manisha Jhunjhunwala**, Full Stack Developer (MERN).

---

## Key Features

- **Glassmorphism & Animated Gradient System**: Custom dark and light theme tokens with subtle gradient loops on accents, borders, and hero blobs.
- **Persistent Light / Dark Theme Engine**: Theme state managed via React Context (`ThemeContext.jsx`) and synchronized with `localStorage` and the `data-theme` root attribute.
- **Initial Loading Screen**: Animated loader (`Loader.jsx`) featuring a rotating gradient ring, `MJ` initials badge, and smooth unmount transitions powered by Framer Motion.
- **Floating Pill Glass Navbar**: Sticky top navbar with active section tracking, smooth scroll navigation, theme switcher, and mobile drawer.
- **Hero Section**: Display header in *Space Grotesk*, role title, summary, CTA buttons, and social links.
- **About, Skills, Education, Certifications & Achievements**: Categorized skills (Languages, Frontend, Backend, Databases, CMS, Tools, Fundamentals) paired with icons (`TechIcon.jsx`), alongside academic credentials, certifications, and achievements.
- **Work Experience**: Timeline cards covering roles at Aston Media Pvt. Ltd., Vneviks Skill Tech Pvt. Ltd., and NovaNectar Services Pvt. Ltd.
- **Responsive 2x2 Projects Grid**: Equal-height project cards displaying *Online Food Delivery System*, *World Travel Graph*, *Mini JavaScript Games*, and *Personal Portfolio Website* with tech stack chips and live links where available.
- **Interactive Contact Section**: Contact cards (with phone visibility gated by `SHOW_PHONE` in `src/data/content.js`) alongside a `mailto:`-backed message form.

---

## Tech Stack

| Category | Technology |
| :--- | :--- |
| **Core Framework** | React.js 19, Vite |
| **Styling** | Tailwind CSS v4, CSS Custom Properties |
| **Animations** | Framer Motion |
| **Icons** | Lucide React, React Icons (Simple Icons, Font Awesome 6) |
| **Typography** | Space Grotesk (Headings), Open Sans (Body) |
| **State Management** | React Context API |

---

## Getting Started

### Prerequisites

Ensure you have **Node.js** (v18.0.0 or higher) and **npm** installed.

### Installation & Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Available Scripts

- `npm run dev`: Starts the local development server.
- `npm run build`: Builds the production bundle into `dist/`.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint across the codebase.

---

## Customization

- **Portfolio Content**: All personal details, experience, projects, skills, education, certifications, achievements, and the `SHOW_PHONE` toggle live in [`src/data/content.js`](src/data/content.js).
- **Theme Tokens**: Dark and light theme variables are defined in [`src/index.css`](src/index.css) under `:root[data-theme="dark"]` and `:root[data-theme="light"]`.
