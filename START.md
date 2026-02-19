# Ministry of Overthinking — Start Guide

## Quick Start (2 terminals)

### Terminal 1 — Backend Server
```bash
cd event-project/server
npm start
# Server runs on http://localhost:5000
```

### Terminal 2 — Frontend Dev Server
```bash
cd event-project/client/client
npm run dev
# App runs on http://localhost:5173
```

Then open **http://localhost:5173** in your browser.

---

## API Endpoints (localhost:5000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/thought` | Random overthinking thought |
| GET | `/api/thoughts/all` | All thoughts |
| GET | `/api/departments` | Department list |
| GET | `/api/stats` | Ministry statistics |
| POST | `/api/apply` | Submit citizenship application |
| GET | `/api/quiz/result?score=75` | Get quiz result by score |

## Features
- 🌙 Dark / Light mode toggle
- 🧠 Animated hero with floating thoughts
- 🏛️ 6 expandable department cards
- 📊 Stats section with animated counters
- 🎯 Interactive 5-question Overthink-O-Meter quiz
- 💭 Live thought generator (connected to backend)
- ⭐ Testimonials carousel (auto-rotates)
- 📝 Citizenship application form (connected to backend)
- 📱 Fully responsive
