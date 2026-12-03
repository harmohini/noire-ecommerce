import { useState } from 'react';
import { Check } from 'lucide-react';

export function CarePage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please enter a valid email and your inquiry.');
      return;
    }
    setError('');
    setSent(true);
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
      <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
        Client Services
      </p>
      <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#171717]">
        Customer Care, Shipping & Returns
      </h1>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-[#E4DFD3] pt-12">
        <section id="shipping" className="space-y-3">
          <h2 className="font-serif text-2xl text-[#171717]">Complimentary Shipping</h2>
          <p className="text-sm text-[#6E6A63] leading-relaxed">
            All orders above $150 receive complimentary tracked express courier delivery.
            Orders below $150 ship at a flat $18 rate. Dispatches leave our studio
            within 24 business hours.
          </p>
        </section>

        <section id="returns" className="space-y-3">
          <h2 className="font-serif text-2xl text-[#171717]">30-Day Returns & Exchanges</h2>
          <p className="text-sm text-[#6E6A63] leading-relaxed">
            Unworn pieces with original tags intact may be returned or exchanged within
            30 days of delivery. Complimentary courier collection is provided for size
            exchanges.
          </p>
        </section>

        <section id="sizing" className="space-y-3">
          <h2 className="font-serif text-2xl text-[#171717]">Sizing & Fit Guide</h2>
          <p className="text-sm text-[#6E6A63] leading-relaxed">
            NOIRÉ outerwear and shirting are cut for an effortless, slightly relaxed
            drape. Select your usual size for our intended silhouette, or one size down
            for a closer tailored fit.
          </p>
        </section>

        <section id="repair" className="space-y-3">
          <h2 className="font-serif text-2xl text-[#171717]">Garment Care & Repair</h2>
          <p className="text-sm text-[#6E6A63] leading-relaxed">
            We offer lifetime seam mending, horn button replacement, and cashmere
            re-linking through our Paris and New York ateliers.
          </p>
        </section>

        <section id="packaging" className="space-y-3">
          <h2 className="font-serif text-2xl text-[#171717]">Archival Packaging</h2>
          <p className="text-sm text-[#6E6A63] leading-relaxed">
            Every order arrives wrapped in unbleached tissue inside FSC-certified ivory
            boxes and reusable organic cotton garment bags.
          </p>
        </section>

        <section id="faq" className="space-y-3">
          <h2 className="font-serif text-2xl text-[#171717]">Frequently Asked</h2>
          <p className="text-sm text-[#6E6A63] leading-relaxed">
            Duties and taxes are calculated transparently at checkout for North America,
            the European Union, the United Kingdom, and Japan.
          </p>
        </section>
      </div>

      {/* Contact Concierge */}
      <section
        id="contact"
        className="mt-16 pt-12 border-t border-[#E4DFD3] grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-5">
          <h2 className="font-serif text-3xl text-[#171717]">Contact Concierge</h2>
          <p className="mt-3 text-sm text-[#6E6A63] leading-relaxed">
            For bespoke measurements, private styling, or order inquiries, our concierge
            responds Monday through Saturday, 9:00 – 19:00 CET.
          </p>
          <p className="mt-4 text-xs tracking-[0.14em] uppercase text-[#171717]">
            concierge@noire-maison.example
          </p>
        </div>

        <div className="lg:col-span-7 bg-[#EFECE4] border border-[#E4DFD3] p-8">
          {sent ? (
            <div className="inline-flex items-center gap-2 text-sm text-[#4A4E3B]">
              <Check className="w-4 h-4" strokeWidth={1.75} />
              <span>Your message has been sent to our client concierge.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[#F7F5F0] border border-[#D5CFC2] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-1.5">
                  Inquiry
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can assist with sizing, orders, or materials..."
                  className="w-full bg-[#F7F5F0] border border-[#D5CFC2] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                />
              </div>
              {error && <p className="text-xs text-[#8B3A3A]">{error}</p>}
              <button
                type="submit"
                className="bg-[#171717] text-[#F7F5F0] px-7 py-3 text-xs tracking-[0.16em] uppercase hover:bg-[#4A4E3B] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      <div
        id="privacy"
        className="mt-16 pt-10 border-t border-[#E4DFD3] grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-[#6E6A63] leading-relaxed"
      >
        <div>
          <h3 className="text-[11px] tracking-[0.16em] uppercase text-[#171717] mb-2">
            Privacy Policy
          </h3>
          <p>
            NOIRÉ respects your privacy. Bag selections and saved preferences remain
            stored locally in your browser and are never sold or shared with third
            parties.
          </p>
        </div>
        <div id="terms">
          <h3 className="text-[11px] tracking-[0.16em] uppercase text-[#171717] mb-2">
            Terms of Service
          </h3>
          <p>
            All imagery, garment patterns, and brand marks are presented as part of the
            NOIRÉ editorial storefront experience.
          </p>
        </div>
      </div>
    </div>
  );
}

