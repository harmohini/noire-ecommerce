import { useState, useMemo, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORIES, getProductsByCategory } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';

const FILTER_TABS = [
  { label: 'All Pieces', slug: 'all', to: '/collections' },
  { label: 'New Arrivals', slug: 'new-arrivals', to: '/collections/new-arrivals' },
  { label: 'Bestsellers', slug: 'bestsellers', to: '/collections/bestsellers' },
  { label: 'Clothing', slug: 'clothing', to: '/collections/clothing' },
  { label: 'Bags', slug: 'bags', to: '/collections/bags' },
  { label: 'Footwear', slug: 'footwear', to: '/collections/footwear' },
  { label: 'Accessories', slug: 'accessories', to: '/collections/accessories' },
  { label: 'Home & Lifestyle', slug: 'home-lifestyle', to: '/collections/home-lifestyle' },
  { label: 'Jewellery', slug: 'jewellery', to: '/collections/jewellery' },
];

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-250', label: 'Under $250' },
  { id: '250-600', label: '$250 – $600' },
  { id: '600-plus', label: '$600+' },
] as const;

const HEADER_META: Record<string, { title: string; description: string }> = {
  all: {
    title: 'All Collections',
    description:
      'Explore all 50 small-batch garments, leather bags, footwear, accessories, home objects, and sculpted jewellery.',
  },
  'new-arrivals': {
    title: 'New Arrivals',
    description:
      'Our latest small-batch releases crafted in neutral warm palettes and traceable natural fibers.',
  },
  bestsellers: {
    title: 'Signature Bestsellers',
    description:
      'Foundational pieces returned to season after season for their enduring proportion and tactile craft.',
  },
  trending: {
    title: 'Trending Now',
    description:
      'Currently sought-after silhouettes, heritage travel pieces, and small-batch studio firings.',
  },
  essentials: {
    title: 'Home & Lifestyle',
    description:
      'Hand-thrown stoneware vessels, botanical apothecary diffusers, and fine-gauge home textiles.',
  },
};

