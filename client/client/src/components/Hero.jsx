import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { ArrowDown, Brain, Sparkles, Clock, AlertTriangle } from 'lucide-react';

const thoughts = [
  "Did I turn off the stove?",
  "Was that email too formal?",
  "Why did they say 'k'?",
  "What if gravity stops?",
  "Am I breathing manually?",
  "Did I wave back weird?",
  "What does silence mean?",
];

const taglines = [
  "Where every thought spirals into seventeen more.",
  "Because one worry is never enough.",
  "Turning 'maybe' into a full-time career.",
  "Professionally manufacturing problems since forever.",
];

function FloatingThought({ text, x, y, delay, duration }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{
        opacity: [0, 0.85, 0.85, 0],
        scale: [0.6, 1, 1, 0.6],
        y: [20, 0, -30, -60],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 4 + 3,
        ease: 'easeInOut',
      }}
    >
      <div className="glass px-3 py-1.5 rounded-full text-xs font-medium text-theme-secondary border border-theme whitespace-nowrap shadow-lg">
        💭 {text}
      </div>
    </motion.div>
  );
}

function Particle({ x, y, size, color, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color }}
      animate={{
        y: [0, -80, 0],
        x: [0, Math.random() * 40 - 20, 0],
        opacity: [0, 0.6, 0],
        scale: [0, 1, 0],
      }}
      transition={{
        duration: Math.random() * 4 + 4,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 3,
        ease: 'easeInOut',
      }}
    />
  );
}

function TypewriterText({ texts }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[index];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 50);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 25);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, index, texts]);

  return (
    <span className="gradient-text-shimmer">
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="text-primary-400"
      >|</motion.span>
    </span>
  );
}

export default function Hero() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    color: ['rgba(99,102,241,0.5)', 'rgba(168,85,247,0.5)', 'rgba(236,72,153,0.4)', 'rgba(251,191,36,0.4)'][Math.floor(Math.random() * 4)],
    delay: Math.random() * 5,
  }));

  const floatingThoughtsData = thoughts.map((text, i) => ({
    text,
    x: 5 + (i % 4) * 22 + Math.random() * 8,
    y: 15 + Math.floor(i / 4) * 30 + Math.random() * 10,
    delay: i * 1.2,
    duration: Math.random() * 3 + 4,
  }));

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-theme pt-20">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.3, 1], x: [0, 40, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1], x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.4, 1], x: [0, 20, 0], y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
      </div>

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <Particle key={p.id} {...p} />
        ))}
      </div>

      {/* Floating thoughts */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        {floatingThoughtsData.map((t, i) => (
          <FloatingThought key={i} {...t} />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <div className="badge gap-2 text-sm">
            <Sparkles size={13} />
            Est. Since the First Sleepless Night
            <Sparkles size={13} />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="text-theme-secondary text-lg sm:text-xl font-medium mb-2 tracking-widest uppercase font-mono">
            Official Website of the
          </div>
          <h1 className="font-display font-black leading-none mb-2" style={{ fontSize: 'clamp(2.8rem, 9vw, 7rem)' }}>
            <span className="text-theme">Ministry of</span>
            <br />
            <span className="gradient-text">Overthinking</span>
          </h1>
        </motion.div>

        {/* Typewriter tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl sm:text-2xl text-theme-secondary font-medium mt-4 mb-8 min-h-[2rem]"
        >
          <TypewriterText texts={taglines} />
        </motion.div>

        {/* Live Stats Strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {[
            { icon: Brain, label: '3.7B thoughts/day', color: 'text-primary-400' },
            { icon: AlertTriangle, label: '99.9% worry accuracy', color: 'text-gold-400' },
            { icon: Clock, label: '∞ sleepless nights', color: 'text-pink-400' },
          ].map(({ icon: Icon, label, color }) => (
            <motion.div
              key={label}
              className="glass flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-sm font-medium text-theme-secondary"
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <Icon size={14} className={color} />
              {label}
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            className="btn-primary text-lg px-8 py-4 flex items-center gap-2 justify-center relative overflow-hidden"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => document.querySelector('#join')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Brain size={20} />
            Apply for Citizenship
          </motion.button>
          <motion.button
            className="btn-secondary text-lg px-8 py-4 flex items-center gap-2 justify-center"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => document.querySelector('#meter')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Sparkles size={20} />
            Take the Quiz
          </motion.button>
        </motion.div>

        {/* Spinning ring decoration */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-10 pointer-events-none hidden lg:block">
          <motion.div
            className="w-[600px] h-[600px] rounded-full border border-primary-500/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            style={{ position: 'absolute', top: '-100px', left: '-300px' }}
          />
          <motion.div
            className="w-[800px] h-[800px] rounded-full border border-purple-500/5"
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
            style={{ position: 'absolute', top: '-200px', left: '-400px' }}
          />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-theme-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll to overthink more</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
