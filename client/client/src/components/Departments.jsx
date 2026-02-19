import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { HelpCircle, RefreshCw, Map, TrendingDown, MessageSquare, Moon, ChevronDown } from 'lucide-react';

const departments = [
  {
    icon: HelpCircle,
    name: 'Dept. of What-Ifs',
    code: 'DWI-001',
    tagline: '"But what if though?"',
    staff: 4200,
    description:
      'The oldest and most prestigious department. Our specialists analyze every conceivable alternative timeline spawned by your minor decisions. Did not reply immediately? We have 847 simulations ready.',
    services: ['Timeline Divergence Analysis', 'Regret Forecasting', 'Alternative Path Mapping', '"Road Not Taken" Reports'],
    color: 'from-primary-500 to-indigo-600',
    bg: 'rgba(99,102,241,0.08)',
    glow: 'rgba(99,102,241,0.2)',
    emoji: '🤷',
  },
  {
    icon: RefreshCw,
    name: 'Bureau of Second-Guessing',
    code: 'BSG-002',
    tagline: '"Actually, wait..."',
    staff: 3800,
    description:
      'Our agents are deployed within 0.3 seconds of any decision you make. They will immediately provide compelling reasons why you chose wrong, even if you chose correctly.',
    services: ['Decision Audit Services', 'Retroactive Doubt Injection', 'Confidence Erosion Programs', 'Post-Choice Anxiety Reports'],
    color: 'from-purple-500 to-pink-600',
    bg: 'rgba(168,85,247,0.08)',
    glow: 'rgba(168,85,247,0.2)',
    emoji: '🔄',
  },
  {
    icon: Map,
    name: 'Office of Hypotheticals',
    code: 'OHY-003',
    tagline: '"In a world where..."',
    staff: 5100,
    description:
      'We specialize in scenarios that have a 0.0003% chance of occurring. Our team works tirelessly to ensure you are fully prepared for every impossibility the universe might throw at you.',
    services: ['Improbable Scenario Planning', 'Cosmic Worst-Case Prep', 'Zombie Apocalypse Readiness', 'What If The Sun Explodes Files'],
    color: 'from-teal-500 to-cyan-600',
    bg: 'rgba(20,184,166,0.08)',
    glow: 'rgba(20,184,166,0.2)',
    emoji: '🗺️',
  },
  {
    icon: TrendingDown,
    name: 'Division of Worst-Case Analysis',
    code: 'DWC-004',
    tagline: '"It\'s probably catastrophic."',
    staff: 2900,
    description:
      'Every situation has a worst case. We find it, amplify it, animate it, and replay it in your head on a loop at 3am. Accredited by the Global Institute of Doom.',
    services: ['Catastrophe Modeling', 'Domino Effect Mapping', 'Doomsday Scenario Reports', 'Reassurance Resistance Training'],
    color: 'from-red-500 to-orange-600',
    bg: 'rgba(239,68,68,0.08)',
    glow: 'rgba(239,68,68,0.2)',
    emoji: '📉',
  },
  {
    icon: MessageSquare,
    name: 'Committee on Unread Messages',
    code: 'CUM-005',
    tagline: '"Why haven\'t they replied?"',
    staff: 6700,
    description:
      'The fastest-growing department since 2007. Specializes in reading profound meaning into single-word replies, message timing, typing indicators, and the deadly double-tick.',
    services: ['Tone Analysis (Text)', 'Read Receipt Interpretation', 'Typing Bubble Anxiety Support', '"Delivered but No Reply" Crisis Line'],
    color: 'from-blue-500 to-sky-600',
    bg: 'rgba(59,130,246,0.08)',
    glow: 'rgba(59,130,246,0.2)',
    emoji: '💬',
  },
  {
    icon: Moon,
    name: 'Institute of 3am Thoughts',
    code: 'I3A-006',
    tagline: '"Sleep is for the certain."',
    staff: 9999,
    description:
      'Operating exclusively between 2am and 5am when rational thought is offline. This is our peak performance window. We surface memories from 2008 with vivid precision.',
    services: ['Cringe Memory Replay', 'Existential Dread Scheduling', 'Pre-dawn Problem Generation', 'Sleep Deprivation Enhancement'],
    color: 'from-indigo-500 to-violet-600',
    bg: 'rgba(99,102,241,0.08)',
    glow: 'rgba(99,102,241,0.2)',
    emoji: '🌙',
  },
];

function DeptCard({ dept, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [expanded, setExpanded] = useState(false);
  const Icon = dept.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12 }}
      className="glass-card rounded-2xl overflow-hidden group"
    >
      {/* Card header */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${dept.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
            style={{ boxShadow: `0 8px 25px ${dept.glow}` }}
          >
            <Icon size={22} className="text-white" />
          </div>
          <div className="text-right">
            <div className="font-mono text-xs text-theme-muted">{dept.code}</div>
            <div className="text-xs text-theme-secondary mt-0.5">Staff: {dept.staff.toLocaleString()}</div>
          </div>
        </div>

        <div className="mb-1 text-lg font-bold text-theme leading-tight">{dept.name}</div>
        <div className="text-sm text-primary-400 font-mono mb-3">{dept.tagline}</div>
        <p className="text-theme-secondary text-sm leading-relaxed">{dept.description}</p>

        <motion.button
          className="mt-4 flex items-center gap-1.5 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
          onClick={() => setExpanded(!expanded)}
          whileTap={{ scale: 0.95 }}
        >
          {expanded ? 'Hide' : 'View'} Services
          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronDown size={16} />
          </motion.div>
        </motion.button>
      </div>

      {/* Expandable services */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-theme pt-4">
              <div className="text-xs font-semibold text-theme-muted uppercase tracking-wider mb-3">Services Offered</div>
              <ul className="space-y-2">
                {dept.services.map((s) => (
                  <li key={s} className="flex items-center gap-2 text-sm text-theme-secondary">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${dept.color} flex-shrink-0`} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom accent bar */}
      <div className={`h-0.5 bg-gradient-to-r ${dept.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
    </motion.div>
  );
}

export default function Departments() {
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true });

  return (
    <section id="departments" className="section bg-theme relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="badge mb-4 mx-auto">Organizational Structure</div>
          <h2 className="section-title text-theme mb-4">
            Our <span className="gradient-text">Departments</span>
          </h2>
          <p className="section-subtitle text-theme-secondary mx-auto text-center">
            Each department is staffed by world-class overthinkers with decades of unresolved anxiety.
            Click any card to explore services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, i) => (
            <DeptCard key={dept.code} dept={dept} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
