import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [selectedService, setSelectedService] = useState('Brand Photography');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const services = ['Brand Photography', 'Creative Direction', 'Editorial Production', 'Styling Consultation'];
  const apiUrl = import.meta.env.DEV
    ? (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/$/, '')
    : '';

  const validateForm = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!name.trim()) {
      tempErrors.name = 'Please whisper your name to us.';
      isValid = false;
    } else if (name.trim().length < 2) {
      tempErrors.name = 'A name should be at least two characters.';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      tempErrors.email = 'An email is required so we can reply.';
      isValid = false;
    } else if (!emailRegex.test(email)) {
      tempErrors.email = 'The geometry of this email seems incorrect.';
      isValid = false;
    }

    if (!message.trim()) {
      tempErrors.message = 'Please share a piece of your vision with us.';
      isValid = false;
    } else if (message.trim().length < 10) {
      tempErrors.message = 'Write a slightly fuller message (minimum 10 characters).';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(`${apiUrl}/api/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          service: selectedService,
          message,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload?.error || 'Unable to send your message.');
      }

      setShowSuccess(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to send your message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSelectedService('Brand Photography');
    setErrors({});
    setShowSuccess(false);
  };

  return (
    <div className="w-full relative">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col relative">
            <label className="text-[10px] tracking-[0.2em] uppercase text-rose-gold/70 mb-2 font-mono">
              Your Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g. Julianne Barnes"
              className={`border-b ${
                errors.name ? 'border-primary-gold' : 'border-rose-gold/30'
              } bg-transparent text-text-white focus:outline-none focus:border-primary-gold transition-colors pb-3 pt-1 font-sans placeholder-rose-gold/30 text-sm md:text-base`}
            />
            {errors.name && (
              <span className="text-[11px] text-primary-gold italic mt-1.5 flex items-center gap-1 font-serif">
                <AlertCircle size={12} /> {errors.name}
              </span>
            )}
          </div>

          <div className="flex flex-col relative">
            <label className="text-[10px] tracking-[0.2em] uppercase text-rose-gold/70 mb-2 font-mono">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="e.g. julianne@domain.co"
              className={`border-b ${
                errors.email ? 'border-primary-gold' : 'border-rose-gold/30'
              } bg-transparent text-text-white focus:outline-none focus:border-primary-gold transition-colors pb-3 pt-1 font-sans placeholder-rose-gold/30 text-sm md:text-base`}
            />
            {errors.email && (
              <span className="text-[11px] text-primary-gold italic mt-1.5 flex items-center gap-1 font-serif">
                <AlertCircle size={12} /> {errors.email}
              </span>
            )}
          </div>
        </div>

        {/* Dynamic Category Chips selector */}
        <div className="flex flex-col">
          <label className="text-[10px] tracking-[0.2em] uppercase text-rose-gold/70 mb-3 font-mono">
            How Shall We Collaborate?
          </label>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {services.map((service) => {
              const active = selectedService === service;
              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className={`px-4 py-2 rounded-full text-xs tracking-wider uppercase font-mono border transition-all duration-300 ${
                    active
                      ? 'bg-primary-gold/20 border-primary-gold text-text-white scale-102 font-medium shadow-[0_0_12px_rgba(201,137,122,0.15)]'
                      : 'bg-bg-dark/40 border-rose-gold/25 text-rose-gold/70 hover:border-rose-gold/50 hover:text-text-white'
                  }`}
                >
                  {service}
                </button>
              );
            })}
          </div>
        </div>

        {/* Message area */}
        <div className="flex flex-col relative">
          <label className="text-[10px] tracking-[0.2em] uppercase text-rose-gold/70 mb-2 font-mono">
            Your Narrative Vision *
          </label>
          <textarea
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            rows={4}
            placeholder="Tell us about your brand aesthetic, timeline constraints, or the wild essence of the story you are dying to tell..."
            className={`border-b ${
              errors.message ? 'border-primary-gold' : 'border-rose-gold/30'
              } bg-transparent text-text-white focus:outline-none focus:border-primary-gold transition-colors pb-3 pt-1 font-sans placeholder-rose-gold/30 resize-none text-sm md:text-base leading-relaxed`}
          />
          {errors.message && (
            <span className="text-[11px] text-primary-gold italic mt-1.5 flex items-center gap-1 font-serif">
              <AlertCircle size={12} /> {errors.message}
            </span>
          )}
        </div>

        {/* Submit action */}
        <div className="pt-2">
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            className="w-full md:w-auto px-8 py-3.5 rounded-full bg-primary-gold text-white hover:bg-primary-gold/90 active:bg-primary-gold font-mono text-xs tracking-[0.2em] uppercase font-bold transition-all shadow-[0_4px_20px_rgba(201,137,122,0.25)] flex items-center justify-center gap-2 cursor-pointer disabled:bg-stone-850 disabled:text-stone-500 disabled:shadow-none"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>SENDING TRANSMISSION...</span>
              </>
            ) : (
              <>
                <span>SEND MESSAGE</span>
                <Send size={12} className="mt-[-2px]" />
              </>
            )}
          </motion.button>
          {submitError && (
            <p className="mt-3 text-[11px] text-primary-gold italic flex items-center gap-1.5 font-serif">
              <AlertCircle size={13} /> {submitError}
            </p>
          )}
        </div>
      </form>

      {/* Sleek success modal overlay with gold accent and grain filter */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 150 }}
              className="relative max-w-lg w-full bg-bg-card border border-primary-gold rounded-xl p-8 md:p-10 shadow-[0_10px_50px_rgba(201,137,122,0.15)] text-center overflow-hidden"
            >
              {/* Fine paper grain effect */}
              <div className="absolute inset-0 opacity-3 pointer-events-none bg-[radial-gradient(var(--primary-gold)_1px,transparent_1px)] [background-size:16px_16px]" />

              <div className="relative z-10 space-y-6">
                <div className="flex justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary-gold/15 text-primary-gold flex items-center justify-center shadow-[0_0_20px_rgba(201,137,122,0.1)] animate-pulse">
                    <CheckCircle2 size={32} />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif italic text-3xl text-text-white tracking-wide">
                    Transmission Received
                  </h3>
                  <div className="w-16 h-[1px] bg-primary-gold mx-auto opacity-50 my-3" />
                  <p className="font-mono text-[10px] tracking-[0.2em] text-rose-gold uppercase">
                    COLLABORATION RESERVED
                  </p>
                </div>

                <p className="font-sans text-sm md:text-base text-text-white/85 leading-relaxed">
                  Thank you, <strong className="text-primary-gold">{name}</strong>. Your creative frequency aligns beautifully with ours. We will brew a fresh cup of organic light white tea and reply to your narrative within <span className="text-rose-gold font-mono">48 Hours</span>.
                </p>

                <div className="pt-4">
                  <button
                    onClick={resetForm}
                    className="px-6 py-2 rounded-full border border-primary-gold/30 text-rose-gold hover:border-primary-gold hover:text-text-white text-xs font-mono tracking-widest uppercase transition-all cursor-pointer"
                  >
                    Return to Gallery
                  </button>
                </div>
              </div>

              {/* Decorative side floristry vectors in modal */}
              <div className="absolute top-0 right-0 w-16 h-16 opacity-10 text-primary-gold">
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <path d="M100 0 C80 20, 80 40, 100 60 C80 40, 60 40, 40 20 Z" />
                </svg>
              </div>
              <div className="absolute bottom-0 left-0 w-16 h-16 opacity-10 text-primary-gold rotate-180">
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <path d="M100 0 C80 20, 80 40, 100 60 C80 40, 60 40, 40 20 Z" />
                </svg>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
