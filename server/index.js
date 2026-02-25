const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

// ─── Data ─────────────────────────────────────────────────────────────────────
const overthinkingThoughts = [
  "Did I turn off the stove? I definitely left the stove on. The house is probably on fire. Why am I not more worried about this?",
  "That email I sent 3 years ago might have had a typo. They all know. They've always known.",
  "What if gravity suddenly decides to take a day off? I should probably sit down... but what if the chair collapses?",
  "I said 'you too' when the waiter said 'enjoy your meal'. I need to move to a different country.",
  "My friend said 'sounds good' instead of 'sounds great'. We're definitely not friends anymore.",
  "What if the concept of time is just a collective delusion? Also, am I pronouncing my own name correctly?",
  "I waved back at someone who wasn't waving at me. I'm going to remember this at 3am for the next 15 years.",
  "Did my boss's 'ok' mean actual okay or passive-aggressive okay? Running 47 simulations now.",
  "What if I blink at the wrong moment and miss something important? How much have I already missed due to blinking?",
  "My doctor said 'see you next year' but what if they meant something by that? Are they predicting something?",
  "I used a question mark instead of a period. My entire professional reputation is now in question.",
  "Is my laugh weird? I've been doing it wrong for 25 years and nobody told me.",
  "What if parallel universe me made all the right choices? And we're connected somehow? And they're judging me?",
  "I said 'no worries' but I have, in fact, approximately 847 worries.",
  "If a tree falls in a forest and I overthink it, does it make a sound? Also, was I supposed to prevent it?",
  "My plant looks slightly less green today. This is definitely my fault. Everything is my fault.",
  "Did I dream that memory or did it actually happen? What if all my memories are dreams? What if I'm dreaming now?",
  "Someone said 'we should hang out sometime' — do they mean it or is this just social protocol? I've been analyzing this for 6 months.",
];

const departments = [
  { name: "Department of What-Ifs", staff: 4200, cases: "12M/year" },
  { name: "Bureau of Second-Guessing", staff: 3800, cases: "9.7M/year" },
  { name: "Office of Hypothetical Scenarios", staff: 5100, cases: "15M/year" },
  { name: "Division of Worst-Case Analysis", staff: 2900, cases: "7.2M/year" },
];

const applications = [];

// ─── Routes ───────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Ministry of Overthinking API. Please hold — we are currently overthinking your request.' });
});

app.get('/api/thought', (req, res) => {
  const randomThought = overthinkingThoughts[Math.floor(Math.random() * overthinkingThoughts.length)];
  res.json({ thought: randomThought, timestamp: new Date().toISOString() });
});

app.get('/api/thoughts/all', (req, res) => {
  res.json({ thoughts: overthinkingThoughts, total: overthinkingThoughts.length });
});

app.get('/api/departments', (req, res) => {
  res.json({ departments });
});

app.get('/api/stats', (req, res) => {
  res.json({
    stats: {
      dailyThoughts: 3700000000,
      citizensEnrolled: 847293847,
      problemsInvented: 99742834,
      sleepHoursLost: 12400000000,
      worryAccuracy: 99.97,
    }
  });
});

app.post('/api/apply', (req, res) => {
  const { name, email, primaryWorry, overthinkingLevel } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required to process your excessive application.' });
  }

  const citizenId = `MOO-${Date.now()}-${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`;
  const ranks = ['Junior Overthinker', 'Senior Overthinker', 'Master of Maybes', 'Grand Hypotheticist', 'Supreme What-If Commander'];
  const rank = ranks[Math.min(Math.floor((overthinkingLevel || 5) / 2), ranks.length - 1)];

  const application = { id: citizenId, name, email, primaryWorry, rank, appliedAt: new Date().toISOString() };
  applications.push(application);

  res.status(201).json({
    success: true,
    message: `Congratulations, ${name}! Your application has been received. We've already overthought it 47 times.`,
    citizenId,
    rank,
    certificateMessage: `You are hereby recognized as a ${rank} of the Ministry of Overthinking.`,
  });
});

app.get('/api/quiz/result', (req, res) => {
  const { score } = req.query;
  const s = parseInt(score) || 0;

  let title, description, emoji;
  if (s <= 20) {
    title = "Casual Ponderer"; description = "You think things through, but you know when to stop. Suspicious."; emoji = "🤔";
  } else if (s <= 40) {
    title = "Certified Thinker"; description = "You occasionally spiral, but you recover. We're watching you."; emoji = "💭";
  } else if (s <= 60) {
    title = "Professional Second-Guesser"; description = "You've second-guessed at least 3 things since reading this."; emoji = "🌀";
  } else if (s <= 80) {
    title = "Senior Hypotheticist"; description = "You've already imagined 12 ways this quiz result could ruin your life."; emoji = "🧠";
  } else {
    title = "Supreme Grand Overthinker"; description = "You are the Ministry's finest. The void stares back and you stare harder."; emoji = "👑";
  }

  res.json({ score: s, title, description, emoji, percentile: Math.min(99, s + Math.floor(Math.random() * 10)) });
});

// ─── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🧠 Ministry of Overthinking Server`);
  console.log(`   Running on http://localhost:${PORT}`);
  console.log(`   Currently overthinking ${PORT} possible failure modes.\n`);
});
