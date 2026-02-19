import { motion } from 'framer-motion';
import { Brain, Heart, Github, Twitter, Mail, Zap, Shield, BookOpen, Users } from 'lucide-react';

const links = {
  Ministry: [
    { label: 'About Us', href: '#about' },
    { label: 'Departments', href: '#departments' },
    { label: 'Our History', href: '#about' },
    { label: 'Press Releases', href: '#' },
  ],
  Services: [
    { label: 'Overthink-O-Meter', href: '#meter' },
    { label: 'Thought Generator', href: '#thoughts' },
    { label: 'Worry Worksheets', href: '#' },
    { label: '3AM Hotline', href: '#' },
  ],
  Citizens: [
    { label: 'Apply Now', href: '#join' },
    { label: 'Citizen Portal', href: '#' },
    { label: 'Support Groups', href: '#' },
    { label: 'Hall of Spirals', href: '#' },
  ],
};

const mottos = [
  '"When in doubt, doubt more."',
  '"Every calm is a storm in progress."',
  '"We don\'t solve problems. We multiply them."',
  '"Think once? Think again. And again."',
];

export default function Footer() {
  const scrollTo = (href) => {
    if (href === '#') return;
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const randomMotto = mottos[Math.floor(Math.random() * mottos.length)];

  return (
    <footer className="relative bg-theme-secondary border-t border-theme overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-64 rounded-full blur-3xl" style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Brain size={22} className="text-white" />
              </div>
              <div>
                <div className="font-display font-black text-xl gradient-text leading-none">Ministry of</div>
                <div className="font-display font-black text-xl gradient-text leading-none">Overthinking</div>
              </div>
            </div>

            <p className="text-theme-secondary text-sm leading-relaxed mb-5 max-w-xs">
              The world's premier institution for turning simple situations into complex emotional labyrinths since the dawn of consciousness.
            </p>

            <div className="italic text-primary-400 text-sm font-medium mb-6 font-mono">
              {randomMotto}
            </div>

            {/* Stats mini */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Users, val: '847M+', label: 'Citizens' },
                { icon: Brain, val: '3.7B', label: 'Thoughts/day' },
                { icon: Shield, val: '99.97%', label: 'Worry rate' },
                { icon: BookOpen, val: '14K+', label: 'Scenarios' },
              ].map(({ icon: Icon, val, label }) => (
                <div key={label} className="glass rounded-xl p-3 border border-theme">
                  <div className="flex items-center gap-1.5 text-xs text-theme-muted mb-0.5">
                    <Icon size={10} />
                    {label}
                  </div>
                  <div className="font-bold text-theme text-sm">{val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <div className="font-semibold text-theme text-sm uppercase tracking-wider mb-4">{category}</div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => scrollTo(item.href)}
                      className="text-theme-secondary hover:text-primary-400 text-sm transition-colors duration-200 text-left group flex items-center gap-1.5"
                    >
                      <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200 text-primary-400">→</span>
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-theme-muted text-xs">
            <span>© {new Date().getFullYear()} Ministry of Overthinking.</span>
            <span className="hidden sm:inline">All rights excessively reserved.</span>
          </div>

          <div className="flex items-center gap-4 text-xs text-theme-muted">
            <span>Terms of Anxiety</span>
            <span>Privacy Spiral</span>
            <span>Cookie Concerns</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-theme-muted">
            Made with
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart size={12} className="text-red-400 fill-red-400" />
            </motion.div>
            and excessive worry
          </div>
        </div>

        {/* Easter egg */}
        <motion.p
          className="text-center text-xs text-theme-muted/30 mt-6 font-mono"
          whileHover={{ opacity: 1 }}
        >
          If you're reading this, you're overthinking whether you should be reading this. You are welcome.
        </motion.p>
      </div>
    </footer>
  );
}
