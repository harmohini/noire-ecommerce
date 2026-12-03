import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

const QUICK_CATEGORIES = [
  { label: 'New Arrivals', to: '/collections/new-arrivals' },
  { label: 'Clothing', to: '/collections/clothing' },
  { label: 'Bags', to: '/collections/bags' },
  { label: 'Footwear', to: '/collections/footwear' },
  { label: 'Accessories', to: '/collections/accessories' },
  { label: 'Home & Lifestyle', to: '/collections/home-lifestyle' },
  { label: 'Jewellery', to: '/collections/jewellery' },
];

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useCart();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, closeSearch]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.subtitle.toLowerCase().includes(trimmed) ||
          p.color.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.sku.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
    : PRODUCTS.slice(0, 4);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-[#171717]/35"
          />

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Search NOIRÉ catalog"
            className="relative bg-[#F7F5F0] border-b border-[#E4DFD3] shadow-sm max-h-[85vh] overflow-y-auto"
          >
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
              <div className="flex items-center gap-4 border-b border-[#171717]/25 pb-4">
                <Search className="w-5 h-5 text-[#6E6A63] shrink-0" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search coats, leather bags, loafers, stoneware, jewellery, or SKU..."
                  aria-label="Search products"
                  className="w-full bg-transparent text-base sm:text-lg text-[#171717] placeholder:text-[#969087] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs tracking-[0.12em] uppercase text-[#6E6A63] hover:text-[#171717] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-1.5 text-[#171717] hover:text-[#4A4E3B] cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="text-[11px] tracking-[0.16em] uppercase text-[#969087]">
                  Departments:
                </span>
                {QUICK_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.to}
                    to={cat.to}
                    onClick={closeSearch}
                    className="text-xs tracking-[0.1em] uppercase text-[#6E6A63] hover:text-[#171717] transition-colors"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between mb-5">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6A63]">
                    {trimmed
                      ? `${matches.length} ${matches.length === 1 ? 'Piece' : 'Pieces'} Found`
                      : 'Featured From 50-Piece Archive'}
                  </p>
                  <Link
                    to="/collections"
                    onClick={closeSearch}
                    className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] uppercase text-[#171717] hover:text-[#4A4E3B]"
                  >
                    <span>Browse All 50 Pieces</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                </div>

                {matches.length === 0 ? (
                  <div className="py-12 text-center border border-[#E4DFD3] bg-[#EFECE4]/50">
                    <p className="font-serif text-xl text-[#171717]">
                      No pieces matched “{query}”
                    </p>
                    <p className="mt-1.5 text-sm text-[#6E6A63]">
                      Try searching for wool, loafers, tote, porcelain, vermeil, or cashmere.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                    {matches.slice(0, 8).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={closeSearch}
                        className="group block"
                      >
                        <div className="aspect-[3/4] overflow-hidden bg-[#EFECE4]">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="mt-2.5 flex items-baseline justify-between gap-2">
                          <span className="text-sm text-[#171717] group-hover:text-[#4A4E3B] truncate">
                            {product.name}
                          </span>
                          <span className="text-xs text-[#6E6A63] shrink-0 tabular-nums">
                            ${product.price.toLocaleString()}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
