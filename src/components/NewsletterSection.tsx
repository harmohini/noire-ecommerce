import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface NewsletterFormProps {
  compact?: boolean;
}

export function NewsletterForm({ compact = false }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) {
      setStatus('error');
      setMessage('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Welcome to NOIRÉ. Your invitation to private releases is confirmed.');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div
        className={`flex items-center border-b transition-colors ${
          status === 'error'
            ? 'border-[#8B3A3A]'
            : 'border-[#171717]/30 focus-within:border-[#171717]'
        }`}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          placeholder="Your email address"
          aria-label="Email address for newsletter"
          className={`w-full bg-transparent text-[#171717] placeholder:text-[#969087] focus:outline-none ${
            compact ? 'py-2.5 text-xs' : 'py-3.5 text-sm'
          }`}
        />
        <button
          type="submit"
          aria-label="Subscribe to newsletter"
          className={`inline-flex items-center gap-2 shrink-0 text-[#171717] hover:text-[#4A4E3B] transition-colors cursor-pointer ${
            compact ? 'py-2.5 pl-3 text-[11px]' : 'py-3.5 pl-4 text-xs'
          } tracking-[0.16em] uppercase`}
        >
          <span>Subscribe</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-2.5 text-xs text-[#8B3A3A]">
          {message}
        </p>
      )}

      {status === 'success' && (
        <p
          role="status"
          className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#4A4E3B]"
        >
          <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
          <span>{message}</span>
        </p>
      )}
    </form>
  );
}

export function NewsletterSection() {
  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#E4DFD3]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-xl text-center"
      >
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
          Private Notes
        </p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#171717] tracking-[-0.01em]">
          Seasonal editions & quiet dispatches
        </h2>
        <p className="mt-4 text-sm text-[#6E6A63] leading-relaxed">
          Receive early access to small-batch releases, atelier appointments, and essays
          on material craft—sent only when there is something worth sharing.
        </p>

        <div className="mt-9 text-left">
          <NewsletterForm />
        </div>
      </motion.div>
    </section>
  );
}

