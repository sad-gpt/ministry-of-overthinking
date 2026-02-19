import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Target, BookOpen, Award, Eye, Lightbulb } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Protecting Every What-If',
    desc: 'We ensure no hypothetical scenario goes unexamined. Every "but what if" deserves a full 47-point analysis.',
    color: 'from-primary-500 to-purple-600',
    glow: 'rgba(99,102,241,0.3)',
  },
  {
    icon: Target,
    title: 'Precision Worrying',
    desc: 'Our patented methodology ensures your worries hit exactly zero real problems while covering infinite imaginary ones.',
    color: 'from-purple-500 to-pink-600',
    glow: 'rgba(168,85,247,0.3)',
  },
  {
    icon: BookOpen,
    title: 'Research Excellence',
    desc: 'We have studied overthinking for so long that we have begun to overthink our studies of overthinking.',
    color: 'from-pink-500 to-rose-600',
    glow: 'rgba(236,72,153,0.3)',
  },
  {
    icon: Eye,
    title: 'Constant Surveillance',
    desc: 'We monitor every eyebrow raise and "ok" reply in your life to provide real-time worst-case interpretations.',
    color: 'from-amber-500 to-orange-600',
    glow: 'rgba(245,158,11,0.3)',
  },
  {
    icon: Lightbulb,
    title: 'Problem Invention',
    desc: "Can't find a problem? We'll invent one. Our Problem Fabrication Unit runs 24/7 with no breaks.",
    color: 'from-teal-500 to-cyan-600',
    glow: 'rgba(20,184,166,0.3)',
  },
  {
    icon: Award,
    title: 'Certified Excellence',
    desc: 'Accredited by the International Board of Things That Are Probably Fine But Who Can Be Sure.',
    color: 'from-indigo-500 to-primary-600',
    glow: 'rgba(99,102,241,0.3)',
  },
];

const timeline = [
  { year: 'Day 1', event: 'First human thinks "did I leave the cave open?"' },
  { year: '3000 BC', event: 'Egyptians overthink pyramid dimensions for 20 years' },
  { year: '1687', event: 'Newton wonders if apple could have landed differently' },
  { year: '2003', event: 'Ministry officially established in an undisclosed basement' },
  { year: '2015', event: 'Smartphone era: overthinking goes global, 24/7' },
  { year: 'Now', event: 'You are here. We have been expecting you.' },
];

function ValueCard({ icon: Icon, title, desc, color, glow, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card rounded-2xl p-6 group cursor-default"
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
        style={{ boxShadow: `0 8px 25px ${glow}` }}
      >
        <Icon size={22} className="text-white" />
      </div>
      <h3 className="font-semibold text-theme text-lg mb-2">{title}</h3>
      <p className="text-theme-secondary text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function About() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });
  const timelineRef = useRef(null);
  const timelineInView = useInView(timelineRef, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section bg-theme-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="badge mb-4 mx-auto">Our Sacred Mission</div>
          <h2 className="section-title text-theme mb-4">
            What We <span className="gradient-text">Stand For</span>
          </h2>
          <p className="section-subtitle text-theme-secondary mx-auto text-center">
            The Ministry of Overthinking is a proud institution dedicated to the art,
            science, and dark magic of turning molehills into mountains since time immemorial.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {values.map((v, i) => (
            <ValueCard key={v.title} {...v} index={i} />
          ))}
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="max-w-3xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-2xl text-theme text-center mb-10"
          >
            Our <span className="gradient-text">Historic Legacy</span>
          </motion.h3>
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-purple-500/50 to-transparent" />

            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={`relative flex items-center mb-8 ${i % 2 === 0 ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-5/12 ${i % 2 === 0 ? 'text-right pr-8' : 'pl-8'}`}>
                  <div className="glass-card rounded-xl p-4">
                    <div className="font-mono font-bold text-primary-400 text-sm mb-1">{item.year}</div>
                    <div className="text-theme-secondary text-sm">{item.event}</div>
                  </div>
                </div>
                {/* Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 ring-4 ring-theme-secondary shadow-lg" />
                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
