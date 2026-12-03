import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartPage() {
  const {
    items,
    orderNote,
    setOrderNote,
    subtotal,
    freeShippingThreshold,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingFee = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : 18;

  return (
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
      <div className="border-b border-[#E4DFD3] pb-8">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
          Your Selection
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-normal text-[#171717]">
          Shopping Bag
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="py-24 text-center">
          <ShoppingBag className="w-9 h-9 text-[#969087] mx-auto mb-4" strokeWidth={1.25} />
          <h2 className="font-serif text-3xl text-[#171717]">Your shopping bag is empty</h2>
          <p className="mt-2.5 text-sm text-[#6E6A63] max-w-md mx-auto">
            Browse our latest coats, knitwear, leather bags, and home objects to begin
            curating your parcel.
          </p>
          <Link
            to="/collections"
            className="mt-8 inline-flex items-center gap-2 bg-[#171717] text-[#F7F5F0] px-7 py-3.5 text-xs tracking-[0.16em] uppercase hover:bg-[#4A4E3B] transition-colors"
          >
            <span>Explore Collections</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Items Column */}
          <div className="lg:col-span-8">
            <div className="mb-6 p-4 bg-[#EFECE4] border border-[#E4DFD3] text-xs text-[#171717]">
              {remainingForFreeShipping === 0
                ? 'Your parcel qualifies for complimentary tracked express courier shipping.'
                : `Add $${remainingForFreeShipping.toLocaleString()} more to unlock complimentary shipping above $${freeShippingThreshold}.`}
            </div>

            <ul className="divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
              {items.map((item) => {
                const displayColor = item.color || item.product.color;
                return (
                <li
                  key={`${item.product.id}-${item.size}-${displayColor}`}
                  className="py-6 flex gap-5 sm:gap-7"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="w-24 sm:w-28 aspect-[3/4] bg-[#EFECE4] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.product.slug}`}
                          className="font-serif text-xl sm:text-2xl text-[#171717] hover:text-[#4A4E3B] transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1 text-xs text-[#6E6A63]">
                          {displayColor} · Size {item.size}
                        </p>
                      </div>
                      <span className="text-base text-[#171717] tabular-nums">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#D5CFC2]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.quantity - 1, displayColor)
                          }
                          aria-label="Decrease quantity"
                          className="p-2 text-[#6E6A63] hover:text-[#171717] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                        <span className="px-4 text-xs tabular-nums text-[#171717]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.quantity + 1, displayColor)
                          }
                          aria-label="Increase quantity"
                          className="p-2 text-[#6E6A63] hover:text-[#171717] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.size, displayColor)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#6E6A63] hover:text-[#171717] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              );
              })}
            </ul>

            <div className="mt-6 flex items-center justify-between">
              <Link
                to="/collections"
                className="text-xs tracking-[0.14em] uppercase text-[#171717] underline underline-offset-4 hover:text-[#4A4E3B]"
              >
                Continue Exploring
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs tracking-[0.14em] uppercase text-[#6E6A63] hover:text-[#171717] cursor-pointer"
              >
                Clear Bag
              </button>
            </div>
          </div>

          {/* Summary Column */}
          <aside className="lg:col-span-4 bg-[#EFECE4] border border-[#E4DFD3] p-6 sm:p-8 lg:sticky lg:top-28">
            <h2 className="font-serif text-2xl text-[#171717] pb-4 border-b border-[#D5CFC2]">
              Order Summary
            </h2>

            <div className="mt-5">
              <label
                htmlFor="cart-order-note"
                className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2"
              >
                Atelier Packaging Note
              </label>
              <textarea
                id="cart-order-note"
                rows={2}
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="Optional gift note or tailoring request..."
                className="w-full bg-[#F7F5F0] border border-[#D5CFC2] px-3 py-2 text-xs text-[#171717] placeholder:text-[#969087] focus:outline-none focus:border-[#171717]"
              />
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between text-[#6E6A63]">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#6E6A63]">
                <span>Estimated Shipping</span>
                <span>{shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}</span>
              </div>
              <div className="flex justify-between text-base text-[#171717] pt-3 border-t border-[#D5CFC2]">
                <span>Estimated Total</span>
                <span className="tabular-nums">
                  ${(subtotal + shippingFee).toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCheckoutNotice((v) => !v)}
              className="mt-6 w-full bg-[#171717] text-[#F7F5F0] py-3.5 text-xs tracking-[0.18em] uppercase hover:bg-[#4A4E3B] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>

            {checkoutNotice && (
              <div className="mt-4 p-4 bg-[#F7F5F0] border border-[#D5CFC2] text-xs text-[#171717]">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#4A4E3B] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="font-medium">Payment Gateway Not Connected</p>
                    <p className="mt-1 text-[#6E6A63] leading-relaxed">
                      This preview storefront does not process live card payments. Your bag
                      summary is preserved locally; for bespoke inquiries, visit{' '}
                      <Link to="/care#contact" className="underline text-[#171717]">
                        Client Concierge
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            )}

            <p className="mt-5 text-[11px] text-[#6E6A63] leading-relaxed">
              Every order is prepared in unbleached archival linen wrap with 30-day
              complimentary size exchanges.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}

