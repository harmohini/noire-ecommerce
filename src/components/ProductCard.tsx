import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, openBag, savedIds, toggleSaved } = useCart();
  const [addedSize, setAddedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(product.color);
  const isSaved = savedIds.includes(product.id);
  const hasMultipleSizes = product.sizes.length > 1;
  const quickSizes = product.sizes.slice(0, 4);

  const reviewCount = product.reviews?.length || 0;
  const averageRating =
    reviewCount > 0
      ? (
          product.reviews!.reduce((sum, r) => sum + r.rating, 0) / reviewCount
        ).toFixed(1)
      : null;

  const handleQuickAdd = (e: React.MouseEvent, chosenSize?: string) => {
    e.preventDefault();
    e.stopPropagation();
    const sizeToAdd =
      chosenSize || (product.sizes.includes('M') ? 'M' : product.sizes[0] || 'One Size');
    addToCart(product, sizeToAdd, 1, selectedColor);
    setAddedSize(sizeToAdd);
    openBag();
    window.setTimeout(() => setAddedSize(null), 1800);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(product.id);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[3/4] w-full overflow-hidden bg-[#EFECE4]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.03] ${
            product.hoverImage ? 'group-hover:opacity-0' : ''
          }`}
        />

        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-[1.03]"
          />
        )}

        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase ${
              product.badge === 'Seasonal Archive'
                ? 'bg-[#4A4E3B] text-[#F7F5F0]'
                : 'bg-[#F7F5F0]/95 text-[#171717] border border-[#171717]/10'
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`absolute top-3 right-3 p-2 transition-all duration-200 cursor-pointer ${
            isSaved
              ? 'bg-[#F7F5F0]/95 text-[#171717] opacity-100'
              : 'bg-[#F7F5F0]/85 text-[#6E6A63] hover:text-[#171717] sm:opacity-0 group-hover:opacity-100 focus:opacity-100'
          }`}
        >
          <Heart
            className="w-3.5 h-3.5"
            strokeWidth={1.5}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>

        {/* Bottom Quick-Add Bar */}
        <div className="absolute inset-x-3 bottom-3 sm:opacity-0 sm:translate-y-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0">
          {addedSize ? (
            <div className="w-full bg-[#171717] text-[#F7F5F0] py-2.5 px-3 text-[11px] tracking-[0.14em] uppercase flex items-center justify-center gap-1.5">
              <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Added ({addedSize})</span>
            </div>
          ) : hasMultipleSizes ? (
            <div className="hidden sm:flex items-center justify-between bg-[#F7F5F0]/95 border border-[#171717]/12 px-2.5 py-1.5">
              <span className="text-[10px] tracking-[0.14em] uppercase text-[#6E6A63] pl-1">
                Quick Add
              </span>
              <div className="flex items-center gap-1">
                {quickSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => handleQuickAdd(e, size)}
                    aria-label={`Quick add ${product.name} size ${size}`}
                    className="px-2 py-1 text-[10px] tracking-[0.1em] uppercase text-[#171717] hover:bg-[#171717] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {!addedSize && (
            <button
              type="button"
              onClick={(e) => handleQuickAdd(e)}
              aria-label={`Quick add ${product.name} to bag`}
              className={`${
                hasMultipleSizes ? 'sm:hidden flex' : 'flex'
              } w-full items-center justify-center gap-1.5 bg-[#F7F5F0]/95 hover:bg-[#171717] text-[#171717] hover:text-[#F7F5F0] border border-[#171717]/15 py-2.5 px-3.5 text-[11px] tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer`}
            >
              <Plus className="w-3 h-3" strokeWidth={1.75} />
              <span>Quick Add</span>
            </button>
          )}
        </div>
      </Link>

      <div className="mt-3.5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link
            to={`/product/${product.slug}`}
            className="block text-sm font-normal text-[#171717] hover:text-[#4A4E3B] transition-colors truncate"
          >
            {product.name}
          </Link>

          <div className="mt-1.5 flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {product.colors.slice(0, 3).map((c) => {
                const isSelected = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedColor(c.name);
                    }}
                    title={c.name}
                    aria-label={`Select color ${c.name}`}
                    className={`h-2.5 w-2.5 rounded-full border transition-transform cursor-pointer ${
                      isSelected
                        ? 'border-[#171717] scale-110'
                        : 'border-[#171717]/20 hover:scale-110'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                );
              })}
            </div>
            <p className="text-xs text-[#6E6A63] truncate">{selectedColor}</p>
          </div>

          {averageRating && (
            <div className="mt-1 flex items-center gap-1 text-[11px] text-[#6E6A63]">
              <Star className="w-2.5 h-2.5 fill-[#8B7355] text-[#8B7355]" />
              <span>{averageRating}</span>
              <span>({reviewCount})</span>
            </div>
          )}
        </div>

        <div className="text-right shrink-0">
          <span className="text-sm font-normal text-[#171717] tabular-nums">
            ${product.price.toLocaleString()}
          </span>
          {product.compareAtPrice && (
            <span className="block text-[11px] text-[#969087] line-through tabular-nums">
              ${product.compareAtPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
