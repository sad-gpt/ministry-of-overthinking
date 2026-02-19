import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Brain, ChevronRight, RotateCcw, Award, Loader } from 'lucide-react';

const questions = [
  {
    q: 'Someone read your message but hasn\'t replied in 10 minutes. You think:',
    options: [
      { text: 'They\'re just busy. No big deal.', score: 0 },
      { text: 'Maybe my wording was off?', score: 5 },
      { text: 'They\'re definitely mad. I review the message.', score: 15 },
      { text: 'I\'ve already drafted 3 follow-up messages and deleted them.', score: 25 },
    ],
  },
  {
    q: 'You\'re about to make a decision. You:',
    options: [
      { text: 'Just decide. Life\'s short.', score: 0 },
      { text: 'Make a quick pros/cons list.', score: 5 },
      { text: 'Create a spreadsheet with weighted criteria.', score: 15 },
      { text: 'Research every possible outcome across 12 tabs for 4 hours then ask 7 people.', score: 25 },
    ],
  },
  {
    q: 'Someone gives you a compliment. Your immediate thought:',
    options: [
      { text: 'Thank you! That\'s nice.', score: 0 },
      { text: 'Oh, that\'s kind of them.', score: 3 },
      { text: 'Do they actually mean it?', score: 12 },
      { text: 'They\'re being polite. Something bad is about to happen.', score: 25 },
    ],
  },
  {
    q: 'You can\'t sleep. It\'s 3am. You:',
    options: [
      { text: 'Count sheep. Fall asleep within minutes.', score: 0 },
      { text: 'Scroll for a bit, drift off eventually.', score: 5 },
      { text: 'Replay every embarrassing moment from the last decade.', score: 15 },
      { text: 'Solve every unsolved problem in my life + plan 40 contingencies.', score: 25 },
    ],
  },
  {
    q: 'After sending an important email, you:',
    options: [
      { text: 'Close the tab and move on.', score: 0 },
      { text: 'Quickly re-read it once.', score: 5 },
      { text: 'Re-read it 5 times looking for errors.', score: 15 },
      { text: 'Find a typo 10 seconds later. Consider leaving the country.', score: 25 },
    ],
  },
];

const results = [
  { min: 0, max: 20, title: 'Blissfully Unbothered', desc: 'Frankly, we\'re suspicious. Are you even trying? The Ministry may investigate.', emoji: '😎', color: 'from-green-500 to-teal-600' },
  { min: 21, max: 45, title: 'Casual Ponderer', desc: 'You think things through but know when to stop. Concerning restraint. We\'re watching.', emoji: '🤔', color: 'from-teal-500 to-blue-600' },
  { min: 46, max: 70, title: 'Certified Overthinker', desc: 'A solid member of our community. You\'ve second-guessed 3 things since this sentence started.', emoji: '💭', color: 'from-primary-500 to-purple-600' },
  { min: 71, max: 95, title: 'Professional Spiral-ist', desc: 'You have a gift. Every thought branches into seventeen. You are what we aspire to be.', emoji: '🌀', color: 'from-purple-500 to-pink-600' },
  { min: 96, max: 125, title: 'Supreme Grand Overthinker', desc: 'You are the pinnacle of our ministry. The void stares back and you\'ve already overthought that too.', emoji: '👑', color: 'from-gold-400 to-orange-500' },
];