export function CollectionsPage() {
  const { category } = useParams<{ category?: string }>();
  const activeSlug = category || 'all';
  const normalizedSlug = activeSlug === 'essentials' ? 'home-lifestyle' : activeSlug;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<(typeof PRICE_RANGES)[number]['id']>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'asc' | 'desc'>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedSize('all');
    setSelectedColor('all');
    setPriceRange('all');
  }, [activeSlug]);

  const categoryMatch = CATEGORIES.find((c) => c.slug === normalizedSlug);
  const heading = categoryMatch
    ? categoryMatch.title
    : HEADER_META[activeSlug]?.title || 'Collections';
  const description = categoryMatch
    ? categoryMatch.description
    : HEADER_META[activeSlug]?.description || HEADER_META.all.description;

  const baseProducts = useMemo(() => getProductsByCategory(activeSlug), [activeSlug]);

  const availableSizes = useMemo(() => {
    const order = [
      'XS', 'S', 'M', 'L', 'XL',
      '36', '37', '38', '39', '40', '41', '42', '43', '44',
      '50', '52', '54', '56', '58',
      '80', '85', '90', '95',
      'S/M', 'M/L', 'One Size',
    ];
    const set = new Set<string>();
    baseProducts.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set).sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
  }, [baseProducts]);

  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    baseProducts.forEach((p) => {
      map.set(p.color, p.colorHex);
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = baseProducts.filter((product) => {
      if (q) {
        const hay = `${product.name} ${product.subtitle} ${product.color} ${product.categoryLabel} ${product.sku} ${product.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selectedSize !== 'all' && !product.sizes.includes(selectedSize)) {
        return false;
      }
      if (
        selectedColor !== 'all' &&
        product.color !== selectedColor &&
        !product.colors.some((c) => c.name === selectedColor)
      ) {
        return false;
      }
      if (priceRange === 'under-250' && product.price >= 250) return false;
      if (priceRange === '250-600' && (product.price < 250 || product.price > 600)) return false;
      if (priceRange === '600-plus' && product.price <= 600) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    }
    return sorted;
  }, [baseProducts, searchQuery, selectedSize, selectedColor, priceRange, sortBy]);

  const activeFilters: Array<{ key: string; label: string; clear: () => void }> = [];
  if (searchQuery.trim()) {
    activeFilters.push({
      key: 'search',
      label: `Search: “${searchQuery.trim()}”`,
      clear: () => setSearchQuery(''),
    });
  }
  if (selectedSize !== 'all') {
    activeFilters.push({
      key: 'size',
      label: `Size: ${selectedSize}`,
      clear: () => setSelectedSize('all'),
    });
  }
  if (selectedColor !== 'all') {
    activeFilters.push({
      key: 'color',
      label: `Tone: ${selectedColor}`,
      clear: () => setSelectedColor('all'),
    });
  }
  if (priceRange !== 'all') {
    const rangeLabel = PRICE_RANGES.find((r) => r.id === priceRange)?.label || '';
    activeFilters.push({
      key: 'price',
      label: `Price: ${rangeLabel}`,
      clear: () => setPriceRange('all'),
    });
  }

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedSize('all');
    setSelectedColor('all');
    setPriceRange('all');
    setSortBy('featured');
  };

  const FilterPanelContent = (
    <div className="space-y-8">
      <div>
        <label
          htmlFor="collection-search"
          className="block text-[11px] tracking-[0.16em] uppercase text-[#6E6A63] mb-3"
        >
          Search Archive
        </label>
        <div className="flex items-center border border-[#D5CFC2] bg-[#F7F5F0] px-3 py-2 focus-within:border-[#171717]">
          <Search className="w-3.5 h-3.5 text-[#6E6A63] mr-2 shrink-0" strokeWidth={1.5} />
          <input
            id="collection-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Keyword or SKU..."
            className="w-full bg-transparent text-xs text-[#171717] placeholder:text-[#969087] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6A63] mb-3">
          Size / Variant
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSize('all')}
            className={`px-2.5 py-1.5 text-[11px] tracking-[0.08em] uppercase border transition-colors cursor-pointer ${
              selectedSize === 'all'
                ? 'bg-[#171717] text-[#F7F5F0] border-[#171717]'
                : 'border-[#D5CFC2] text-[#171717] hover:border-[#171717]'
            }`}
          >
            All
          </button>
          {availableSizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(selectedSize === size ? 'all' : size)}
              className={`px-2.5 py-1.5 text-[11px] tracking-[0.08em] uppercase border transition-colors cursor-pointer ${
                selectedSize === size
                  ? 'bg-[#171717] text-[#F7F5F0] border-[#171717]'
                  : 'border-[#D5CFC2] text-[#171717] hover:border-[#171717]'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6A63] mb-3">
          Color Tone
        </p>
        <div className="max-h-56 overflow-y-auto pr-1 space-y-1.5">
          {availableColors.map((tone) => {
            const active = selectedColor === tone.name;
            return (
              <button
                key={tone.name}
                type="button"
                onClick={() => setSelectedColor(active ? 'all' : tone.name)}
                className={`w-full flex items-center justify-between py-1 text-xs transition-colors cursor-pointer ${
                  active ? 'text-[#171717] font-medium' : 'text-[#6E6A63] hover:text-[#171717]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <span
                    className="h-3 w-3 rounded-full border border-[#171717]/20 shrink-0"
                    style={{ backgroundColor: tone.hex }}
                  />
                  <span className="truncate">{tone.name}</span>
                </span>
                {active && <span className="text-[10px] uppercase tracking-wider shrink-0">Active</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6A63] mb-3">
          Price Range
        </p>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => {
            const active = priceRange === range.id;
            return (
              <button
                key={range.id}
                type="button"
                onClick={() => setPriceRange(range.id)}
                className={`block w-full text-left py-1 text-xs transition-colors cursor-pointer ${
                  active
                    ? 'text-[#171717] font-medium underline underline-offset-4'
                    : 'text-[#6E6A63] hover:text-[#171717]'
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 border-b border-[#E4DFD3]">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
          NOIRÉ Archive
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-normal text-[#171717]">
          {heading}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#6E6A63] max-w-xl leading-relaxed">
          {description}
        </p>

        {/* Category Tabs + Controls */}
        <div className="mt-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <nav aria-label="Collection categories" className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            {FILTER_TABS.map((tab) => {
              const isActive = normalizedSlug === tab.slug;
              return (
                <Link
                  key={tab.slug}
                  to={tab.to}
                  className={`text-xs tracking-[0.13em] uppercase pb-1 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#171717] border-b border-[#171717]'
                      : 'text-[#6E6A63] hover:text-[#171717]'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 border border-[#D5CFC2] px-3.5 py-2 text-xs tracking-[0.12em] uppercase text-[#171717] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Filters{activeFilters.length > 0 ? ` (${activeFilters.length})` : ''}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <label
                htmlFor="sort-select"
                className="text-[11px] tracking-[0.14em] uppercase text-[#6E6A63]"
              >
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'newest' | 'asc' | 'desc')
                }
                className="bg-transparent border border-[#D5CFC2] px-3 py-2 text-xs text-[#171717] focus:outline-none focus:border-[#171717] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest Arrivals</option>
                <option value="asc">Price: Low to High</option>
                <option value="desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <AnimatePresence>
          {mobileFiltersOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden mb-8 border border-[#E4DFD3] bg-[#EFECE4]/50 p-5"
            >
              {FilterPanelContent}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <aside aria-label="Product filters" className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 border-r border-[#E4DFD3] pr-8">
              {FilterPanelContent}
            </div>
          </aside>

          <div className="lg:col-span-9">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs tracking-[0.14em] uppercase text-[#6E6A63]">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
              </p>

              {activeFilters.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {activeFilters.map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={f.clear}
                      className="inline-flex items-center gap-1.5 bg-[#EFECE4] border border-[#D5CFC2] px-2.5 py-1 text-[11px] text-[#171717] hover:border-[#171717] transition-colors cursor-pointer"
                    >
                      <span>{f.label}</span>
                      <X className="w-3 h-3" strokeWidth={1.5} />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="text-[11px] tracking-[0.12em] uppercase underline underline-offset-4 text-[#6E6A63] hover:text-[#171717] ml-1 cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="py-20 px-6 text-center border border-[#E4DFD3] bg-[#EFECE4]/40">
                <p className="font-serif text-3xl text-[#171717]">
                  No matching pieces found
                </p>
                <p className="mt-2.5 text-sm text-[#6E6A63] max-w-md mx-auto">
                  Adjust your size, tone, or price selection to explore other garments and
                  objects in the archive.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-7 inline-block bg-[#171717] text-[#F7F5F0] px-7 py-3 text-xs tracking-[0.16em] uppercase hover:bg-[#4A4E3B] transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
