import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { NewsletterSection } from '../components/NewsletterSection';

export function StoryPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Paris — Rue Saint-Honoré');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      {/* Editorial Intro */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-16">
        <div className="max-w-3xl">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
            Our Story
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#171717] leading-[1.06]">
            Less, but better. Crafted for quiet longevity.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#6E6A63] leading-relaxed">
            Founded on the belief that everyday objects and garments should bring calm
            rather than clamor, NOIRÉ designs measured collections in natural, undyed,
            and responsibly sourced materials.
          </p>
        </div>
      </section>

      {/* Large Atelier Image */}
      <section id="campaign" className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 pb-20">
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFECE4]">
          <img
            src="/images/campaign-editorial.jpg"
            alt="NOIRÉ Paris Atelier"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Materials & Traceability */}
      <section
        id="craft"
        className="bg-[#EFECE4] border-y border-[#E4DFD3] py-20 sm:py-28 px-5 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8B7355]">
              01 · Natural Fibers
            </p>
            <h2 className="mt-3 font-serif text-2xl text-[#171717]">
              Italian Wool & Cashmere
            </h2>
            <p className="mt-3 text-sm text-[#6E6A63] leading-relaxed">
              Our double-faced outerwear is woven in family-owned Biella mills using
              traceable virgin wool and Grade-A Mongolian cashmere—left unlined so every
              coat moves like second skin.
            </p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8B7355]">
              02 · Vegetable Tanning
            </p>
            <h2 className="mt-3 font-serif text-2xl text-[#171717]">
              Living Leather & Bronze
            </h2>
            <p className="mt-3 text-sm text-[#6E6A63] leading-relaxed">
              We eschew synthetic coatings on all leather goods and cast recycled solid
              bronze by hand. Rather than wearing out, these materials record years of
              travel in rich patina.
            </p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#8B7355]">
              03 · Small-Batch Production
            </p>
            <h2 className="mt-3 font-serif text-2xl text-[#171717]">
              Zero Overproduction
            </h2>
            <p className="mt-3 text-sm text-[#6E6A63] leading-relaxed">
              Each piece is produced in numbered runs alongside specialist ateliers in
              Italy, Peru, and Japan—never discounted, never rushed, and repaired for life.
            </p>
          </div>
        </div>
      </section>

      {/* Atelier Appointments */}
      <section
        id="atelier"
        className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
              Private Appointments
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#171717]">
              Visit our studios in Paris, Copenhagen, or New York
            </h2>
            <p className="mt-4 text-sm text-[#6E6A63] leading-relaxed max-w-md">
              Experience full seasonal silhouettes, custom hem tailoring, and tactile
              material swatches in an unhurried private setting.
            </p>
            <Link
              to="/collections"
              className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#171717] border-b border-[#171717] pb-1 hover:text-[#4A4E3B]"
            >
              <span>Browse Current Archive</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="lg:col-span-6 bg-[#EFECE4] border border-[#E4DFD3] p-8 sm:p-10">
            {submitted ? (
              <div className="py-6">
                <div className="inline-flex items-center gap-2 text-sm text-[#4A4E3B]">
                  <Check className="w-4 h-4" strokeWidth={1.75} />
                  <span>Appointment request received</span>
                </div>
                <p className="mt-3 text-sm text-[#6E6A63] leading-relaxed">
                  Our client concierge for <span className="text-[#171717]">{city}</span>{' '}
                  will write to <span className="text-[#171717]">{email}</span> within one
                  business day with private viewing times.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAppointment} noValidate className="space-y-4">
                <h3 className="font-serif text-2xl text-[#171717]">
                  Request an Atelier Visit
                </h3>
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Claire Laurent"
                    className="w-full bg-[#F7F5F0] border border-[#D5CFC2] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="claire@example.com"
                    className="w-full bg-[#F7F5F0] border border-[#D5CFC2] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-1.5">
                    Preferred Studio
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#F7F5F0] border border-[#D5CFC2] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                  >
                    <option>Paris — Rue Saint-Honoré</option>
                    <option>Copenhagen — Bredgade</option>
                    <option>New York — Mercer Street</option>
                  </select>
                </div>
                {error && <p className="text-xs text-[#8B3A3A]">{error}</p>}
                <button
                  type="submit"
                  className="w-full bg-[#171717] text-[#F7F5F0] py-3.5 text-xs tracking-[0.16em] uppercase hover:bg-[#4A4E3B] transition-colors cursor-pointer"
                >
                  Request Private Viewing
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}

