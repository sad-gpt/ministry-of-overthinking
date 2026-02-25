import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Send, User, Mail, AlertCircle, Brain, Award, CheckCircle, Loader } from 'lucide-react';

const worryOptions = [
  'Unreplied messages',
  'The stove / appliances',
  'Existential dread',
  'Social interactions replay',
  'Career decisions',
  'Physical symptoms',
  'Other people\'s opinions',
  'Time running out',
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const [form, setForm] = useState({ name: '', email: '', primaryWorry: '', overthinkingLevel: 5, message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setStatus('loading');

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
        signal: AbortSignal.timeout(5000),
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      // Simulate success offline
      const ranks = ['Junior Overthinker', 'Senior Overthinker', 'Master of Maybes', 'Grand Hypotheticist', 'Supreme What-If Commander'];
      const rank = ranks[Math.min(Math.floor(form.overthinkingLevel / 2), ranks.length - 1)];
      setResult({
        citizenId: `MOO-${Date.now()}-${Math.floor(Math.random() * 9999).toString().padStart(4, '0')}`,
        rank,
        message: `Congratulations, ${form.name}! Your application has been received. We've already overthought it 47 times.`,
      });
      setStatus('success');
    }
  };

  const reset = () => {
    setForm({ name: '', email: '', primaryWorry: '', overthinkingLevel: 5, message: '' });
    setStatus('idle');
    setResult(null);
  };

  return (
    <section id="join" className="section bg-theme-secondary relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
        <motion.div
          className="absolute top-1/4 right-0 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 11, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="badge mb-4 mx-auto">Citizenship Application</div>
          <h2 className="section-title text-theme mb-4">
            Join the <span className="gradient-text">Ministry</span>
          </h2>
          <p className="section-subtitle text-theme-secondary mx-auto text-center">
            Apply for official citizenship. Our admissions process takes approximately 6-8 weeks,
            during which we will overthink every aspect of your application.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-5"
          >
            {[
              { icon: Brain, title: 'Official Recognition', desc: 'Receive your Ministry-certified Overthinker ID and rank certificate.' },
              { icon: Award, title: 'Exclusive Access', desc: 'Access to our private 3am Thought Library, Worry Worksheets, and Spiral Guides.' },
              { icon: AlertCircle, title: 'Priority Anxiety Support', desc: 'Direct hotline to our team of professional second-guessers, 24/7.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card rounded-2xl p-5 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-md">
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-semibold text-theme mb-1">{title}</div>
                  <div className="text-theme-secondary text-sm leading-relaxed">{desc}</div>
                </div>
              </div>
            ))}

            <div className="glass rounded-2xl p-5 border border-theme">
              <div className="font-mono text-xs text-theme-muted mb-2 uppercase tracking-wider">Official Disclaimer</div>
              <p className="text-theme-secondary text-xs leading-relaxed">
                By applying, you acknowledge that the Ministry is not responsible for any increased anxiety,
                compulsive re-reading of this form, or inability to click 'Submit' due to second-guessing.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass-card rounded-3xl p-8">
              <AnimatePresence mode="wait">
                {status === 'success' && result ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    >
                      <CheckCircle size={56} className="text-green-400 mx-auto mb-4" />
                    </motion.div>
                    <h3 className="font-display font-bold text-2xl text-theme mb-2">Application Received!</h3>
                    <p className="text-theme-secondary mb-6 leading-relaxed">{result.message}</p>
                    <div className="glass rounded-2xl p-5 text-left mb-6 border border-primary-500/20">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <div className="text-theme-muted text-xs uppercase tracking-wider mb-1">Citizen ID</div>
                          <div className="font-mono font-bold text-primary-400">{result.citizenId}</div>
                        </div>
                        <div>
                          <div className="text-theme-muted text-xs uppercase tracking-wider mb-1">Assigned Rank</div>
                          <div className="font-semibold text-theme">{result.rank}</div>
                        </div>
                      </div>
                    </div>
                    <button onClick={reset} className="btn-secondary">
                      Submit Another Application
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-theme mb-1.5">Full Name *</label>
                        <div className="relative">
                          <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-theme-muted" />
                          <input
                            className="themed-input pl-9"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your name (or alias)"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-theme mb-1.5">Email Address *</label>
                        <div className="relative">
                          <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-theme-muted" />
                          <input
                            className="themed-input pl-9"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@definitely.overthought.this"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-theme mb-1.5">Primary Area of Worry</label>
                      <select
                        className="themed-input"
                        name="primaryWorry"
                        value={form.primaryWorry}
                        onChange={handleChange}
                      >
                        <option value="">Select your specialty...</option>
                        {worryOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-theme mb-3">
                        Overthinking Level: <span className="text-primary-400 font-bold">{form.overthinkingLevel}/10</span>
                      </label>
                      <div className="relative">
                        <input
                          type="range"
                          name="overthinkingLevel"
                          min="1"
                          max="10"
                          value={form.overthinkingLevel}
                          onChange={handleChange}
                          className="w-full accent-primary-500"
                        />
                        <div className="flex justify-between text-xs text-theme-muted mt-1">
                          <span>Barely thinking</span>
                          <span>Supreme chaos</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-theme mb-1.5">What are you currently overthinking? (Optional)</label>
                      <textarea
                        className="themed-input resize-none"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Feel free to overthink your response to this field..."
                      />
                    </div>

                    {status === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 rounded-xl p-3"
                      >
                        <AlertCircle size={16} /> Something went wrong. We're overthinking the cause.
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
                    >
                      {status === 'loading' ? (
                        <>
                          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                            <Loader size={18} />
                          </motion.div>
                          Overthinking your application...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Submit Application
                        </>
                      )}
                    </button>

                    <p className="text-xs text-center text-theme-muted">
                      By submitting, you agree to our Terms of Anxiety, Privacy Spiral Policy, and Cookie Concern Notice.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
