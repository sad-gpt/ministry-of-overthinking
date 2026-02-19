import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Users, Frown, Moon, Zap, Clock } from 'lucide-react';

const stats = [
  {
    icon: Brain,
    value: 3700000000,
    suffix: '/day',
    label: 'Thoughts Processed',
    desc: 'And counting. Every. Single. Day.',
    color: 'from-primary-500 to-indigo-600',
    display: '3.7B',
  },
  {
    icon: Users,
    value: 847293847,
    suffix: '',
    label: 'Active Citizens',
    desc: 'All currently second-guessing something.',
    color: 'from-purple-500 to-pink-600',
    display: '847M+',
  },
  {
    icon: Frown,
    value: 99.97,
    suffix: '%',
    label: 'Worry Accuracy',
    desc: 'Accuracy in worrying about the wrong things.',
    color: 'from-pink-500 to-rose-600',
    display: '99.97%',
  },
  {
    icon: Moon,
    value: 12400000000,
    suffix: 'hrs',
    label: 'Sleep Hours Lost',
    desc: 'Collectively. This year alone.',
    color: 'from-indigo-500 to-violet-600',
    display: '12.4B',
  },
  {
    icon: Zap,
    value: 0.3,
    suffix: 's',
    label: 'Response Time',
    desc: 'How fast we start doubting your decisions.',
    color: 'from-amber-500 to-orange-600',
    display: '0.3s',
  },
  {
    icon: Clock,
    value: 3,
    suffix: 'am',
    label: 'Peak Operations',
    desc: 'Our most productive hour. No exceptions.',
    color: 'from-teal-500 to-cyan-600',
    display: '3AM',
  },
];

function useCountUp(target, inView, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);
  return count;
}

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, type: 'spring', stiffness: 120 }}
      className="glass-card rounded-2xl p-6 text-center group"
    >
      <div
        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
      >
        <Icon size={24} className="text-white" />
      </div>

      <motion.div
        className="font-display font-black text-4xl md:text-5xl gradient-text mb-1"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.3 }}
      >
        {stat.display}
      </motion.div>

      <div className="font-semibold text-theme text-base mb-1">{stat.label}</div>
      <div className="text-theme-muted text-sm leading-relaxed">{stat.desc}</div>
    </motion.div>
  );
}

export default function Stats() {
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true });

  return (
    <section className="section bg-theme-secondary relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
        <motion.div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="badge mb-4 mx-auto">By the Numbers</div>
          <h2 className="section-title text-theme mb-4">
            Our <span className="gradient-text">Impressive</span> Statistics
          </h2>
          <p className="section-subtitle text-theme-secondary mx-auto text-center">
            Numbers we definitely didn't fabricate while overthinking how to present our data.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} index={i} />
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-xs text-theme-muted mt-8 font-mono"
        >
          * Statistics generated by our Statistics Generation Department, which is a department that generates statistics.
          All numbers are accurate within ±∞.
        </motion.p>
      </div>
    </section>
  );
}
