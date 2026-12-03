import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ChevronDown, Heart, Minus, Plus, Ruler, ShoppingBag, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, openBag, savedIds, toggleSaved } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'details' | 'care' | 'shipping' | null>(
    'details'
  );

  useEffect(() => {
    if (product) {
      setSelectedSize(
        product.sizes.includes('M') ? 'M' : product.sizes[0] || 'One Size'
      );
      setSelectedColor(product.color);
      setQuantity(1);
      setActiveImageIdx(0);
      setAddedFeedback(false);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-28 text-center">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
          404 · Piece Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[#171717]">
          This piece is no longer in the archive.
        </h1>
        <Link
          to="/collections"
          className="mt-8 inline-block bg-[#171717] text-[#F7F5F0] px-7 py-3.5 text-xs tracking-[0.16em] uppercase hover:bg-[#4A4E3B] transition-colors"
        >
          Return to Collections
        </Link>
      </div>
    );
  }

  const galleryImages =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const isSaved = savedIds.includes(product.id);

  // Prioritize related items in the same category, then fill up to 4
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  const related = [...sameCategory, ...others].slice(0, 4);

  const reviewCount = product.reviews?.length || 0;
  const averageRating =
    reviewCount > 0
      ? (
          product.reviews!.reduce((sum, r) => sum + r.rating, 0) / reviewCount
        ).toFixed(1)
      : null;

  const handleAddToBag = () => {
    addToCart(product, selectedSize, quantity, selectedColor);
    setAddedFeedback(true);
    openBag();
    window.setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 pt-8 pb-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6E6A63]">
          <Link to="/" className="hover:text-[#171717] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/collections/${product.category}`}
            className="hover:text-[#171717] transition-colors"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#171717] truncate">{product.name}</span>
        </nav>
      </div>

      {/* Main PDP Two-Column Grid */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Gallery Column */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {galleryImages.length > 1 && (
              <div className="flex sm:flex-col gap-3 sm:w-20 shrink-0">
                {galleryImages.map((imgSrc, idx) => (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`aspect-[3/4] w-16 sm:w-full overflow-hidden bg-[#EFECE4] border transition-colors cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#171717]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt=""
                      className="h-full w-full object-cover object-center"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="relative flex-1 aspect-[3/4] w-full bg-[#EFECE4] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={galleryImages[activeImageIdx]}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.3 }}
                  src={galleryImages[activeImageIdx]}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
              </AnimatePresence>

              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#F7F5F0]/95 px-3 py-1 text-[10px] tracking-[0.16em] uppercase text-[#171717] border border-[#171717]/10">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start pt-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#6E6A63]">
                {product.categoryLabel}
              </p>
              <p className="text-[11px] tracking-[0.12em] uppercase text-[#969087]">
                SKU {product.sku}
              </p>
            </div>

            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#171717]">
              {product.name}
            </h1>
            <p className="mt-1.5 text-sm text-[#6E6A63]">{product.subtitle}</p>

            <div className="mt-5 flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="text-xl font-normal text-[#171717] tabular-nums">
                  ${product.price.toLocaleString()}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-[#969087] line-through tabular-nums">
                    ${product.compareAtPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {averageRating && (
                <a
                  href="#client-reviews"
                  className="inline-flex items-center gap-1.5 text-xs text-[#6E6A63] hover:text-[#171717]"
                >
                  <Star className="w-3.5 h-3.5 fill-[#8B7355] text-[#8B7355]" />
                  <span>{averageRating}</span>
                  <span>({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})</span>
                </a>
              )}
            </div>

            {/* Availability & Stock */}
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-[#4A4E3B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4A4E3B]" />
              <span>
                {product.availability} ({product.stockQuantity} in studio inventory)
              </span>
            </div>

            {/* Color Variant */}
            <div className="mt-6 pt-6 border-t border-[#E4DFD3]">
              <p className="text-xs tracking-[0.14em] uppercase text-[#6E6A63]">
                Color: <span className="text-[#171717]">{selectedColor}</span>
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                {product.colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-label={`Select color ${c.name}`}
                      title={c.name}
                      className={`h-7 w-7 rounded-full border p-0.5 flex items-center justify-center transition-colors cursor-pointer ${
                        active ? 'border-[#171717]' : 'border-[#D5CFC2] hover:border-[#6E6A63]'
                      }`}
                    >
                      <span
                        className="h-full w-full rounded-full border border-[#171717]/10"
                        style={{ backgroundColor: c.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs tracking-[0.14em] uppercase text-[#6E6A63]">
                  Size
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs underline underline-offset-4 text-[#6E6A63] hover:text-[#171717] cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Size Guide</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[54px] px-4 py-2.5 text-xs tracking-[0.1em] uppercase border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#171717] text-[#F7F5F0] border-[#171717]'
                          : 'bg-transparent text-[#171717] border-[#D5CFC2] hover:border-[#171717]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Bag + Save */}
            <div className="mt-8 flex flex-wrap sm:flex-nowrap gap-3">
              <div className="inline-flex items-center border border-[#D5CFC2] bg-[#F7F5F0]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-4 text-[#6E6A63] hover:text-[#171717] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <span className="px-3 text-xs tabular-nums text-[#171717]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stockQuantity, q + 1))
                  }
                  aria-label="Increase quantity"
                  className="px-3.5 py-4 text-[#6E6A63] hover:text-[#171717] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#171717] hover:bg-[#4A4E3B] text-[#F7F5F0] py-4 px-6 text-xs tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.75} />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleSaved(product.id)}
                aria-label={isSaved ? 'Remove from saved pieces' : 'Save piece'}
                className={`px-4 border transition-colors cursor-pointer ${
                  isSaved
                    ? 'border-[#171717] bg-[#EFECE4] text-[#171717]'
                    : 'border-[#D5CFC2] text-[#171717] hover:border-[#171717]'
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  fill={isSaved ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            {/* Description */}
            <p className="mt-8 text-sm text-[#6E6A63] leading-relaxed">
              {product.description}
            </p>

            {/* Accordions */}
            <div className="mt-8 border-t border-[#E4DFD3] divide-y divide-[#E4DFD3]">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'details' ? null : 'details')
                  }
                  className="w-full py-4 flex items-center justify-between text-xs tracking-[0.15em] uppercase text-[#171717] cursor-pointer"
                >
                  <span>Construction & Details</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'details' ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                {openAccordion === 'details' && (
                  <ul className="pb-5 space-y-2 text-sm text-[#6E6A63]">
                    {product.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <span className="text-[#8B7355] mt-1.5 h-1 w-1 rounded-full bg-current shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
                  className="w-full py-4 flex items-center justify-between text-xs tracking-[0.15em] uppercase text-[#171717] cursor-pointer"
                >
                  <span>Materials & Care</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'care' ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                {openAccordion === 'care' && (
                  <p className="pb-5 text-sm text-[#6E6A63] leading-relaxed">
                    {product.fabricAndCare}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')
                  }
                  className="w-full py-4 flex items-center justify-between text-xs tracking-[0.15em] uppercase text-[#171717] cursor-pointer"
                >
                  <span>Shipping & Returns</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <p className="pb-5 text-sm text-[#6E6A63] leading-relaxed">
                    Complimentary express courier shipping on all orders above $150.
                    Unworn items may be returned within 30 days in original archival
                    packaging.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Client Reviews (rendered only when backed by real review records) */}
      {product.reviews && product.reviews.length > 0 && (
        <section
          id="client-reviews"
          className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-16 border-t border-[#E4DFD3]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
                Verified Client Feedback
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#171717]">
                Client Reviews ({product.reviews.length})
              </h2>
            </div>
            <p className="text-sm text-[#6E6A63]">
              Average rating: <span className="text-[#171717] font-medium">{averageRating} / 5.0</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.reviews.map((rev) => (
              <div key={rev.id} className="border border-[#E4DFD3] bg-[#EFECE4]/50 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#8B7355] text-[#8B7355]"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#969087]">{rev.date}</span>
                </div>
                <p className="mt-4 text-sm text-[#171717] leading-relaxed">
                  “{rev.comment}”
                </p>
                <p className="mt-4 text-xs tracking-[0.12em] uppercase text-[#6E6A63]">
                  {rev.author} · {rev.location}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Pieces */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 border-t border-[#E4DFD3] mt-6">
        <div className="mb-10">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
            Complete the Wardrobe
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-[#171717]">
            Related Pieces
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item, idx) => (
            <ProductCard key={item.id} product={item} index={idx} />
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizeGuideOpen(false)}
              className="fixed inset-0 bg-[#171717]/40"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              role="dialog"
              aria-modal="true"
              aria-label="Size Guide"
              className="relative z-10 w-full max-w-lg bg-[#F7F5F0] border border-[#E4DFD3] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#E4DFD3] pb-4">
                <h3 className="font-serif text-2xl text-[#171717]">
                  NOIRÉ Fit & Measurements
                </h3>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  aria-label="Close size guide"
                  className="p-1 text-[#171717] hover:text-[#4A4E3B] cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
              <p className="mt-4 text-xs text-[#6E6A63] leading-relaxed">
                Apparel silhouettes are designed with generous Parisian ease. Footwear uses
                standard EU sizing. Take your normal size for our signature drape.
              </p>
              <table className="mt-5 w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#E4DFD3] text-[#6E6A63] uppercase tracking-[0.12em]">
                    <th className="py-2.5 font-normal">Size</th>
                    <th className="py-2.5 font-normal">Chest (cm)</th>
                    <th className="py-2.5 font-normal">Waist (cm)</th>
                    <th className="py-2.5 font-normal">EU / US</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4DFD3] text-[#171717]">
                  <tr>
                    <td className="py-2.5">XS</td>
                    <td className="py-2.5">82–86</td>
                    <td className="py-2.5">64–68</td>
                    <td className="py-2.5">34 / 2</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">S</td>
                    <td className="py-2.5">87–91</td>
                    <td className="py-2.5">69–73</td>
                    <td className="py-2.5">36 / 4</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">M</td>
                    <td className="py-2.5">92–96</td>
                    <td className="py-2.5">74–78</td>
                    <td className="py-2.5">38 / 6</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">L</td>
                    <td className="py-2.5">97–102</td>
                    <td className="py-2.5">79–84</td>
                    <td className="py-2.5">40 / 8–10</td>
                  </tr>
                </tbody>
              </table>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
