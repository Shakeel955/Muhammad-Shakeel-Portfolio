# Muhammad Shakeel — Personal Portfolio

A modern, responsive developer portfolio built with **HTML5, CSS3 and vanilla JavaScript**: no frameworks, no build step and no dependencies.

> **Personalise it in one place:** edit [`js/config.js`](js/config.js).
> For step-by-step instructions, see **[CUSTOMIZATION-GUIDE.md](CUSTOMIZATION-GUIDE.md)**.

---

## ✨ Features

| Area | What's included |
|------|-----------------|
| **Design** | Dark navy theme (plus an optional light theme) with electric-blue, violet and cyan gradients, glowing accents, self-hosted **Sora** display font and a consistent design system built on CSS variables |
| **Hero** | Name-led headline, tagline, typing animation (4 roles), CTA buttons, optional *Download CV* button, quick facts derived from your config (project count, technology count, live GitHub repo count), social icons, and your photo inside an **animated orbit of your skill icons** |
| **Tech ticker** | Scrolling band of every technology from your skills and projects (pauses on hover) |
| **About** | Intro paragraphs, education card, interests and goals, profile photo |
| **Skills** | **Bento grid** of tech tiles with per-technology glow, plus an auto-generated *Also worked with* card listing technologies used in your projects. Optional level rings appear only if you set a level |
| **Projects** | Featured wide card plus a 2-column grid, **category filters** with counts (built automatically from each project's `type`), tech badges, and GitHub and Live Demo buttons |
| **Journey** | Education and Experience timelines that draw themselves as you scroll, an *In progress* status, an optional semester progress bar, CGPA and coursework (placeholders until you add them) |
| **GitHub** | **My code on GitHub** section: profile stats and your latest public repositories, loaded from the GitHub API with a one-hour browser cache and a graceful offline fallback |
| **Credentials** | Certificate cards (holographic hover, *View credential* link) and an achievements list, as placeholders only, with friendly empty states |
| **Contact** | Contact cards and a validated form (required fields, email format, length, live errors, character counter, honeypot spam trap), ready to connect to Formspree, Web3Forms or your own backend |
| **Footer** | Brand, tagline, navigation, socials, dynamic year, back-to-top link |
| **Navigation** | Sticky header, smooth scrolling with header offset, active-section highlighting, and an accessible hamburger menu that closes on link click, overlay tap, Escape or resize |
| **Extras** | **Light / dark theme toggle** (remembered), **Ctrl + K quick search** (sections, projects, copy email, links), optional WhatsApp button and availability badge, scroll progress bar, scroll reveal animations, floating back-to-top button, cursor-following card glow, toast messages |
| **Quality** | Semantic HTML, skip link, visible focus states, ARIA labels, keyboard focus trap in the mobile menu, `prefers-reduced-motion` support, SEO meta tags, SVG favicon |
| **Honesty** | Placeholder links (`[ADD …]`) are never turned into fake links. They show "coming soon". The form never claims to send a message unless an email service is actually connected |

## 📁 Project structure

```
Portfolio/
├── index.html                  # Page markup (all sections)
├── css/
│   └── style.css               # Design system, layout, components, responsive rules
├── js/
│   ├── config.js               # ⭐ YOUR PERSONAL INFORMATION (edit this)
│   └── script.js               # Rendering and all interactive features
├── assets/
│   ├── images/
│   │   ├── profile-placeholder.svg
│   │   └── projects/           # Project thumbnails (khareedo, ludo-king, za-fragrance, placeholder)
│   ├── icons/                  # favicon + skill and category icons (SVG)
│   └── fonts/                  # Self-hosted Sora font (SIL Open Font License)
├── .vscode/extensions.json     # Recommends the Live Server extension
├── start-server.bat            # Optional: one-click local server (uses Python if installed)
├── README.md
└── CUSTOMIZATION-GUIDE.md
```

## 🚀 Running the website

### Option 1: Open directly (simplest)
Double-click **`index.html`**, or right-click it and choose **Open with → Chrome / Edge / Firefox**.
Everything works from the file system. No server is needed.

### Option 2: VS Code + Live Server (recommended while editing)
1. Open VS Code → **File → Open Folder…** → select this project folder.
2. Install the **Live Server** extension by Ritwick Dey. VS Code will suggest it automatically.
3. Right-click `index.html` → **Open with Live Server**.
4. The site opens at `http://127.0.0.1:5500` and reloads every time you save a file.

### Option 3: Local server via script
Double-click **`start-server.bat`**. If Python is installed it serves the site at `http://localhost:8000`. Otherwise it opens `index.html` directly.

## 🌐 Browser support
Latest versions of Chrome, Edge, Firefox and Safari (desktop and mobile).

## 🧪 Testing performed
The site was tested in headless Google Chrome using an automated script:
- no console errors or failed requests
- every navigation link, button, CTA and the mobile menu (open, link tap, overlay tap, Escape, resize)
- project filters, hero orbit and quick facts, ticker, Journey timelines and progress bar, credential cards and empty states
- active-link highlighting, smooth scrolling, back-to-top and the progress bar
- form validation and submit flows: not connected, connected success, connected failure
- scroll reveals and typing animation
- no horizontal overflow at 10 viewport widths from 320 px to 2560 px (95 automated checks in total)

Screenshots of desktop and mobile layouts were reviewed visually.

## 📦 Deploying (optional)
This is a static site, so any static host works: **GitHub Pages**, **Netlify** (drag and drop the folder) or **Vercel**. Upload the folder contents as they are.

## 📄 License
Personal portfolio of Muhammad Shakeel. Feel free to use the code structure for learning purposes.
