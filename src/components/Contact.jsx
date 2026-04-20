import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Inline social icons (lucide-react v1.x doesn't export Instagram/Youtube)
const InstagramIcon = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const YoutubeIcon = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);
import { useInView } from 'react-intersection-observer';
import { MessageCircle, Mail, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: '', email: '', goal: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 md:py-36 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-dark" />
      <div className="absolute top-0 left-0 right-0 h-px divider-gold" />

      {/* BG glow */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10"
        style={{ background: 'radial-gradient(ellipse, #FFD700, transparent)' }}
        animate={{ opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-gold px-3 py-1.5 rounded-full mb-4">
            <span className="text-gold text-xs font-accent tracking-widest uppercase">Let's Connect</span>
          </div>
          <h2 className="section-title text-5xl md:text-7xl text-gradient-gold mb-4">START YOUR ARC</h2>
          <p className="font-body text-white/50 max-w-xl mx-auto">
            Ready to begin? Send a message and let's craft your transformation story together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left — Contact options */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* WhatsApp */}
            <motion.a
              href="https://wa.me/919999999999?text=Hi%20Kishore%20anna%2C%20I%20want%20to%20start%20training!"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, x: 8 }}
              className="flex items-center gap-5 glass glass-gold p-5 rounded-2xl glow-gold group cursor-pointer"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
                style={{ background: 'rgba(37,211,102,0.15)', border: '1px solid rgba(37,211,102,0.3)' }}
              >
                <MessageCircle size={28} color="#25D366" />
              </div>
              <div>
                <div className="font-accent font-bold text-white text-lg">WhatsApp Me</div>
                <div className="font-body text-white/50 text-sm">Fastest response — within 2 hours</div>
                <div className="font-accent text-green-400 text-sm font-semibold mt-1 group-hover:text-green-300 transition-colors">
                  +91 99999 99999 →
                </div>
              </div>
            </motion.a>

            {/* Email */}
            <motion.a
              href="mailto:kishore@kisthenics.com"
              whileHover={{ scale: 1.03, x: 8 }}
              className="flex items-center gap-5 glass p-5 rounded-2xl group cursor-pointer"
              style={{ border: '1px solid rgba(255,215,0,0.1)' }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.2)' }}
              >
                <Mail size={28} className="text-gold" />
              </div>
              <div>
                <div className="font-accent font-bold text-white text-lg">Email</div>
                <div className="font-body text-white/50 text-sm">For detailed inquiries & corporate</div>
                <div className="font-accent text-gold text-sm font-semibold mt-1">kishore@kisthenics.com</div>
              </div>
            </motion.a>

            {/* Social links */}
            <div className="flex gap-4 mt-2">
              {[
                { Icon: InstagramIcon, label: 'Instagram', color: '#E1306C', href: 'https://www.instagram.com/kisthenics2024/' },
                { Icon: YoutubeIcon, label: 'YouTube', color: '#FF0000', href: 'https://www.youtube.com/@kisthenics' },
              ].map(({ Icon, label, color, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 flex items-center gap-3 glass p-4 rounded-xl"
                  style={{ border: `1px solid ${color}25` }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${color}15` }}
                  >
                    <Icon size={20} style={{ color }} />
                  </div>
                  <div>
                    <div className="font-accent font-bold text-white text-sm">{label}</div>
                    <div className="text-white/30 text-xs">Follow</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Scalability note */}
            <div className="glass rounded-2xl p-5 mt-4" style={{ border: '1px solid rgba(123,47,190,0.2)' }}>
              <div className="font-accent text-haki-light font-bold text-sm mb-2 uppercase tracking-widest">Coming Soon</div>
              <div className="space-y-1">
                {['📅 Session booking system', '💳 Online payment integration', '🏆 Member dashboard', '📊 Workout tracking app'].map((f, i) => (
                  <div key={i} className="font-body text-white/40 text-xs">{f}</div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full glass rounded-2xl p-12 text-center gap-5"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <CheckCircle size={64} className="text-gold" />
                </motion.div>
                <div className="font-display text-4xl text-gradient-gold">SENT! 💪</div>
                <p className="font-body text-white/60">Kishore anna will respond within 2 hours. Your transformation arc begins now!</p>
                <div className="font-accent text-gold slang-highlight text-lg">Kadinama iru! 🔥</div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8 space-y-5 h-full" style={{ border: '1px solid rgba(255,215,0,0.1)' }}>
                <div className="font-display text-3xl text-gradient-gold mb-1">Send a Message</div>
                <p className="font-body text-white/40 text-sm mb-4">Fill in your details and let's get started.</p>

                {[
                  { name: 'name', label: 'Your Name', placeholder: 'e.g. Vignesh Kumar', type: 'text' },
                  { name: 'email', label: 'Email Address', placeholder: 'your@email.com', type: 'email' },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="font-accent text-xs text-white/50 uppercase tracking-widest block mb-1.5">{f.label}</label>
                    <input
                      type={f.type}
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      required
                      placeholder={f.placeholder}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-body placeholder-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>
                ))}

                <div>
                  <label className="font-accent text-xs text-white/50 uppercase tracking-widest block mb-1.5">Your Goal</label>
                  <select
                    name="goal"
                    value={form.goal}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-body focus:outline-none focus:border-gold/50 transition-colors"
                    style={{ backgroundColor: '#111118' }}
                  >
                    <option value="">Select your goal...</option>
                    <option value="beginner">Beginner – Start from scratch</option>
                    <option value="intermediate">Intermediate – Level up skills</option>
                    <option value="advanced">Advanced – Master skills</option>
                    <option value="transformation">Full body transformation</option>
                    <option value="diet">Diet coaching only</option>
                    <option value="mentorship">1:1 Mentorship</option>
                  </select>
                </div>

                <div>
                  <label className="font-accent text-xs text-white/50 uppercase tracking-widest block mb-1.5">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell me about your current level, what challenges you face, and what you want to achieve..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-body placeholder-white/20 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={sending}
                  className="w-full btn-primary flex items-center justify-center gap-2 glow-gold"
                >
                  {sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-dark/50 border-t-dark rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message – Let's Begin!
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
