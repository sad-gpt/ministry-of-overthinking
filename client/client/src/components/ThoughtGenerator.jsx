import { useRef, useState, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Zap, RefreshCw, Copy, Check, Wifi, WifiOff } from 'lucide-react';

const localThoughts = [
  "Did I turn off the stove? I definitely left the stove on. The house is probably on fire. Why am I not more worried about this?",
  "That email I sent 3 years ago might have had a typo. They all know. They've always known.",
  "What if gravity suddenly decides to take a day off? I should probably sit down... but what if the chair collapses?",
  "I said 'you too' when the waiter said 'enjoy your meal'. I need to move to a different country.",
  "My friend said 'sounds good' instead of 'sounds great'. We're definitely not friends anymore.",
  "What if the concept of time is just a collective delusion? Also, am I pronouncing my own name correctly?",
  "I waved back at someone who wasn't waving at me. I'm going to remember this at 3am for the next 15 years.",
  "Did my boss's 'ok' mean actual okay or passive-aggressive okay? Running 47 simulations now.",
  "What if I blink at the wrong moment and miss something important? How much have I already missed due to blinking?",
  "My doctor said 'see you next year' but what if they meant something by that?",
  "I used a question mark instead of a period. My entire professional reputation is now in question.",
  "Is my laugh weird? I've been doing it wrong for 25 years and nobody told me.",
  "What if parallel universe me made all the right choices and is judging me right now?",
  "I said 'no worries' but I have, in fact, approximately 847 worries.",
  "Someone said 'we should hang out sometime' — do they mean it or is this social protocol? Six months of analysis ongoing.",
];

export default function ThoughtGenerator() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const [thought, setThought] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [online, setOnline] = useState(true);
  const [history, setHistory] = useState([]);

  const fetchThought = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/thought`, { signal: AbortSignal.timeout(15000) });
      const data = await res.json();
      setThought(data.thought);
      setOnline(true);
      setHistory((prev) => [data.thought, ...prev].slice(0, 5));
    } catch {
      // Fallback to local thoughts
      const random = localThoughts[Math.floor(Math.random() * localThoughts.length)];
      setThought(random);
      setOnline(false);
      setHistory((prev) => [random, ...prev].slice(0, 5));
    } finally {
      setLoading(false);
    }
  }, []);

  const copyThought = () => {
    if (!thought) return;
    navigator.clipboard.writeText(thought);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="thoughts" className="section bg-theme-secondary relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        <motion.div
          className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[700px] h-64 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.07) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="badge mb-4 mx-auto">Live Feed</div>
          <h2 className="section-title text-theme mb-4">
            Thought <span className="gradient-text">Generator</span>
          </h2>
          <p className="section-subtitle text-theme-secondary mx-auto text-center">
            Receive a fresh, ministry-approved overthinking thought. Straight from our servers to your anxiety.
          </p>
        </motion.div>

        {/* Main generator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card rounded-3xl p-8 md:p-10 mb-6"
        >
          {/* Connection status */}
          <div className="flex justify-end mb-4">
            <div className={`flex items-center gap-1.5 text-xs font-medium ${online ? 'text-green-400' : 'text-amber-400'}`}>
              {online ? <Wifi size={12} /> : <WifiOff size={12} />}
              {online ? 'Connected to Ministry' : 'Offline Mode'}
            </div>
          </div>

          {/* Thought display */}
          <div className="min-h-[120px] flex items-center justify-center mb-8">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-3 h-3 rounded-full bg-primary-500"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                      />
                    ))}
                  </div>
                  <p className="text-theme-muted text-sm">Accessing Ministry archives...</p>
                </motion.div>
              ) : thought ? (
                <motion.div
                  key={thought}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="relative"
                >
                  <div className="absolute -top-4 -left-2 text-6xl text-primary-500/20 font-display leading-none select-none">&ldquo;</div>
                  <p className="text-theme text-lg md:text-xl leading-relaxed font-medium text-center px-6 relative z-10">
                    {thought}
                  </p>
                  <div className="absolute -bottom-6 -right-2 text-6xl text-primary-500/20 font-display leading-none select-none">&rdquo;</div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <div className="text-5xl mb-3">💭</div>
                  <p className="text-theme-muted text-base">Press the button to receive your complimentary existential spiral.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <motion.button
              className="btn-primary flex items-center gap-2 justify-center px-8"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={fetchThought}
              disabled={loading}
            >
              <motion.div animate={loading ? { rotate: 360 } : {}} transition={{ duration: 0.8, repeat: loading ? Infinity : 0, ease: 'linear' }}>
                {loading ? <RefreshCw size={18} /> : <Zap size={18} />}
              </motion.div>
              {loading ? 'Generating...' : 'Generate Thought'}
            </motion.button>

            {thought && (
              <motion.button
                className="btn-secondary flex items-center gap-2 justify-center"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={copyThought}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Check size={18} className="text-green-400" />
                    </motion.div>
                  ) : (
                    <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Copy size={18} />
                    </motion.div>
                  )}
                </AnimatePresence>
                {copied ? 'Copied!' : 'Copy Thought'}
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* History */}
        {history.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-semibold text-theme-secondary text-sm uppercase tracking-wider mb-3 text-center">
              Recent Transmissions
            </h3>
            <div className="space-y-2">
              {history.map((t, i) => (
                <motion.div
                  key={`${t}-${i}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass px-4 py-3 rounded-xl border border-theme text-theme-muted text-sm leading-relaxed line-clamp-1"
                >
                  <span className="text-primary-500 mr-2">#{i + 1}</span>
                  {t}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
