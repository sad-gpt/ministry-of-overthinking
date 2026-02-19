import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Alexandra T.',
    role: 'Senior Hypotheticist, Level 9',
    avatar: '👩‍💼',
    rating: 5,
    quote: "I joined the Ministry three years ago and I haven't made a confident decision since. Truly transformative. 10/10 would spiral again.",
    dept: 'Bureau of Second-Guessing',
  },
  {
    name: 'Marcus W.',
    role: 'Grand Overthinker, Class of 2019',
    avatar: '🧔',
    rating: 5,
    quote: "I sent a one-word reply to a group chat and spent the next 72 hours analyzing the silence. The Ministry provided the support I needed to keep going.",
    dept: 'Committee on Unread Messages',
  },
  {
    name: 'Priya K.',
    role: 'Chief What-If Officer',
    avatar: '👩‍🔬',
    rating: 5,
    quote: "Thanks to this institution, I have prepared for 14,000 possible catastrophes. Only one has occurred. The Ministry says this proves we were right to worry.",
    dept: 'Dept. of What-Ifs',
  },
  {
    name: 'James O.',
    role: 'Certified Spiral-ist, Gold Member',
    avatar: '🧑‍💻',
    rating: 5,
    quote: "I used to sleep 8 hours a night. Now I lie awake calculating every possible meaning of 'k' in a text message. Progress!",
    dept: 'Institute of 3am Thoughts',
  },
  {
    name: 'Chloe M.',
    role: 'Deputy Director of Doubt',
    avatar: '👩‍🎤',
    rating: 5,
    quote: "The Ministry helped me realize that my decision to get coffee this morning could have geopolitical implications. I now make no decisions without a 48-hour review.",
    dept: 'Division of Worst-Case Analysis',
  },
  {
    name: 'Raj P.',
    role: 'Master of Maybes, Emeritus',
    avatar: '🧙',
    rating: 5,
    quote: "I waved at someone and they didn't wave back. The Ministry assigned me a team of 7 analysts. We've been working on this for 11 months. We're close to a conclusion.",
    dept: 'Office of Hypotheticals',
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-gold-400 text-gold-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDir(1);
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const go = (delta) => {
    setDir(delta);
    setCurrent((c) => (c + delta + testimonials.length) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section className="section bg-theme relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)' }} />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="badge mb-4 mx-auto">Citizen Testimonials</div>
          <h2 className="section-title text-theme mb-4">
            Words from Our <span className="gradient-text">Overthinkers</span>
          </h2>
          <p className="section-subtitle text-theme-secondary mx-auto text-center">
            Real reviews from real citizens who may or may not have overthought what to write here.
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-10"
        >
          <div className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden">
            {/* Quote icon */}
            <div className="absolute top-6 right-8 opacity-10">
              <Quote size={80} className="text-primary-500" />
            </div>

            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={current}
                custom={dir}
                variants={{
                  enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-2xl shadow-lg flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-theme text-lg">{t.name}</div>
                    <div className="text-theme-secondary text-sm">{t.role}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <StarRating count={t.rating} />
                      <span className="text-xs text-theme-muted font-mono">{t.dept}</span>
                    </div>
                  </div>
                </div>

                <blockquote className="text-theme text-lg md:text-xl leading-relaxed font-medium relative z-10">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i); }}
                    className={`rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-6 h-2 bg-primary-500'
                        : 'w-2 h-2 bg-theme-muted/40 hover:bg-primary-400/60'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => go(-1)}
                  className="w-10 h-10 rounded-xl glass border border-theme text-theme hover:text-primary-400 hover:border-primary-400 transition-all flex items-center justify-center"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => go(1)}
                  className="w-10 h-10 rounded-xl glass border border-theme text-theme hover:text-primary-400 hover:border-primary-400 transition-all flex items-center justify-center"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Mini cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              onClick={() => { setDir(i > current ? 1 : -1); setCurrent(i); }}
              className={`glass-card rounded-2xl p-5 text-left transition-all duration-300 ${
                i === current ? 'border-primary-500/50 shadow-lg shadow-primary-500/10' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500/30 to-purple-500/30 flex items-center justify-center text-lg">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-theme text-sm">{t.name}</div>
                  <StarRating count={t.rating} />
                </div>
              </div>
              <p className="text-theme-muted text-xs leading-relaxed line-clamp-2">&ldquo;{t.quote}&rdquo;</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
