import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Residential Roofing',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('https://n8n.evansaisolutions.com/webhook-test/lead-capture', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', service: 'Residential Roofing', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="glass-dark p-8 rounded-2xl w-full max-w-md shadow-2xl"
    >
      <h3 className="text-2xl font-bold text-center mb-6 uppercase tracking-wider">
        Book Free Inspection
      </h3>

      {status === 'success' ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
          <div className="text-5xl mb-4">✅</div>
          <h4 className="text-xl font-bold text-white mb-2">Request Received!</h4>
          <p className="text-white/70">We'll be in touch shortly to schedule your inspection.</p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-6 text-brand-orange hover:text-white transition-colors"
          >
            Submit another request
          </button>
        </motion.div>
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-xs uppercase tracking-widest text-white/60 mb-1 ml-1">Name</label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs uppercase tracking-widest text-white/60 mb-1 ml-1">Email</label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="johndoe@email.com"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs uppercase tracking-widest text-white/60 mb-1 ml-1">Phone</label>
            <input
              id="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="123-456-7890"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all"
            />
          </div>

          <div>
            <label htmlFor="service" className="block text-xs uppercase tracking-widest text-white/60 mb-1 ml-1">Project Type</label>
            <select
              id="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all appearance-none cursor-pointer"
            >
              <option className="bg-brand-navy" value="Residential Roofing">Residential Roofing</option>
              <option className="bg-brand-navy" value="Commercial Roofing">Commercial Roofing</option>
              <option className="bg-brand-navy" value="Roof Repair">Roof Repair</option>
              <option className="bg-brand-navy" value="Maintenance">Maintenance</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs uppercase tracking-widest text-white/60 mb-1 ml-1">Message</label>
            <textarea
              id="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all resize-none"
            ></textarea>
          </div>

          {status === 'error' && (
            <div className="text-red-400 text-sm text-center">Something went wrong. Please try again.</div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-4 rounded-lg uppercase tracking-widest transition-all shadow-lg hover:shadow-brand-orange/20 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 focus:ring-offset-brand-navy disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'submitting' ? 'Sending...' : 'Get Free Inspection'}
          </button>
        </form>
      )}
    </motion.div>
  );
}
