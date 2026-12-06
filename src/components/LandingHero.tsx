import React, { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SmartImage } from './BrandMark';
import type { AudienceRole } from '../types/heybuddy';

const HERO_SLIDES = [
  {
    id: '01',
    label: 'Modern Minimal',
    subtitle: 'Warm oak, lime-wash walls & linen upholstery',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: '02',
    label: 'Heritage Warm',
    subtitle: 'Teak joinery, cane weaves & brass accents',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: '03',
    label: 'Mid-Century',
    subtitle: 'Walnut credenzas, fluted glass & terrazzo',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: '04',
    label: 'Quiet Maximalist',
    subtitle: 'Deep teal walls, tan leather & curated art',
    image:
      'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1000&q=85',
  },
];

interface LandingHeroProps {
  audience: AudienceRole;
  onChangeAudience: (role: AudienceRole) => void;
  onStartWizard: () => void;
  onBrowseDesigners: () => void;
  onOpenDesignerWorkspace: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  audience,
  onChangeAudience,
  onStartWizard,
  onBrowseDesigners,
  onOpenDesignerWorkspace,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const isHomeowner = audience === 'homeowner';

  const bullets = isHomeowner
    ? [
        'Book a free home visit, we capture everything',
        'Get matched to designers',
        'Get itemized quotes and designs from top designers',
        'Compare profiles and past work, book with confidence',
      ]
    : [
        'Skip the first visit, we do it for you',
        'Get complete briefs in your pipeline',
        'Generate itemized AI quotes in minutes',
        'Meet only serious homeowners',
      ];

  return (
    <section className="pt-8 pb-16 sm:pt-12 sm:pb-24 px-5 sm:px-10 lg:px-14 max-w-[1160px] mx-auto">
      {/* Top pill + audience segmented switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EAE8E3] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <span className="w-2 h-2 rounded-full bg-[#C8543A] hbv-pulse-dot" />
          <span className="text-[12px] font-medium text-[#57534E]">
            India&apos;s home interior platform
          </span>
        </div>

        <div
          className="inline-flex items-center p-1 rounded-full bg-[#EFEFED] border border-[#E5E2DC]"
          role="tablist"
          aria-label="Audience mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isHomeowner}
            onClick={() => onChangeAudience('homeowner')}
            className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium transition-all cursor-pointer ${
              isHomeowner
                ? 'bg-[#161616] text-white shadow-xs'
                : 'text-[#57534E] hover:text-[#161616]'
            }`}
          >
            I&apos;m a Homeowner
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isHomeowner}
            onClick={() => onChangeAudience('designer')}
            className={`px-4 py-1.5 rounded-full text-[12.5px] font-medium transition-all cursor-pointer ${
              !isHomeowner
                ? 'bg-[#161616] text-white shadow-xs'
                : 'text-[#57534E] hover:text-[#161616]'
            }`}
          >
            I&apos;m a Designer
          </button>
        </div>
      </div>

      {/* Main 2-col hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left copy */}
        <div className="lg:col-span-6 xl:col-span-7">
          <p className="text-[14.5px] text-[#6E6A64] mb-3.5">
            {isHomeowner
              ? 'Getting your home interiors done?'
              : 'Running an interior design studio?'}
          </p>

          {isHomeowner ? (
            <h1 className="font-display text-[34px] sm:text-[44px] xl:text-[50px] font-bold text-[#161616] leading-[1.08] tracking-[-0.03em]">
              We find designers who match your requirements.{' '}
              <span className="font-editorial-italic text-[#C8543A] font-normal block sm:inline text-[40px] sm:text-[50px] xl:text-[56px]">
                You just choose.
              </span>
            </h1>
          ) : (
            <h1 className="font-display text-[34px] sm:text-[44px] xl:text-[50px] font-bold text-[#161616] leading-[1.08] tracking-[-0.03em]">
              Win 3X more projects.{' '}
              <span className="font-editorial-italic text-[#C8543A] font-normal block sm:inline text-[40px] sm:text-[50px] xl:text-[56px]">
                Send 5X more quotes.
              </span>
            </h1>
          )}

          {/* Checkmark list */}
          <ul className="mt-7 space-y-3">
            {bullets.map((line) => (
              <li key={line} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full border border-[#F0D5CE] bg-[#FDF7F5] text-[#C8543A] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span className="text-[14.5px] sm:text-[15px] text-[#3D3A36] leading-snug">
                  {line}
                </span>
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {isHomeowner ? (
              <>
                <button
                  type="button"
                  onClick={onStartWizard}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#161616] hover:bg-[#2C2A27] text-white text-[14px] font-medium transition-colors cursor-pointer shadow-sm w-full sm:w-auto"
                >
                  <span>Try it, it&apos;s absolutely free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onBrowseDesigners}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#D6D1C9] bg-white hover:bg-[#FAF9F7] text-[#161616] text-[14px] font-medium transition-colors cursor-pointer w-full sm:w-auto"
                >
                  Browse designers
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onOpenDesignerWorkspace}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#161616] hover:bg-[#2C2A27] text-white text-[14px] font-medium transition-colors cursor-pointer shadow-sm w-full sm:w-auto"
                >
                  <span>List your studio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDesignerWorkspace}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#D6D1C9] bg-white hover:bg-[#FAF9F7] text-[#161616] text-[14px] font-medium transition-colors cursor-pointer w-full sm:w-auto"
                >
                  See the workspace
                </button>
              </>
            )}
          </div>

          {/* Micro-copy */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#78716C]">
            {isHomeowner ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
                  One free visit
                </span>
                <span>No card, no commitment</span>
                <span>+ AI-powered, free forever</span>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" />
                  Free to list
                </span>
                <span>One cockpit for your studio</span>
                <span>Your brand stays yours</span>
              </>
            )}
          </div>
        </div>

        {/* Right Hero Carousel Card */}
        <div className="lg:col-span-6 xl:col-span-5">
          <div className="relative rounded-[26px] overflow-hidden bg-[#ECE8E1] aspect-[4/4.6] max-h-[490px] w-full shadow-[0_20px_50px_-24px_rgba(22,22,22,0.28)] border border-[#E5E2DC]">
            <SmartImage
              key={currentSlide.id}
              src={currentSlide.image}
              alt={currentSlide.label}
              fallbackLabel={currentSlide.label}
              className="w-full h-full object-cover transition-all duration-700"
            />

            {/* Top slide indicator pill */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-black/5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8543A]" />
              <span className="font-mono-label text-[11px] font-medium text-[#161616]">
                {currentSlide.id} / 04
              </span>
            </div>

            {/* Bottom white overlay card */}
            <div className="absolute inset-x-3.5 bottom-3.5 rounded-[18px] bg-white/96 backdrop-blur-md px-5 py-4 shadow-lg border border-black/5 flex items-end justify-between gap-4">
              <div className="min-w-0">
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#C8543A] font-medium">
                  STYLE REFERENCE
                </div>
                <div className="font-display text-[19px] font-bold text-[#161616] mt-0.5 leading-snug truncate">
                  {currentSlide.label}
                </div>
                <div className="text-[11.5px] text-[#78716C] mt-0.5 hidden sm:block truncate">
                  {currentSlide.subtitle}
                </div>
              </div>

              {/* Dots */}
              <div className="flex items-center gap-1.5 pb-1 shrink-0">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`View ${slide.label}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIdx
                        ? 'w-5 bg-[#161616]'
                        : 'w-1.5 bg-[#D4CFC7] hover:bg-[#9A948C]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
