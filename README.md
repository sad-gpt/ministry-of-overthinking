# Ministry of Overthinking — Official Website

A satirical, fully interactive web application for the fictional "Ministry of Overthinking" — a government body dedicated to the art of worrying too much.

Live site: https://ministry-of-overthinking.vercel.app

---

## Table of Contents

- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Features & Button Guide](#features--button-guide)
  - [Navbar](#navbar)
  - [Hero Section](#hero-section)
  - [About Section](#about-section)
  - [Departments Section](#departments-section)
  - [Stats Section](#stats-section)
  - [Overthink-O-Meter Quiz](#overthink-o-meter-quiz)
  - [Thought Generator](#thought-generator)
  - [Testimonials](#testimonials)
  - [Contact / Apply for Citizenship](#contact--apply-for-citizenship)
  - [Footer](#footer)
- [API Endpoints](#api-endpoints)
- [Tech Stack](#tech-stack)

---

## Project Structure

```
event-project/
├── client/
│   └── client/               # React frontend (Vite)
│       ├── src/
│       │   ├── components/   # All page section components
│       │   ├── context/      # ThemeContext (dark/light mode)
│       │   ├── App.jsx       # Root component
│       │   └── main.jsx      # Entry point
│       ├── index.html
│       ├── package.json
│       └── tailwind.config.js
├── server/
│   ├── index.js              # Express API server
│   └── package.json
└── START.md                  # Quick start reference
```

---

## Getting Started

You need two terminals running simultaneously.

**1. Start the Backend (Port 5000)**
```bash
cd server
npm install
npm start
```

**2. Start the Frontend (Port 5173)**
```bash
cd client/client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. The frontend works even without the backend — it falls back to local data automatically.

---

## Features & Button Guide

### Navbar

The sticky top navigation bar. Stays visible as you scroll.

| Button / Element | What it does |
|---|---|
| **Logo (Zap icon + "Ministry of Overthinking")** | Scrolls back to the top of the page |
| **About** | Smooth-scrolls to the About section |
| **Departments** | Smooth-scrolls to the Departments section |
| **Overthink-O-Meter** | Smooth-scrolls to the quiz section |
| **Thoughts** | Smooth-scrolls to the Thought Generator section |
| **Join Us** | Smooth-scrolls to the Contact/Apply section |
| **Theme Toggle (Sun/Moon icon)** | Switches between dark mode and light mode. Your preference is saved in `localStorage` and persists on refresh |
| **Apply Now** (CTA button) | Smooth-scrolls to the Contact/Apply section |
| **Hamburger menu** (mobile only) | Opens/closes the mobile navigation drawer with all the above links |

---

### Hero Section

The full-screen landing banner.

| Button / Element | What it does |
|---|---|
| **"Apply for Citizenship"** (Brain icon) | Smooth-scrolls to the Contact form |
| **"Take the Quiz"** (Sparkles icon) | Smooth-scrolls to the Overthink-O-Meter quiz |
| **Scroll indicator arrow** (bottom of screen) | Visual cue — scroll down to continue |

**Animated elements (not interactive):**
- 7 floating overthinking thoughts drift upward and fade
- 18 colored particles animate across the screen
- The tagline cycles through 4 phrases using a typewriter effect
- Live stats badges (3.7B thoughts/day, 99.9% worry accuracy, ∞ sleepless nights) are displayed

---

### About Section

Describes the Ministry's mission and history.

**Value Cards (6 total):** Each card displays an icon, title, and description. They are static display cards — no click interaction.

**Timeline:** A chronological history of overthinking from "Day 1" to the present, displayed as alternating left/right cards. These are also display-only.

---

### Departments Section

Showcases the 6 official departments of the Ministry.

| Interaction | What it does |
|---|---|
| **"View Services" button** on any department card | Expands that card to reveal the department's list of services. Click again (or click another card's button) to collapse it |

**The 6 Departments:**

| Code | Name | Specialty |
|---|---|---|
| DWI-001 | Dept. of What-Ifs | Regret forecasting, alternative path mapping |
| BSG-002 | Bureau of Second-Guessing | Decision auditing, retroactive doubt injection |
| OHY-003 | Office of Hypotheticals | Improbable scenario planning, worst-case prep |
| DWC-004 | Division of Worst-Case Analysis | Catastrophe modeling, domino effect mapping |
| CUM-005 | Committee on Unread Messages | Text tone analysis, read receipt interpretation |
| I3A-006 | Institute of 3AM Thoughts | Cringe memory replay, existential dread scheduling |

---

### Stats Section

Displays 6 animated statistic cards. These are display-only with hover animations — no clickable interactions.

| Stat | Value |
|---|---|
| Thoughts Processed | 3.7B/day |
| Active Citizens | 847M+ |
| Worry Accuracy | 99.97% |
| Sleep Hours Lost | 12.4B hrs (this year) |
| Response Time | 0.3 seconds |
| Peak Operations | 3AM |

---

### Overthink-O-Meter Quiz

An interactive 5-question self-assessment quiz.

**How to use it:**

| Button / Element | What it does |
|---|---|
| **"Begin Assessment"** | Starts the quiz and shows the first question |
| **Answer option buttons (4 per question)** | Select your answer — the chosen option highlights. You must select one before proceeding |
| **"Next Question"** button | Advances to the next question. Disabled until an answer is selected |
| **"See Results"** button (replaces "Next" on question 5) | Triggers the 1.8s loading animation, then shows your result |
| **"Retake Assessment"** button (on results screen) | Resets the quiz back to the intro screen |

**Scoring & Result Tiers:**

| Score | Rank |
|---|---|
| 0–20 | Blissfully Unbothered |
| 21–45 | Casual Ponderer |
| 46–70 | Certified Overthinker |
| 71–95 | Professional Spiral-ist |
| 96–125 | Supreme Grand Overthinker |

The results screen shows your rank, a description, a visual score bar, and your "overthinking percentile."

---

### Thought Generator

Fetches and displays random overthinking thoughts. Connects to the backend API if available, otherwise uses a built-in local list.

| Button / Element | What it does |
|---|---|
| **"Generate Thought"** (main button) | Fetches a new random overthinking thought — from the backend API if connected, or from local fallback if offline |
| **Copy icon button** (appears on the thought display) | Copies the current thought to your clipboard. The button briefly shows a checkmark confirmation |
| **Connection status indicator** | Shows "Connected to Ministry" (green) when the backend is reachable, or "Offline Mode" (amber) when using local fallback |

**Recent Transmissions:** The last 5 generated thoughts are shown below the main display as a history log. They are display-only.

---

### Testimonials

A carousel of 6 testimonials from Ministry citizens.

| Button / Element | What it does |
|---|---|
| **Left chevron arrow** | Goes to the previous testimonial |
| **Right chevron arrow** | Goes to the next testimonial |
| **Dot indicators** (bottom of featured card) | Jump directly to a specific testimonial by clicking its dot |
| **Mini testimonial cards** (grid below) | Click any small card to make it the featured testimonial |

The carousel also auto-advances every 5 seconds.

---

### Contact / Apply for Citizenship

An application form to become an official citizen of the Ministry.

**Form Fields:**

| Field | Type | Notes |
|---|---|---|
| Full Name | Text input | Required |
| Email Address | Email input | Required |
| Primary Area of Worry | Dropdown | 8 options: unreplied messages, stove/appliances, existential dread, social replay, career decisions, physical symptoms, others' opinions, time running out |
| Overthinking Level | Slider (1–10) | Default is 5. Labels range from "Barely thinking" to "Supreme chaos" |
| What are you currently overthinking? | Textarea | Optional |

| Button | What it does |
|---|---|
| **"Submit Application"** | Submits the form. Shows a loading state ("Overthinking your application..."), then displays a success screen with your assigned Citizen ID and rank |
| **"Submit Another Application"** (on success screen) | Resets the form to submit again |

**Assigned Ranks by Overthinking Level:**

| Slider Level | Rank |
|---|---|
| 1–2 | Junior Overthinker |
| 3–4 | Senior Overthinker |
| 5–6 | Master of Maybes |
| 7–8 | Grand Hypotheticist |
| 9–10 | Supreme What-If Commander |

The form works offline — if the server is not running, a Citizen ID is generated locally and the success screen still appears.

---

### Footer

The bottom section of the page.

| Button / Element | What it does |
|---|---|
| **Ministry links** (About Us, Departments, etc.) | Smooth-scroll to the respective section |
| **Services links** (Overthink-O-Meter, Thought Generator, etc.) | Smooth-scroll to the respective section |
| **Citizens links** (Apply Now, etc.) | Smooth-scroll to the Contact section |
| **"Made with ❤️ and excessive worry"** | The heart pulses with an animation |
| **"If you're reading this..."** text | Hover over it to reveal a small easter egg message |

---

## API Endpoints

The Express backend runs on `http://localhost:5000`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Welcome message |
| `GET` | `/api/thought` | Returns a single random overthinking thought |
| `GET` | `/api/thoughts/all` | Returns all thoughts and a count |
| `GET` | `/api/departments` | Returns all department data |
| `GET` | `/api/stats` | Returns ministry statistics |
| `POST` | `/api/apply` | Submit a citizenship application (body: `name`, `email`, `primaryWorry`, `overthinkingLevel`) |
| `GET` | `/api/quiz/result?score=75` | Returns quiz result tier for a given score |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend framework | React 19 + Vite |
| Styling | Tailwind CSS + custom CSS variables |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Inter, Playfair Display, JetBrains Mono (Google Fonts) |
| Theme system | React Context API + localStorage |
| Backend | Node.js + Express |
| Package manager | npm |
