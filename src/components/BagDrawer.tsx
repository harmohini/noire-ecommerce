import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export function BagDrawer() {
  const {
    items,
    orderNote,
    setOrderNote,
    isBagOpen,
    closeBag,
    subtotal,
    freeShippingThreshold,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const [checkoutPreviewOpen, setCheckoutPreviewOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isBagOpen) {
        closeBag();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBagOpen, closeBag]);

  useEffect(() => {
    if (!isBagOpen) {
      setCheckoutPreviewOpen(false);
    }
  }, [isBagOpen]);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const shippingFee = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : 18;

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeBag}
            className="fixed inset-0 bg-[#171717]/35"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#F7F5F0] border-l border-[#E4DFD3] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E4DFD3]">
              <h2 className="font-serif text-2xl font-normal text-[#171717]">
                Shopping Bag
              </h2>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close shopping bag"
                className="p-1.5 text-[#171717] hover:text-[#4A4E3B] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Complimentary Shipping Meter */}
            <div className="px-6 py-3.5 bg-[#EFECE4] border-b border-[#E4DFD3]">
              <p className="text-xs text-[#171717]">
                {remainingForFreeShipping === 0 && subtotal > 0 ? (
                  'Your order qualifies for complimentary express shipping.'
                ) : (
                  <>
                    Add{' '}
                    <span className="font-medium">
                      ${remainingForFreeShipping.toLocaleString()}
                    </span>{' '}
                    more for complimentary shipping.
                  </>
                )}
              </p>
              <div className="mt-2 h-1 w-full bg-[#E4DFD3] overflow-hidden">
                <div
                  className="h-full bg-[#4A4E3B] transition-all duration-500"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-8 h-8 text-[#969087] mb-4" strokeWidth={1.25} />
                  <p className="font-serif text-2xl text-[#171717]">Your bag is empty</p>
                  <p className="mt-2 text-sm text-[#6E6A63] max-w-xs">
                    Explore our timeless outerwear, fine knitwear, leather bags, and home
                    objects.
                  </p>
                  <Link
                    to="/collections/bestsellers"
                    onClick={closeBag}
                    className="mt-7 inline-block border border-[#171717] px-6 py-3 text-xs tracking-[0.16em] uppercase text-[#171717] hover:bg-[#171717] hover:text-[#F7F5F0] transition-colors"
                  >
                    Shop Bestsellers
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-[#E4DFD3]">
                    <AnimatePresence initial={false}>
                      {items.map((item) => {
                        const displayColor = item.color || item.product.color;
                        return (
                          <motion.li
                            key={`${item.product.id}-${item.size}-${displayColor}`}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                            transition={{ duration: 0.2 }}
                            className="py-5 first:pt-0 flex gap-4"
                          >
                            <Link
                              to={`/product/${item.product.slug}`}
                              onClick={closeBag}
                              className="w-20 aspect-[3/4] bg-[#EFECE4] shrink-0 overflow-hidden"
                            >
                              <img
                                src={item.product.image}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            </Link>

                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <Link
                                    to={`/product/${item.product.slug}`}
                                    onClick={closeBag}
                                    className="text-sm text-[#171717] hover:text-[#4A4E3B] truncate"
                                  >
                                    {item.product.name}
                                  </Link>
                                  <span className="text-sm text-[#171717] shrink-0 tabular-nums">
                                    ${(item.product.price * item.quantity).toLocaleString()}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-xs text-[#6E6A63]">
                                  {displayColor} · Size {item.size}
                                </p>
                              </div>

                              <div className="mt-3 flex items-center justify-between">
                                <div className="inline-flex items-center border border-[#D5CFC2]">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(
                                        item.product.id,
                                        item.size,
                                        item.quantity - 1,
                                        displayColor
                                      )
                                    }
                                    aria-label="Decrease quantity"
                                    className="p-1.5 text-[#6E6A63] hover:text-[#171717] cursor-pointer"
                                  >
                                    <Minus className="w-3 h-3" strokeWidth={1.5} />
                                  </button>
                                  <span className="px-3 text-xs tabular-nums text-[#171717]">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(
                                        item.product.id,
                                        item.size,
                                        item.quantity + 1,
                                        displayColor
                                      )
                                    }
                                    aria-label="Increase quantity"
                                    className="p-1.5 text-[#6E6A63] hover:text-[#171717] cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" strokeWidth={1.5} />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    removeFromCart(item.product.id, item.size, displayColor)
                                  }
                                  aria-label={`Remove ${item.product.name}`}
                                  className="inline-flex items-center gap-1 text-xs text-[#6E6A63] hover:text-[#171717] transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                  <span>Remove</span>
                                </button>
                              </div>
                            </div>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>

                  {/* Order / Gift Note */}
                  <div className="pt-4 border-t border-[#E4DFD3]">
                    <label
                      htmlFor="drawer-order-note"
                      className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2"
                    >
                      Atelier Note or Gift Message
                    </label>
                    <input
                      id="drawer-order-note"
                      type="text"
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                      placeholder="Optional note for archival linen packaging..."
                      className="w-full bg-transparent border border-[#D5CFC2] px-3 py-2 text-xs text-[#171717] placeholder:text-[#969087] focus:outline-none focus:border-[#171717]"
                    />
                  </div>

                  {/* Honest Checkout Notice */}
                  {checkoutPreviewOpen && (
                    <div className="p-4 bg-[#EFECE4] border border-[#D5CFC2] text-xs text-[#171717] space-y-2">
                      <div className="flex items-start gap-2">
                        <Info className="w-4 h-4 text-[#4A4E3B] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <div>
                          <p className="font-medium">Storefront Preview</p>
                          <p className="mt-1 text-[#6E6A63] leading-relaxed">
                            No payment gateway is connected to this storefront demo, so no
                            charge has been processed. Your bag items remain saved locally, or
                            you may review the full summary on the Shopping Bag page.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#E4DFD3] px-6 py-6 bg-[#F7F5F0]">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#6E6A63]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#6E6A63]">
                    <span>Shipping</span>
                    <span>{shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}</span>
                  </div>
                  <div className="flex justify-between text-base text-[#171717] pt-2 border-t border-[#E4DFD3]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">
                      ${(subtotal + shippingFee).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCheckoutPreviewOpen((v) => !v)}
                    className="w-full bg-[#171717] text-[#F7F5F0] py-3.5 text-xs tracking-[0.18em] uppercase hover:bg-[#4A4E3B] transition-colors duration-200 cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                  <Link
                    to="/cart"
                    onClick={closeBag}
                    className="w-full inline-flex items-center justify-center gap-2 border border-[#D5CFC2] text-[#171717] py-3 text-xs tracking-[0.16em] uppercase hover:border-[#171717] transition-colors"
                  >
                    <span>View Full Bag</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
