import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SmartImage } from '../components/BrandMark';
import { LandingHero } from '../components/LandingHero';
import { WorkflowSections } from '../components/WorkflowSections';
import { useApp } from '../context/AppContext';
import { DESIGN_IDEAS } from '../data/mockData';

const FLOORPLAN_ROOMS = [
  { id: 'living', label: 'Living + Dining', area: '320 sq.ft', cost: '₹ 4,12,000' },
  { id: 'master', label: 'Master Bedroom', area: '185 sq.ft', cost: '₹ 2,68,000' },
  { id: 'kitchen', label: 'Modular Kitchen', area: '110 sq.ft', cost: '₹ 1,92,000' },
  { id: 'kids', label: "Kids' Bedroom", area: '145 sq.ft', cost: '₹ 1,84,000' },
];

export const HomePage: React.FC = () => {
  const { role, setRole, selectedCitySlug, openFreeVisit } = useApp();
  const navigate = useNavigate();
  const [selectedRoomId, setSelectedRoomId] = useState('living');

  const activePlanRoom =
    FLOORPLAN_ROOMS.find((r) => r.id === selectedRoomId) || FLOORPLAN_ROOMS[0];
  const isHomeowner = role === 'homeowner';

  return (
    <div>
      {/* Hero */}
      <LandingHero
        audience={role}
        onChangeAudience={setRole}
        onStartWizard={() => navigate('/ai-interior-design')}
        onBrowseDesigners={() => navigate(`/designers/${selectedCitySlug}`)}
        onOpenDesignerWorkspace={() => navigate('/guide/designer-leads')}
      />

      {/* 01-05 Homeowner / 01-04 Designer Visual Workflows */}
      <WorkflowSections
        audience={role}
        onBookVisit={openFreeVisit}
        onOpenEstimates={() => navigate('/ai-interior-design')}
        onBrowseDesigners={() => navigate(`/designers/${selectedCitySlug}`)}
        onOpenBookings={() => navigate('/how-it-works')}
        onOpenTools={() => navigate('/projects')}
        onOpenDesignerWorkspace={() => navigate('/guide/studio-workspace')}
      />

      {/* 05 · DESIGN IDEAS */}
      <section className="py-16 sm:py-24 px-5 sm:px-10 lg:px-14 max-w-[1160px] mx-auto border-t border-[#EAE8E3]">
        <div className="font-mono-label text-[11px] uppercase tracking-[0.15em] text-[#C8543A] font-medium mb-3">
          05 · DESIGN IDEAS
        </div>
        <h2 className="font-display text-[30px] sm:text-[42px] font-bold text-[#161616] leading-[1.1] tracking-[-0.028em] max-w-[650px]">
          Choose your room.{' '}
          <span className="font-editorial-italic text-[#C8543A] font-normal text-[36px] sm:text-[48px]">
            Get design ideas.
          </span>
        </h2>
        <p className="text-[14.5px] sm:text-[15.5px] text-[#6E6A64] leading-relaxed mt-4 max-w-[680px]">
          Real projects from Indian homes — not a mood board of Western stock. Tap the
          photographs you like and the feed learns your taste as you scroll. Free, and no
          sign-up to look.
        </p>

        <div className="mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {DESIGN_IDEAS.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => navigate(`/design-ideas?room=${encodeURIComponent(room.room)}`)}
              className="group rounded-2xl border border-[#EAE8E3] bg-white overflow-hidden text-left hover:border-[#C8543A]/45 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#ECE8E1]">
                <SmartImage
                  src={room.imageUrl}
                  alt={room.room}
                  fallbackLabel={room.room}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="px-3.5 py-3 flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-semibold text-[#161616] truncate">
                  {room.room}
                </span>
                <span className="text-[#C8543A] text-[13px] group-hover:translate-x-0.5 transition-transform">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate('/design-ideas')}
          className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7A7976] hover:bg-[#5E5D5A] text-white text-[13.5px] font-medium transition-colors cursor-pointer"
        >
          <span>Browse every room</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* 06 · AI DESIGN & ESTIMATE (with Interactive 3D Dollhouse Floorplan) */}
      <section className="py-16 sm:py-24 px-5 sm:px-10 lg:px-14 max-w-[1160px] mx-auto border-t border-[#EAE8E3]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column */}
          <div className="lg:col-span-6">
            <div className="font-mono-label text-[11px] uppercase tracking-[0.15em] text-[#C8543A] font-medium mb-3">
              06 · AI DESIGN &amp; ESTIMATE · FREE TO START
            </div>
            <h2 className="font-display text-[30px] sm:text-[42px] font-bold text-[#161616] leading-[1.1] tracking-[-0.028em]">
              Design it yourself, first.{' '}
              <span className="font-editorial-italic text-[#C8543A] font-normal text-[36px] sm:text-[48px]">
                Then find out what it costs.
              </span>
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#6E6A64] leading-relaxed mt-4">
              Most people start talking to designers before they know what they want or
              what it should cost. Upload your floor plan and see both first — every room
              designed to your brief, then priced the way a designer would quote it.
            </p>

            <button
              type="button"
              onClick={() => navigate('/ai-interior-design')}
              className="mt-7 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#161616] hover:bg-[#2C2A27] text-white text-[13.5px] font-medium transition-colors cursor-pointer shadow-sm"
            >
              <span>Design my home with AI</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="mt-3 text-[12px] text-[#78716C]">
              ₹30 of free credit · about seven room designs · no card
            </div>

            <div className="mt-8 pt-7 border-t border-[#EAE8E3] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              <div>
                <h3 className="text-[14px] font-semibold text-[#161616]">
                  Your rooms, not a template
                </h3>
                <p className="text-[13px] text-[#6E6A64] mt-1 leading-relaxed">
                  Real dimensions, read off your own plan.
                </p>
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-[#161616]">
                  Photo-real in two minutes
                </h3>
                <p className="text-[13px] text-[#6E6A64] mt-1 leading-relaxed">
                  Say what to change, generate again.
                </p>
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-[#161616]">
                  Costed line by line
                </h3>
                <p className="text-[13px] text-[#6E6A64] mt-1 leading-relaxed">
                  Economy, standard or premium, per line.
                </p>
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-[#161616]">
                  Yours to keep
                </h3>
                <p className="text-[13px] text-[#6E6A64] mt-1 leading-relaxed">
                  Take it to any designer. Pricing is free.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Interactive 3D Dollhouse Floorplan */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E5E2DC] bg-[#EAE4DA] p-4 sm:p-5 shadow-[0_18px_45px_-24px_rgba(22,22,22,0.2)]">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#57534E] bg-white/85 px-2.5 py-1 rounded-full">
                  3D FLOORPLAN CUTAWAY · 3BHK
                </span>
                <span className="font-mono-label text-[10.5px] font-semibold text-[#C8543A] bg-white/85 px-2.5 py-1 rounded-full">
                  Tap any room
                </span>
              </div>

              <div className="relative rounded-xl bg-gradient-to-br from-[#F7F3EC] to-[#E6DDD0] p-4 border border-black/5 overflow-hidden">
                <svg
                  viewBox="0 0 520 330"
                  className="w-full h-auto drop-shadow-md hbv-dollhouse-float"
                  role="img"
                  aria-label="Interactive 3BHK interior cutaway"
                >
                  <polygon
                    points="60,80 280,25 465,110 245,195"
                    fill="#DDD3C5"
                    stroke="#BFB2A0"
                    strokeWidth="2"
                  />
                  {/* Living + Dining */}
                  <g className="cursor-pointer" onClick={() => setSelectedRoomId('living')}>
                    <polygon
                      points="245,195 360,150 455,195 340,248"
                      fill={selectedRoomId === 'living' ? '#F7DFD8' : '#F5EFE6'}
                      stroke={selectedRoomId === 'living' ? '#C8543A' : '#8F8578'}
                      strokeWidth={selectedRoomId === 'living' ? '2.5' : '1.5'}
                    />
                    <rect
                      x="325"
                      y="175"
                      width="48"
                      height="24"
                      rx="4"
                      transform="rotate(22 325 175)"
                      fill="#C8A98A"
                    />
                    <text
                      x="345"
                      y="214"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                      fontWeight="600"
                      fill="#161616"
                    >
                      Living + Dining
                    </text>
                  </g>

                  {/* Master Bedroom */}
                  <g className="cursor-pointer" onClick={() => setSelectedRoomId('master')}>
                    <polygon
                      points="70,130 190,85 280,128 160,178"
                      fill={selectedRoomId === 'master' ? '#F7DFD8' : '#FAF6F0'}
                      stroke={selectedRoomId === 'master' ? '#C8543A' : '#8F8578'}
                      strokeWidth={selectedRoomId === 'master' ? '2.5' : '1.5'}
                    />
                    <rect
                      x="145"
                      y="108"
                      width="46"
                      height="32"
                      rx="3"
                      transform="rotate(-18 145 108)"
                      fill="#9EB2A6"
                    />
                    <text
                      x="175"
                      y="145"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                      fontWeight="600"
                      fill="#161616"
                    >
                      Master Bed
                    </text>
                  </g>

                  {/* Kitchen */}
                  <g className="cursor-pointer" onClick={() => setSelectedRoomId('kitchen')}>
                    <polygon
                      points="280,128 380,82 465,122 365,170"
                      fill={selectedRoomId === 'kitchen' ? '#F7DFD8' : '#EFE9DF'}
                      stroke={selectedRoomId === 'kitchen' ? '#C8543A' : '#8F8578'}
                      strokeWidth={selectedRoomId === 'kitchen' ? '2.5' : '1.5'}
                    />
                    <path d="M345 106 L405 134 L388 143 L328 114 Z" fill="#B68B66" />
                    <text
                      x="375"
                      y="138"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                      fontWeight="600"
                      fill="#161616"
                    >
                      Kitchen
                    </text>
                  </g>

                  {/* Kids room */}
                  <g className="cursor-pointer" onClick={() => setSelectedRoomId('kids')}>
                    <polygon
                      points="135,190 245,146 330,188 220,238"
                      fill={selectedRoomId === 'kids' ? '#F7DFD8' : '#F6F1EA'}
                      stroke={selectedRoomId === 'kids' ? '#C8543A' : '#8F8578'}
                      strokeWidth={selectedRoomId === 'kids' ? '2.5' : '1.5'}
                    />
                    <text
                      x="232"
                      y="196"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="Inter, sans-serif"
                      fontWeight="600"
                      fill="#161616"
                    >
                      Kids&apos; Room
                    </text>
                  </g>
                </svg>

                <div className="mt-2 rounded-xl bg-white/95 border border-[#EAE8E3] px-3.5 py-2.5 flex items-center justify-between text-[12.5px]">
                  <div>
                    <span className="font-semibold text-[#161616]">{activePlanRoom.label}</span>
                    <span className="text-[#78716C] ml-2">({activePlanRoom.area})</span>
                  </div>
                  <span className="font-mono-label font-bold text-[#C8543A]">
                    {activePlanRoom.cost}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[12.5px] text-[#78716C] mt-3 leading-relaxed">
              A real 3BHK, designed from its floor plan — every room furnished to the brief, in one pass.
            </p>

            <div className="mt-4 rounded-xl bg-[#272726] text-[#E5E2DC] p-5 flex items-start gap-3">
              <span className="text-[#C8543A] font-medium shrink-0 mt-0.5">→</span>
              <p className="text-[13px] leading-relaxed text-[#D6D3CD]">
                An indicative range, not a quotation — a designer&apos;s price can vary by around 20%.
                Your floor plan and your designs stay private to you — unless you choose to feature your home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 07 · COMPARE QUOTES */}
      <section className="py-16 sm:py-24 px-5 sm:px-10 lg:px-14 max-w-[1160px] mx-auto border-t border-[#EAE8E3]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <div className="font-mono-label text-[11px] uppercase tracking-[0.15em] text-[#C8543A] font-medium mb-3">
              07 · COMPARE QUOTES · FREE
            </div>
            <h2 className="font-display text-[30px] sm:text-[42px] font-bold text-[#161616] leading-[1.1] tracking-[-0.028em]">
              Already have quotations?{' '}
              <span className="font-editorial-italic text-[#C8543A] font-normal text-[36px] sm:text-[48px]">
                See exactly where they differ.
              </span>
            </h2>
            <p className="text-[14.5px] sm:text-[15px] text-[#57534E] leading-relaxed mt-5">
              Interior quotations are almost impossible to compare, and not by accident.
              One is priced per running foot and the next per square foot. One counts the
              loft, the other leaves it out. The same plywood carries three different names.
            </p>
            <p className="text-[14.5px] sm:text-[15px] text-[#57534E] leading-relaxed mt-4">
              So most people compare the totals — and the total is the one number that tells you
              least. Upload two to four quotations and we read every line of each, then hand you
              back the questions worth asking.
            </p>

            <button
              type="button"
              onClick={() => navigate('/form/compare-quotes')}
              className="mt-7 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#161616] hover:bg-[#2C2A27] text-white text-[13.5px] font-medium transition-colors cursor-pointer shadow-sm"
            >
              <span>Compare my quotes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="mt-3 text-[12px] text-[#78716C]">
              PDF, photos, Excel or Word · one to analyse, two to four to compare
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="divide-y divide-[#EAE8E3]">
              <div className="pb-5">
                <h3 className="text-[15px] font-semibold text-[#161616]">
                  Every line, not the total
                </h3>
                <p className="text-[13.5px] text-[#6E6A64] mt-1.5 leading-relaxed">
                  Dimension, material, rate and total, decoded for each item and lined up side by side.
                </p>
              </div>
              <div className="py-5">
                <h3 className="text-[15px] font-semibold text-[#161616]">
                  Which is premium, and by how much
                </h3>
                <p className="text-[13.5px] text-[#6E6A64] mt-1.5 leading-relaxed">
                  So a dearer quote you can actually justify stops reading as simply the worse one.
                </p>
              </div>
              <div className="py-5">
                <h3 className="text-[15px] font-semibold text-[#161616]">
                  What to ask each designer
                </h3>
                <p className="text-[13.5px] text-[#6E6A64] mt-1.5 leading-relaxed">
                  A checklist per quotation, in plain words, ready to copy straight into WhatsApp.
                </p>
              </div>
              <div className="py-5">
                <h3 className="text-[15px] font-semibold text-[#161616]">Yours to keep</h3>
                <p className="text-[13.5px] text-[#6E6A64] mt-1.5 leading-relaxed">
                  Download the whole comparison as a PDF.
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-xl bg-[#484847] text-[#E8E6E1] p-5 flex items-start gap-3">
              <span className="text-[#E07A62] font-medium shrink-0 mt-0.5">→</span>
              <p className="text-[13px] leading-relaxed">
                Strictly neutral — no judgement and no recommendation. Your quotations stay private to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Closing CTA Banner with "Move in." watermark */}
      <section className="relative overflow-hidden bg-[#1D1D1C] text-white pt-24 pb-36 sm:pt-32 sm:pb-44 px-6 text-center">
        <div className="relative z-10 max-w-[660px] mx-auto">
          <div className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#D8826C]">
            {isHomeowner
              ? 'FROM ONE VISIT TO MOVE-IN · ONE PLACE'
              : 'WIN PROJECTS · RUN YOUR STUDIO · ONE PLACE'}
          </div>

          <h2 className="font-display text-[34px] sm:text-[50px] font-bold leading-[1.08] tracking-[-0.03em] mt-4">
            {isHomeowner ? (
              <>
                Begin the home{' '}
                <span className="font-editorial-italic text-[#E07A62] font-normal block text-[40px] sm:text-[56px]">
                  you keep imagining.
                </span>
              </>
            ) : (
              <>
                Grow the studio{' '}
                <span className="font-editorial-italic text-[#E07A62] font-normal block text-[40px] sm:text-[56px]">
                  you&apos;ve been building.
                </span>
              </>
            )}
          </h2>

          <p className="text-[15px] text-[#A8A49E] mt-5 leading-relaxed max-w-[460px] mx-auto">
            {isHomeowner
              ? 'One free visit. Real quotes to compare. Work directly with a designer you trust.'
              : 'Complete briefs, AI quotes and one free cockpit. Free to list, your brand stays yours.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {isHomeowner ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/ai-interior-design')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#F4F4F2] text-[#161616] text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  <span>Try it, it&apos;s absolutely free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/designers/${selectedCitySlug}`)}
                  className="inline-flex items-center px-6 py-3.5 rounded-full border border-white/20 hover:border-white/40 text-white text-[13.5px] font-medium transition-colors cursor-pointer"
                >
                  Browse designers
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/designer/register')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#F4F4F2] text-[#161616] text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  <span>List your studio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/guide/studio-workspace')}
                  className="inline-flex items-center px-6 py-3.5 rounded-full border border-white/20 hover:border-white/40 text-white text-[13.5px] font-medium transition-colors cursor-pointer"
                >
                  See the workspace
                </button>
              </>
            )}
          </div>
        </div>

        {/* Oversized decorative watermark */}
        <div
          aria-hidden="true"
          className="font-editorial-italic pointer-events-none select-none absolute inset-x-0 -bottom-8 sm:-bottom-14 text-[105px] sm:text-[210px] lg:text-[250px] leading-none text-white/[0.045] text-center whitespace-nowrap"
        >
          Move in.
        </div>
      </section>
    </div>
  );
};
