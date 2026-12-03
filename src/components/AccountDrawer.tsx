import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

const ACCOUNT_EMAIL_KEY = 'noire_client_email_v1';

export function AccountDrawer() {
  const { isAccountOpen, closeAccount, savedIds, toggleSaved } = useCart();
  const [signedInEmail, setSignedInEmail] = useState<string>(() => {
    try {
      return localStorage.getItem(ACCOUNT_EMAIL_KEY) || '';
    } catch {
      return '';
    }
  });
  const [emailInput, setEmailInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isAccountOpen) {
        closeAccount();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAccountOpen, closeAccount]);

  const savedProducts = PRODUCTS.filter((p) => savedIds.includes(p.id));

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = emailInput.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSignedInEmail(cleaned);
    setEmailInput('');
    try {
      localStorage.setItem(ACCOUNT_EMAIL_KEY, cleaned);
    } catch {
      // Ignore storage error
    }
  };

  const handleSignOut = () => {
    setSignedInEmail('');
    try {
      localStorage.removeItem(ACCOUNT_EMAIL_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <AnimatePresence>
      {isAccountOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeAccount}
            className="fixed inset-0 bg-[#171717]/35"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Client Account"
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#F7F5F0] border-l border-[#E4DFD3] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E4DFD3]">
              <h2 className="font-serif text-2xl font-normal text-[#171717]">
                Client Account
              </h2>
              <button
                type="button"
                onClick={closeAccount}
                aria-label="Close account drawer"
                className="p-1.5 text-[#171717] hover:text-[#4A4E3B] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              {/* Sign-in / Profile */}
              <section>
                {signedInEmail ? (
                  <div className="p-5 bg-[#EFECE4] border border-[#E4DFD3]">
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6A63]">
                      Signed In
                    </p>
                    <p className="mt-1 text-sm text-[#171717]">{signedInEmail}</p>
                    <p className="mt-2 text-xs text-[#6E6A63]">
                      Private Atelier Member · Complimentary alterations & priority releases.
                    </p>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="mt-4 text-xs tracking-[0.14em] uppercase underline underline-offset-4 text-[#171717] hover:text-[#4A4E3B] cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSignIn} noValidate className="space-y-3">
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6A63]">
                      Private Client Access
                    </p>
                    <p className="text-sm text-[#6E6A63] leading-relaxed">
                      Enter your email to access saved pieces and private atelier appointments.
                    </p>
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="name@example.com"
                      aria-label="Client email address"
                      className="w-full border border-[#D5CFC2] bg-transparent px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#969087] focus:outline-none focus:border-[#171717]"
                    />
                    {error && <p className="text-xs text-[#8B3A3A]">{error}</p>}
                    <button
                      type="submit"
                      className="w-full bg-[#171717] text-[#F7F5F0] py-3 text-xs tracking-[0.16em] uppercase hover:bg-[#4A4E3B] transition-colors cursor-pointer"
                    >
                      Continue
                    </button>
                  </form>
                )}
              </section>

              {/* Saved Items */}
              <section className="pt-6 border-t border-[#E4DFD3]">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6A63]">
                    Saved Pieces ({savedProducts.length})
                  </p>
                </div>

                {savedProducts.length === 0 ? (
                  <div className="py-8 text-center border border-[#E4DFD3] bg-[#EFECE4]/40">
                    <Heart className="w-5 h-5 text-[#969087] mx-auto mb-2" strokeWidth={1.5} />
                    <p className="text-sm text-[#6E6A63]">
                      Save pieces on any product page to curate your personal wardrobe.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {savedProducts.map((product) => (
                      <li key={product.id} className="flex gap-3.5 items-center">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeAccount}
                          className="w-16 aspect-[3/4] bg-[#EFECE4] shrink-0 overflow-hidden"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={closeAccount}
                            className="block text-sm text-[#171717] hover:text-[#4A4E3B] truncate"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-[#6E6A63]">${product.price}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSaved(product.id)}
                          className="text-xs text-[#6E6A63] hover:text-[#171717] cursor-pointer"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="pt-6 border-t border-[#E4DFD3] space-y-2">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6A63] mb-3">
                  Client Services
                </p>
                <Link
                  to="/care"
                  onClick={closeAccount}
                  className="block text-sm text-[#171717] hover:text-[#4A4E3B] py-1"
                >
                  Shipping, Returns & Alterations
                </Link>
                <Link
                  to="/story"
                  onClick={closeAccount}
                  className="block text-sm text-[#171717] hover:text-[#4A4E3B] py-1"
                >
                  Book a Private Atelier Fitting
                </Link>
              </section>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

