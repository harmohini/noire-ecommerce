import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  BESTSELLERS,
  CATEGORIES,
  CLIENT_PERSPECTIVES,
  NEW_ARRIVALS,
  RECOMMENDED_PRODUCTS,
  TRENDING_PRODUCTS,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';

export function HomePage() {
  const topCategories = CATEGORIES.slice(0, 2);
  const secondaryCategories = CATEGORIES.slice(2, 6);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative w-full min-h-[80vh] lg:min-h-[88vh] flex items-end overflow-hidden bg-[#EFECE4]">
        <motion.img
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          src="/images/hero-editorial.jpg"
          alt="NOIRÉ Autumn Collection — Model in architectural camel-taupe wool coat"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/70 via-[#171717]/20 to-transparent"
        />

        <div className="relative z-10 w-full mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 lg:pb-24 pt-32">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl text-[#F7F5F0]"
            >
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#F7F5F0]/80 mb-4">
                Collection 04 · 50 Curated Archive Pieces
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-normal leading-[1.03] tracking-[-0.015em]">
                A quieter kind of luxury.
              </h1>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#F7F5F0]/90 font-light max-w-md leading-relaxed">
                Thoughtfully selected essentials for everyday living.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-2.5 bg-[#F7F5F0] text-[#171717] hover:bg-[#EFECE4] px-7 py-3.5 text-xs tracking-[0.16em] uppercase transition-colors duration-200"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/story"
                  className="inline-flex items-center gap-2 border border-[#F7F5F0]/75 text-[#F7F5F0] hover:bg-[#F7F5F0]/10 px-7 py-3.5 text-xs tracking-[0.16em] uppercase transition-colors duration-200"
                >
                  <span>Discover Our Story</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="hidden lg:block text-right text-[#F7F5F0]/80"
            >
              <p className="text-[10px] tracking-[0.22em] uppercase">
                Paris · Biella · Tokyo
              </p>
              <p className="mt-1 font-serif italic text-lg text-[#F7F5F0]">
                Small-batch tailoring & objects
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections (All 6 Departments) */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
              Six Departments
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#171717]">
              Featured Collections
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#171717] hover:text-[#4A4E3B] transition-colors"
          >
            <span>View Full 50-Piece Archive</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Top Row: Two Featured Pillar Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {topCategories.map((category, idx) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to={`/collections/${category.slug}`} className="group block">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE4]">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between border-b border-[#E4DFD3] pb-3.5">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#8B7355]">
                      {category.subtitle} · {category.count} Pieces
                    </span>
                    <h3 className="mt-1 font-serif text-3xl font-normal text-[#171717] group-hover:text-[#4A4E3B] transition-colors">
                      {category.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs tracking-[0.15em] uppercase text-[#6E6A63] group-hover:text-[#171717] transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Second Row: Footwear, Accessories, Home & Lifestyle, Jewellery */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {secondaryCategories.map((category, idx) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link to={`/collections/${category.slug}`} className="group block">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#EFECE4]">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3.5 flex items-baseline justify-between border-b border-[#E4DFD3] pb-3">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#171717] group-hover:text-[#4A4E3B] transition-colors">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6E6A63]">
                      {category.count} Pieces
                    </p>
                  </div>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#6E6A63] group-hover:text-[#171717] transition-transform duration-300 group-hover:translate-x-0.5 shrink-0"
                    strokeWidth={1.5}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Bestsellers */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#E4DFD3]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
              Signature Pieces
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#171717]">
              Bestsellers
            </h2>
          </div>
          <Link
            to="/collections/bestsellers"
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#171717] hover:text-[#4A4E3B] transition-colors"
          >
            <span>Shop All Bestsellers</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {BESTSELLERS.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* 4. Editorial Promotional Banner */}
      <section className="bg-[#22231E] text-[#F7F5F0]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9BCA6]">
                Seasonal Edit · Autumn / Winter
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-normal leading-[1.08]">
                Goodyear-welted footwear & sculpted silver.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#F7F5F0]/75 leading-relaxed">
                From unlined reverse-calf suede loafers to hand-cast bronze and 18k gold
                vermeil—every piece is produced in small batches to age alongside your
                wardrobe.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/collections/footwear"
                  className="inline-flex items-center gap-2.5 bg-[#F7F5F0] text-[#171717] hover:bg-[#EFECE4] px-7 py-3.5 text-xs tracking-[0.16em] uppercase transition-colors"
                >
                  <span>Shop Footwear</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/collections/jewellery"
                  className="inline-flex items-center gap-2 border border-[#F7F5F0]/40 text-[#F7F5F0] hover:border-[#F7F5F0] px-6 py-3.5 text-xs tracking-[0.16em] uppercase transition-colors"
                >
                  <span>Shop Jewellery</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
              <Link
                to="/product/espresso-suede-tassel-loafer"
                className="group block overflow-hidden bg-[#2D2E28]"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/catalog/f_loafer_alden.jpg"
                    alt="Espresso Suede Tassel Loafer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </Link>
              <Link
                to="/product/hammered-vermeil-signet-band"
                className="group block overflow-hidden bg-[#2D2E28] mt-6 sm:mt-10"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/catalog/r_gold_jewelry.jpg"
                    alt="Hammered Vermeil Band Ring"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. New Arrivals (Distinct products from Bestsellers) */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
              Latest Release
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#171717]">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/collections/new-arrivals"
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#171717] hover:text-[#4A4E3B] transition-colors"
          >
            <span>Explore New Arrivals</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {NEW_ARRIVALS.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* 6. Trending Products (Distinct products) */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#E4DFD3]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
              In Demand
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#171717]">
              Trending Pieces
            </h2>
          </div>
          <Link
            to="/collections/trending"
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#171717] hover:text-[#4A4E3B] transition-colors"
          >
            <span>View All Trending</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {TRENDING_PRODUCTS.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* 7. Brand Story Section */}
      <section className="bg-[#EFECE4] border-y border-[#E4DFD3]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E4DFD3]">
                <img
                  src="/images/campaign-editorial.jpg"
                  alt="NOIRÉ Atelier — Tailored olive coat and ivory silk on blackened steel rack"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 lg:pl-4"
            >
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
                Brand Story
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#171717] leading-[1.08]">
                Less, but better.
              </h2>
              <p className="mt-6 text-sm sm:text-base text-[#6E6A63] leading-relaxed">
                Born between a quiet tailoring studio in Paris and family-owned textile mills
                in Biella, NOIRÉ rejects the noise of seasonal turnover. Every silhouette is
                refined over months—pared down to honest seams, natural fibers, and tactile
                finishes that deepen with age.
              </p>

              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#D5CFC2] pt-6">
                <div>
                  <dt className="text-[10px] tracking-[0.16em] uppercase text-[#8B7355]">
                    Origin
                  </dt>
                  <dd className="mt-1 text-xs text-[#171717]">Italy, Peru & Japan</dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.16em] uppercase text-[#8B7355]">
                    Materials
                  </dt>
                  <dd className="mt-1 text-xs text-[#171717]">100% Natural Fiber</dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.16em] uppercase text-[#8B7355]">
                    Care
                  </dt>
                  <dd className="mt-1 text-xs text-[#171717]">Lifetime Mending</dd>
                </div>
              </dl>

              <Link
                to="/story"
                className="mt-8 inline-flex items-center gap-2.5 border-b border-[#171717] pb-1.5 text-xs tracking-[0.16em] uppercase text-[#171717] hover:text-[#4A4E3B] hover:border-[#4A4E3B] transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. Recommended Products (Distinct products) */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
              Curator’s Selection
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#171717]">
              Recommended For You
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#171717] hover:text-[#4A4E3B] transition-colors"
          >
            <span>Browse Full Archive</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {RECOMMENDED_PRODUCTS.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* 9. Client Perspectives (Testimonials) */}
      <section className="bg-[#EFECE4]/60 border-t border-[#E4DFD3]">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="max-w-xl mb-12 sm:mb-16">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A63]">
              Client Notes
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#171717]">
              Worn & lived in
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {CLIENT_PERSPECTIVES.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="flex flex-col justify-between border-t border-[#171717]/20 pt-6"
              >
                <p className="font-serif text-xl sm:text-[22px] leading-[1.45] text-[#171717]">
                  “{item.quote}”
                </p>
                <footer className="mt-8 flex items-end justify-between gap-4">
                  <div>
                    <cite className="not-italic block text-xs tracking-[0.14em] uppercase text-[#171717]">
                      {item.author}
                    </cite>
                    <span className="mt-0.5 block text-xs text-[#6E6A63]">
                      {item.location}
                    </span>
                  </div>
                  <Link
                    to={`/product/${item.productSlug}`}
                    className="text-[11px] tracking-[0.12em] uppercase text-[#4A4E3B] hover:text-[#171717] underline underline-offset-4 shrink-0"
                  >
                    {item.productName}
                  </Link>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Newsletter Subscription */}
      <NewsletterSection />
    </div>
  );
}
