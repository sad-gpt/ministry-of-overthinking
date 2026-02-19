import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sun, Moon, Menu, X, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Departments', href: '#departments' },
  { label: 'Overthink-O-Meter', href: '#meter' },
  { label: 'Thoughts', href: '#thoughts' },
  { label: 'Join Us', href: '#join' },
];

export default function Navbar() {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass border-b border-theme shadow-lg shadow-primary-500/5'
            : 'bg-transparent'
        }`}
        style={{ backdropFilter: scrolled ? 'blur(20px)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-2.5 group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-primary-500/50 transition-all duration-300">
                  <Brain size={18} className="text-white" />
                </div>
                <motion.div
                  className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-gold-400 flex items-center justify-center"
                  animate={{ rotate: [0, 20, -20, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Zap size={8} className="text-white" />
                </motion.div>
              </div>
              <div className="hidden sm:block">
                <div className="font-display font-bold text-sm leading-none text-theme">Ministry of</div>
                <div className="gradient-text font-display font-black text-base leading-none">Overthinking</div>
              </div>
            </motion.a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-theme-secondary hover:text-theme transition-all duration-200 relative group"
                  whileHover={{ y: -1 }}
                >
                  {link.label}
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full group-hover:w-4/5 transition-all duration-300" />
                </motion.button>
              ))}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <motion.button
                onClick={toggle}
                className="relative w-14 h-7 rounded-full border border-theme transition-all duration-300 overflow-hidden"
                style={{
                  background: isDark
                    ? 'linear-gradient(135deg, #1a1a3e, #312e81)'
                    : 'linear-gradient(135deg, #e0e7ff, #c7d2fe)',
                }}
                whileTap={{ scale: 0.92 }}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <motion.div
                  className="absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center shadow-md"
                  animate={{ x: isDark ? 30 : 2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  style={{
                    background: isDark
                      ? 'linear-gradient(135deg, #818cf8, #6366f1)'
                      : 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                  }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={isDark ? 'moon' : 'sun'}
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      {isDark ? <Moon size={12} className="text-white" /> : <Sun size={12} className="text-white" />}
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </motion.button>

              {/* Apply Button */}
              <motion.button
                onClick={() => handleNav('#join')}
                className="hidden sm:block btn-primary text-sm py-2 px-4"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Apply Now
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-lg glass-card text-theme"
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={menuOpen ? 'x' : 'menu'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-theme overflow-hidden md:hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  className="text-left px-4 py-3 rounded-xl text-theme-secondary hover:text-theme hover:bg-primary-500/10 transition-all duration-200 font-medium"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: navLinks.length * 0.05 }}
                onClick={() => handleNav('#join')}
                className="btn-primary mt-2"
              >
                Apply for Citizenship
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
