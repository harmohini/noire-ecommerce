import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const PRIMARY_LINKS = [
  { label: 'New Arrivals', to: '/collections/new-arrivals' },
  { label: 'Clothing', to: '/collections/clothing' },
  { label: 'Bags', to: '/collections/bags' },
  { label: 'Footwear', to: '/collections/footwear' },
  { label: 'Collections', to: '/collections' },
];

export function Navbar() {
  const { totalItems, savedIds, openBag, openSearch, openAccount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-[2px] border-b transition-all duration-300 ${
          scrolled ? 'border-[#D5CFC2] shadow-[0_4px_20px_rgba(23,23,23,0.04)]' : 'border-[#E4DFD3]'
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-3 items-center h-16 lg:h-[74px]">
            {/* Left: Desktop Nav / Mobile Hamburger */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden p-2 -ml-2 text-[#171717] hover:text-[#4A4E3B] transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              </button>

              <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
                {PRIMARY_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/collections'}
                    className="relative py-1 text-[11px] tracking-[0.15em] uppercase whitespace-nowrap transition-colors duration-200"
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={
                            isActive
                              ? 'text-[#171717] font-medium'
                              : 'text-[#6E6A63] hover:text-[#171717]'
                          }
                        >
                          {item.label}
                        </span>
                        {isActive && (
                          <motion.span
                            layoutId="navbar-active-indicator"
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-x-0 bottom-0 h-[1px] bg-[#171717]"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>
            </div>

            {/* Center: Wordmark */}
            <div className="flex justify-center">
              <Link
                to="/"
                aria-label="NOIRÉ Home"
                className="font-serif text-2xl sm:text-[28px] tracking-[0.28em] font-normal text-[#171717] pl-[0.28em] select-none hover:opacity-80 transition-opacity"
              >
                NOIRÉ
              </Link>
            </div>

            {/* Right: Secondary Category/Story Links + Utility Icons */}
            <div className="flex items-center justify-end gap-3 sm:gap-5">
              <NavLink
                to="/collections/jewellery"
                className={({ isActive }) =>
                  `hidden xl:inline-block text-[11px] tracking-[0.15em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#171717] underline underline-offset-4'
                      : 'text-[#6E6A63] hover:text-[#171717]'
                  }`
                }
              >
                Jewellery
              </NavLink>
              <NavLink
                to="/story"
                className={({ isActive }) =>
                  `hidden xl:inline-block text-[11px] tracking-[0.15em] uppercase mr-1 transition-colors ${
                    isActive
                      ? 'text-[#171717] underline underline-offset-4'
                      : 'text-[#6E6A63] hover:text-[#171717]'
                  }`
                }
              >
                Our Story
              </NavLink>

              <button
                type="button"
                onClick={openSearch}
                aria-label="Search catalog"
                className="p-2 text-[#171717] hover:text-[#4A4E3B] transition-colors cursor-pointer"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={openAccount}
                aria-label={`Account and saved items (${savedIds.length} saved)`}
                className="relative p-2 text-[#171717] hover:text-[#4A4E3B] transition-colors cursor-pointer"
              >
                <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
                {savedIds.length > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#4A4E3B]"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={openBag}
                aria-label={`Shopping bag with ${totalItems} items`}
                className="relative inline-flex items-center gap-1.5 p-2 -mr-2 text-[#171717] hover:text-[#4A4E3B] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
                <span
                  data-testid="bag-count"
                  className="text-[11px] font-medium tracking-[0.06em] tabular-nums"
                >
                  {totalItems}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#171717]/35"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="fixed inset-y-0 left-0 w-full max-w-xs bg-[#F7F5F0] border-r border-[#E4DFD3] flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E4DFD3]">
                  <span className="font-serif text-xl tracking-[0.26em] text-[#171717]">
                    NOIRÉ
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 -mr-2 text-[#171717] hover:text-[#4A4E3B] cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col gap-3.5">
                  <Link
                    to="/collections/new-arrivals"
                    className="font-serif text-2xl py-0.5 text-[#171717] hover:text-[#4A4E3B] transition-colors"
                  >
                    New Arrivals
                  </Link>
                  <Link
                    to="/collections/clothing"
                    className="font-serif text-2xl py-0.5 text-[#171717] hover:text-[#4A4E3B] transition-colors"
                  >
                    Clothing
                  </Link>
                  <Link
                    to="/collections/bags"
                    className="font-serif text-2xl py-0.5 text-[#171717] hover:text-[#4A4E3B] transition-colors"
                  >
                    Bags
                  </Link>
                  <Link
                    to="/collections/footwear"
                    className="font-serif text-2xl py-0.5 text-[#171717] hover:text-[#4A4E3B] transition-colors"
                  >
                    Footwear
                  </Link>
                  <Link
                    to="/collections/accessories"
                    className="font-serif text-2xl py-0.5 text-[#171717] hover:text-[#4A4E3B] transition-colors"
                  >
                    Accessories
                  </Link>
                  <Link
                    to="/collections/home-lifestyle"
                    className="font-serif text-2xl py-0.5 text-[#171717] hover:text-[#4A4E3B] transition-colors"
                  >
                    Home & Lifestyle
                  </Link>
                  <Link
                    to="/collections/jewellery"
                    className="font-serif text-2xl py-0.5 text-[#171717] hover:text-[#4A4E3B] transition-colors"
                  >
                    Jewellery
                  </Link>
                  <Link
                    to="/collections"
                    className="font-serif text-xl pt-2 text-[#6E6A63] hover:text-[#171717] transition-colors"
                  >
                    All 50 Archive Pieces →
                  </Link>
                </nav>

                <div className="mt-8 pt-6 border-t border-[#E4DFD3] flex flex-col gap-3.5">
                  <Link
                    to="/story"
                    className="text-xs tracking-[0.14em] uppercase text-[#6E6A63] hover:text-[#171717] py-1"
                  >
                    Our Story
                  </Link>
                  <Link
                    to="/care"
                    className="text-xs tracking-[0.14em] uppercase text-[#6E6A63] hover:text-[#171717] py-1"
                  >
                    Customer Care
                  </Link>
                  <Link
                    to="/cart"
                    className="text-xs tracking-[0.14em] uppercase text-[#6E6A63] hover:text-[#171717] py-1"
                  >
                    Shopping Bag ({totalItems})
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openAccount();
                    }}
                    className="text-left text-xs tracking-[0.14em] uppercase text-[#6E6A63] hover:text-[#171717] py-1 cursor-pointer"
                  >
                    Account & Saved ({savedIds.length})
                  </button>
                </div>
              </div>

              <p className="pt-8 text-[11px] tracking-[0.12em] uppercase text-[#969087]">
                Complimentary shipping over $150
              </p>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