export default function OverthinkoMeter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [step, setStep] = useState(0); // 0 = intro, 1-5 = questions, 6 = result
  const [scores, setScores] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const totalScore = scores.reduce((a, b) => a + b, 0);
  const result = results.find((r) => totalScore >= r.min && totalScore <= r.max) || results[results.length - 1];
  const pct = Math.min(100, Math.round((totalScore / 125) * 100));

  const qIndex = step - 1;
  const currentQ = questions[qIndex];

  const handleSelect = (score) => {
    setSelected(score);
  };

  const handleNext = () => {
    if (selected === null) return;
    const newScores = [...scores, selected];
    setScores(newScores);
    setSelected(null);
    if (step < questions.length) {
      setStep(step + 1);
    } else {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep(questions.length + 1);
      }, 1800);
    }
  };

  const handleReset = () => {
    setStep(0);
    setScores([]);
    setSelected(null);
  };

  return (
    <section id="meter" className="section bg-theme relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      <div ref={ref} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <div className="badge mb-4 mx-auto">Interactive Assessment</div>
          <h2 className="section-title text-theme mb-4">
            The <span className="gradient-text">Overthink-O-Meter</span>
          </h2>
          <p className="section-subtitle text-theme-secondary mx-auto text-center">
            A clinically un-validated assessment to quantify your overthinking tendencies.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card rounded-3xl overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {/* INTRO */}
            {step === 0 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-8 md:p-10 text-center"
              >
                <motion.div
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-xl"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Brain size={44} className="text-white" />
                </motion.div>
                <h3 className="font-display font-bold text-2xl text-theme mb-3">Ready to Assess Your Brain?</h3>
                <p className="text-theme-secondary mb-8 leading-relaxed">
                  5 questions. Completely unscientific. Scarily accurate. Results may cause you to overthink your results.
                </p>
                <button
                  className="btn-primary text-lg px-10 py-4 flex items-center gap-2 mx-auto"
                  onClick={() => setStep(1)}
                >
                  Begin Assessment <ChevronRight size={20} />
                </button>
              </motion.div>
            )}

            {/* QUESTION */}
            {step >= 1 && step <= questions.length && !loading && (
              <motion.div
                key={`q-${step}`}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="p-8 md:p-10"
              >
                {/* Progress */}
                <div className="flex items-center justify-between mb-6">
                  <div className="text-sm font-medium text-theme-muted">Question {step} of {questions.length}</div>
                  <div className="flex gap-1.5">
                    {questions.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          i < step ? 'bg-primary-500 w-6' : 'bg-theme-muted/30 w-4'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-semibold text-theme text-xl md:text-2xl mb-6 leading-snug">{currentQ.q}</h3>

                <div className="space-y-3 mb-8">
                  {currentQ.options.map((opt, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelect(opt.score)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 text-sm font-medium ${
                        selected === opt.score
                          ? 'border-primary-500 bg-primary-500/15 text-theme shadow-md shadow-primary-500/20'
                          : 'border-theme text-theme-secondary hover:border-primary-400 hover:bg-primary-500/8'
                      }`}
                    >
                      <span className="font-mono text-primary-400 mr-2">{String.fromCharCode(65 + i)}.</span>
                      {opt.text}
                    </motion.button>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    className={`btn-primary flex items-center gap-2 ${selected === null ? 'opacity-50 cursor-not-allowed' : ''}`}
                    onClick={handleNext}
                    disabled={selected === null}
                  >
                    {step === questions.length ? 'See Results' : 'Next'} <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* LOADING */}
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-10 text-center"
              >
                <motion.div
                  className="w-20 h-20 rounded-full border-4 border-primary-500/30 border-t-primary-500 mx-auto mb-6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                <p className="text-theme-secondary font-medium">Analyzing your overthinking patterns...</p>
                <p className="text-theme-muted text-sm mt-1">Running 847 simulations on your responses</p>
              </motion.div>
            )}

            {/* RESULT */}
            {step > questions.length && !loading && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 md:p-10 text-center"
              >
                <motion.div
                  className="text-6xl mb-4"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                >
                  {result.emoji}
                </motion.div>

                <div className={`badge bg-gradient-to-r ${result.color} text-white border-none mx-auto mb-4 text-sm px-5 py-2`}>
                  <Award size={14} /> Official Ministry Rank
                </div>

                <h3 className="font-display font-black text-3xl md:text-4xl gradient-text mb-3">{result.title}</h3>
                <p className="text-theme-secondary text-base leading-relaxed mb-6 max-w-md mx-auto">{result.desc}</p>

                {/* Score bar */}
                <div className="max-w-xs mx-auto mb-2">
                  <div className="flex justify-between text-xs text-theme-muted mb-2">
                    <span>Chill</span>
                    <span>Score: {totalScore}/125</span>
                    <span>Chaos</span>
                  </div>
                  <div className="meter-bar">
                    <motion.div
                      className="meter-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                    />
                  </div>
                  <div className="text-center mt-2 text-sm text-primary-400 font-semibold">
                    Overthinking Percentile: {Math.min(99, pct + 12)}th
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="btn-secondary flex items-center gap-2 mx-auto mt-6"
                >
                  <RotateCcw size={16} /> Retake (to get a better score)
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
