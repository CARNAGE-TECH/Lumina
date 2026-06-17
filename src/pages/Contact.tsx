import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Check } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  const inputStyle = "w-full border-b border-beige bg-transparent py-3 text-sm outline-none focus:border-warm-black transition-colors placeholder:text-warm-gray/50";

  return (
    <div className="min-h-screen bg-ivory">

      {/* Hero */}
      <div className="bg-beige py-24 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}>
          <p className="text-xs tracking-widest text-warm-gray mb-4">GET IN TOUCH</p>
          <h1 className="font-display text-5xl text-warm-black mb-4">Contact Us</h1>
          <p className="text-warm-gray text-sm max-w-md mx-auto">
            We're here to assist you. Whether you have a question about sizing, an order, or simply want to share your thoughts.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

          {/* Contact Info */}
          <motion.div {...fadeUp} className="space-y-10">
            {[
              { icon: <Mail size={20} />, label: 'EMAIL', value: 'hello@lumina.com', sub: 'We respond within 24 hours' },
              { icon: <Phone size={20} />, label: 'PHONE', value: '+1 (212) 555-0100', sub: 'Mon-Fri, 9am-6pm EST' },
              { icon: <MapPin size={20} />, label: 'STUDIO', value: '14 Bond Street', sub: 'New York, NY 10012' }
            ].map(item => (
              <div key={item.label} className="flex gap-4">
                <div className="text-warm-gray mt-0.5">{item.icon}</div>
                <div>
                  <p className="text-xs tracking-widest text-warm-gray mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-warm-black">{item.value}</p>
                  <p className="text-xs text-warm-gray mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div {...fadeUp} className="lg:col-span-2">
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 bg-warm-black rounded-full flex items-center justify-center mb-6">
                  <Check size={24} className="text-white" />
                </div>
                <h3 className="font-display text-2xl text-warm-black mb-2">Message Received</h3>
                <p className="text-warm-gray text-sm">Thank you for reaching out. We'll be in touch shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="text-xs tracking-widest text-warm-gray">NAME</label>
                    <input value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                      className={inputStyle} placeholder="Your full name" required />
                  </div>
                  <div>
                    <label className="text-xs tracking-widest text-warm-gray">EMAIL</label>
                    <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                      className={inputStyle} placeholder="you@email.com" required />
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-widest text-warm-gray">SUBJECT</label>
                  <input value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
                    className={inputStyle} placeholder="How can we help?" required />
                </div>
                <div>
                  <label className="text-xs tracking-widest text-warm-gray">MESSAGE</label>
                  <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                    rows={5} className={`${inputStyle} resize-none`}
                    placeholder="Tell us more..." required />
                </div>
                <button type="submit"
                  className="flex items-center gap-2 bg-warm-black text-white text-xs tracking-widest px-10 py-4 hover:bg-warm-gray transition-colors">
                  <Send size={14} /> SEND MESSAGE
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
