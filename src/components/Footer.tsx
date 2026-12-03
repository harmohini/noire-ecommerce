import { Link } from 'react-router-dom';
import { NewsletterForm } from './NewsletterSection';

export function Footer() {
  return (
    <footer className="bg-[#EFECE4] border-t border-[#E4DFD3] text-[#171717]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-3 pr-0 lg:pr-6">
            <Link
              to="/"
              className="font-serif text-2xl tracking-[0.26em] font-normal text-[#171717]"
            >
              NOIRÉ
            </Link>
            <p className="mt-4 text-sm text-[#6E6A63] leading-relaxed max-w-xs">
              Thoughtfully selected garments, leather goods, footwear, and everyday
              objects crafted with restraint in Italy, Peru, and Japan.
            </p>
            <p className="mt-6 text-[11px] tracking-[0.14em] uppercase text-[#969087]">
              Paris · Copenhagen · New York
            </p>
          </div>

          {/* Departments */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#6E6A63] font-medium">
              Departments
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link to="/collections/clothing" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Clothing
                </Link>
              </li>
              <li>
                <Link to="/collections/bags" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Bags
                </Link>
              </li>
              <li>
                <Link to="/collections/footwear" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Footwear
                </Link>
              </li>
              <li>
                <Link to="/collections/accessories" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/collections/home-lifestyle" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Home & Lifestyle
                </Link>
              </li>
              <li>
                <Link to="/collections/jewellery" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Jewellery
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#6E6A63] font-medium">
              Customer Care
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link to="/care#contact" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link to="/care#sizing" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Sizing & Fit Guide
                </Link>
              </li>
              <li>
                <Link to="/care#shipping" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link to="/care#repair" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Garment Care & Repair
                </Link>
              </li>
            </ul>
          </div>

          {/* About NOIRÉ */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#6E6A63] font-medium">
              About NOIRÉ
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link to="/story" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/story#craft" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Materials & Traceability
                </Link>
              </li>
              <li>
                <Link to="/collections" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Full Archive
                </Link>
              </li>
              <li>
                <Link to="/story#atelier" className="text-[#171717] hover:text-[#4A4E3B] transition-colors">
                  Atelier Appointments
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#6E6A63] font-medium">
              Newsletter
            </h3>
            <p className="mt-5 text-xs text-[#6E6A63] leading-relaxed">
              Seasonal lookbooks and private studio dispatches.
            </p>
            <div className="mt-3">
              <NewsletterForm compact />
            </div>

            <div className="mt-7 flex items-center gap-5 text-xs tracking-[0.12em] uppercase text-[#6E6A63]">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#171717] transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://www.pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#171717] transition-colors"
              >
                Pinterest
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-8 border-t border-[#E4DFD3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E6A63]">
          <p>© {new Date().getFullYear()} NOIRÉ Maison. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/care#privacy" className="hover:text-[#171717] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/care#terms" className="hover:text-[#171717] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
