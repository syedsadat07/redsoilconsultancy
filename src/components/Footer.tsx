import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CITIES } from '../data/mockData';
import { BrandLockup } from './BrandMark';

export const Footer: React.FC = () => {
  const { openContact, openAuthModal, selectedCitySlug } = useApp();
  const topCities = CITIES.slice(0, 12);

  return (
    <footer className="bg-[#F4F4F2] border-t border-[#EAE8E3] text-[#3D3A36] no-print">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-10 lg:px-14 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* ABOUT US */}
          <div className="lg:col-span-4">
            <div className="mb-4">
              <BrandLockup />
            </div>
            <div className="font-mono-label text-[10.5px] uppercase tracking-[0.15em] text-[#78716C] mb-2">
              ABOUT US
            </div>
            <h3 className="font-display text-[17px] font-bold text-[#161616] leading-snug">
              India&apos;s AI marketplace{' '}
              <br />
              for interior design.
            </h3>
            <p className="text-[12.5px] leading-relaxed text-[#6E6A64] mt-3.5">
              Red Soil Consultancy is where homeowners find, compare, and book their interior
              designer. Show your flat once. A Red Soil Consultancy executive visits and captures
              your requirement, budget and style. Designers send itemized quotes and design
              references on one standardized brief. You compare side by side, meet only your
              shortlist, and book. Free tools protect you throughout: raw-material checks and a
              free property scan before and after the work.
            </p>
          </div>

          {/* HOMEOWNERS */}
          <div className="lg:col-span-2">
            <div className="font-mono-label text-[10.5px] uppercase tracking-[0.15em] text-[#78716C] mb-4">
              HOMEOWNERS
            </div>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link to="/how-it-works" className="hover:text-[#161616] transition-colors">
                  How booking works
                </Link>
              </li>
              <li>
                <Link to="/ai-interior-design" className="hover:text-[#161616] transition-colors">
                  AI design &amp; estimate
                </Link>
              </li>
              <li>
                <Link to="/form/compare-quotes" className="hover:text-[#161616] transition-colors">
                  Compare quotations
                </Link>
              </li>
              <li>
                <Link to="/interior-cost-index" className="hover:text-[#161616] transition-colors">
                  Interior cost calculator
                </Link>
              </li>
              <li>
                <Link to="/design-ideas" className="hover:text-[#161616] transition-colors">
                  Real AI-designed homes
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#161616] transition-colors">
                  Free property scan
                </Link>
              </li>
            </ul>
          </div>

          {/* DESIGNERS */}
          <div className="lg:col-span-2">
            <div className="font-mono-label text-[10.5px] uppercase tracking-[0.15em] text-[#78716C] mb-4">
              DESIGNERS
            </div>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link to="/guide/designer-leads" className="hover:text-[#161616] transition-colors">
                  Get matched to leads
                </Link>
              </li>
              <li>
                <Link to="/guide/ai-quotes" className="hover:text-[#161616] transition-colors">
                  AI quotes &amp; BOQ
                </Link>
              </li>
              <li>
                <Link to="/guide/studio-workspace" className="hover:text-[#161616] transition-colors">
                  Studio workspace
                </Link>
              </li>
              <li>
                <Link to="/guide/designer-milestones" className="hover:text-[#161616] transition-colors">
                  Milestone tracking
                </Link>
              </li>
              <li>
                <Link to="/guide/designer-quality" className="hover:text-[#161616] transition-colors">
                  QC-backed delivery
                </Link>
              </li>
            </ul>
          </div>

          {/* DESIGNERS BY CITY */}
          <div className="lg:col-span-2">
            <div className="font-mono-label text-[10.5px] uppercase tracking-[0.15em] text-[#78716C] mb-4">
              DESIGNERS BY CITY
            </div>
            <ul className="space-y-2 text-[13px]">
              {topCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    to={`/designers/${city.slug}`}
                    className="hover:text-[#161616] transition-colors leading-snug"
                  >
                    Interior Designers in {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div className="lg:col-span-2">
            <div className="font-mono-label text-[10.5px] uppercase tracking-[0.15em] text-[#78716C] mb-4">
              COMPANY
            </div>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link
                  to={`/designers/${selectedCitySlug}`}
                  className="hover:text-[#161616] transition-colors"
                >
                  Browse designers
                </Link>
              </li>
              <li>
                <Link to="/design-ideas" className="hover:text-[#161616] transition-colors">
                  Interior design blog
                </Link>
              </li>
              <li>
                <Link to="/designer/register" className="hover:text-[#161616] transition-colors">
                  List your studio
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openAuthModal('Sign in to your studio or homeowner account', 'login')}
                  className="hover:text-[#161616] transition-colors text-left cursor-pointer"
                >
                  Designer login
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openContact}
                  className="hover:text-[#161616] transition-colors text-left cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <Link to="/legal#privacy" className="hover:text-[#161616]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/legal#grievance" className="hover:text-[#161616]">
                  Grievance Officer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-[#E2DFD9] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-[#78716C]">
          <span>© 2026 Red Soil Consultancy</span>
          <span>·</span>
          <button
            type="button"
            onClick={openContact}
            className="text-[#C8543A] font-medium hover:underline cursor-pointer"
          >
            Contact us
          </button>
          <span>·</span>
          <span>8th floor, Groovy Optiva, Sector 68, Noida</span>
        </div>
      </div>
    </footer>
  );
};
