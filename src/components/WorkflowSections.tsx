import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SmartImage } from './BrandMark';
import type { AudienceRole } from '../types/heybuddy';

const WORKFLOW_IMAGES = {
  visit:
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
  brief:
    'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1000&q=85',
  quotes:
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85',
  shortlist:
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=85',
  toolkit:
    'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=85',
  designerLead:
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
  designerQuote:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
  designerCockpit:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
  designerQc:
    'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=85',
};

const NCR_RATE_CARD_ITEMS = [
  { name: 'Living + Dining', detail: 'Carpentry, lighting', amount: 412000 },
  { name: 'Master bedroom', detail: 'Wardrobe, bed', amount: 268000 },
  { name: "Kids' room", detail: 'Bunk, study, storage', amount: 184000 },
  { name: 'Kitchen', detail: 'Counters, modular', amount: 192000 },
  { name: 'Civil + paint', detail: 'Whole-home', amount: 244000 },
];

const MATCHED_QUOTES = [
  { initials: 'SB', studio: 'Studio Banyan', reply: 'Replied in 36h', quote: '₹12,86,000' },
  { initials: 'K&', studio: 'Kothi & Co.', reply: 'Replied in 24h', quote: '₹13,40,000' },
  { initials: 'HO', studio: 'House of Sone', reply: 'Replied in 42h', quote: '₹13,02,000' },
  { initials: 'CD', studio: 'Chowk Design', reply: 'Replied in 18h', quote: '₹12,72,000' },
];

const MATERIAL_QC_ITEMS = [
  { category: 'Flooring', spec: 'Kajaria · vitrified, matte' },
  { category: 'Modular Kitchen', spec: 'Häcker · acrylic' },
  { category: 'Paint & Finishes', spec: 'Asian Royale · luxury' },
  { category: 'Lighting', spec: 'Philips · warm 2700K' },
];

interface StepLayoutProps {
  reverse?: boolean;
  eyebrow: string;
  heading: string;
  bullets?: string[];
  paragraphs?: { title: string; body: string }[];
  ctaLabel: string;
  onCta: () => void;
  media: React.ReactNode;
}

const StepLayout: React.FC<StepLayoutProps> = ({
  reverse = false,
  eyebrow,
  heading,
  bullets,
  paragraphs,
  ctaLabel,
  onCta,
  media,
}) => {
  return (
    <div className="py-14 sm:py-24 border-t border-[#EAE8E3]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="font-mono-label text-[11px] uppercase tracking-[0.15em] text-[#C8543A] font-medium mb-3">
            {eyebrow}
          </div>
          <h2 className="font-display text-[30px] sm:text-[40px] font-bold text-[#161616] leading-[1.1] tracking-[-0.028em]">
            {heading}
          </h2>

          {bullets && (
            <ul className="mt-6 space-y-3.5">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="text-[#C8543A] text-[14px] leading-6 font-medium shrink-0">
                    →
                  </span>
                  <span className="text-[14.5px] sm:text-[15px] text-[#3D3A36] leading-relaxed">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {paragraphs && (
            <div className="mt-6 space-y-4">
              {paragraphs.map((p) => (
                <p key={p.title} className="text-[14.5px] text-[#3D3A36] leading-relaxed">
                  <strong className="font-semibold text-[#161616]">{p.title}</strong> {p.body}
                </p>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onCta}
            className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#161616] hover:bg-[#2C2A27] text-white text-[13.5px] font-medium transition-colors cursor-pointer shadow-sm"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
          {media}
        </div>
      </div>
    </div>
  );
};

const StepPhotoFrame: React.FC<{
  badge: string;
  image: string;
  alt: string;
  children: React.ReactNode;
}> = ({ badge, image, alt, children }) => {
  return (
    <div className="relative rounded-[26px] overflow-hidden bg-[#ECE8E1] aspect-[4/3.6] min-h-[340px] w-full shadow-[0_18px_45px_-24px_rgba(22,22,22,0.22)] border border-[#E5E2DC]">
      <SmartImage
        src={image}
        alt={alt}
        fallbackLabel={alt}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-transparent pointer-events-none" />

      <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-black/5 shadow-sm z-10">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C8543A]" />
        <span className="font-mono-label text-[11px] font-medium text-[#161616]">
          {badge}
        </span>
      </div>

      {children}
    </div>
  );
};

interface WorkflowSectionsProps {
  audience: AudienceRole;
  onBookVisit: () => void;
  onOpenEstimates: () => void;
  onBrowseDesigners: () => void;
  onOpenBookings: () => void;
  onOpenTools: () => void;
  onOpenDesignerWorkspace: () => void;
}

export const WorkflowSections: React.FC<WorkflowSectionsProps> = ({
  audience,
  onBookVisit,
  onOpenEstimates,
  onBrowseDesigners,
  onOpenBookings,
  onOpenTools,
  onOpenDesignerWorkspace,
}) => {
  const [shortlisted, setShortlisted] = useState('Studio Banyan');

  const ncrTotal = NCR_RATE_CARD_ITEMS.reduce((acc, item) => acc + item.amount, 0);
  const formatInr = (num: number) => '₹ ' + num.toLocaleString('en-IN');

  if (audience === 'designer') {
    return (
      <section className="px-5 sm:px-10 lg:px-14 max-w-[1160px] mx-auto">
        <StepLayout
          eyebrow="01 · WE VISIT FIRST, SO YOU DON'T"
          heading="The first visit is done for you"
          bullets={[
            'Our architect visits the site and captures room dimensions, photos, style and real budget',
            "Receive pre-qualified briefs matched to your studio's ticket size and locality",
            'No cold calls, no tyre-kickers, no wasted weekday site trips',
          ]}
          ctaLabel="List your studio"
          onCta={onOpenDesignerWorkspace}
          media={
            <StepPhotoFrame
              badge="01 / 04"
              image={WORKFLOW_IMAGES.designerLead}
              alt="Pre-qualified homeowner brief"
            >
              <div className="absolute right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 w-[82%] max-w-[310px] rounded-2xl bg-white/96 backdrop-blur-md p-4 sm:p-5 shadow-xl border border-black/5">
                <div className="flex items-center justify-between font-mono-label text-[10px] text-[#78716C] uppercase tracking-wider">
                  <span>QUALIFIED BRIEF</span>
                  <span className="text-[#15803D]">READY TO QUOTE</span>
                </div>
                <div className="font-display text-[17px] font-bold text-[#161616] mt-1">
                  3BHK · DLF Phase 4
                </div>
                <div className="mt-3 space-y-2 text-[12.5px] border-t border-[#EAE8E3] pt-2.5">
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Verified budget</span>
                    <span className="font-mono-label font-semibold text-[#161616]">₹14–16L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Floor plan</span>
                    <span className="text-[#15803D] font-medium">Measured ✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Possession</span>
                    <span className="font-medium text-[#161616]">Keys in hand</span>
                  </div>
                </div>
              </div>
            </StepPhotoFrame>
          }
        />

        <StepLayout
          reverse
          eyebrow="02 · 5X MORE QUOTATIONS, SAME TEAM"
          heading="Save the time and energy of home visits"
          bullets={[
            'Turn a standardized brief into an itemized BOQ in minutes using your studio rate card',
            'Send polished visual proposals alongside room-by-room pricing',
            'Keep your core design team designing instead of chasing leads',
          ]}
          ctaLabel="Open the workspace"
          onCta={onOpenDesignerWorkspace}
          media={
            <StepPhotoFrame
              badge="02 / 04"
              image={WORKFLOW_IMAGES.designerQuote}
              alt="Studio quote builder"
            >
              <div className="absolute right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 w-[84%] max-w-[325px] rounded-2xl bg-white/96 backdrop-blur-md p-4 sm:p-5 shadow-xl border border-black/5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono-label text-[10px] text-[#78716C] uppercase">
                      AI QUOTE STUDIO
                    </div>
                    <div className="font-display text-[17px] font-bold text-[#161616]">
                      320-line BOQ ready
                    </div>
                  </div>
                  <span className="font-mono-label text-[10px] px-2 py-0.5 rounded-full bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">
                    12 MINS
                  </span>
                </div>
                <div className="mt-3 space-y-2 border-t border-[#EAE8E3] pt-2.5 text-[12px]">
                  <div className="flex justify-between">
                    <span className="text-[#3D3A36]">Carpentry &amp; Modular</span>
                    <span className="font-mono-label text-[#161616]">₹ 8,64,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#3D3A36]">Civil, False Ceiling &amp; Paint</span>
                    <span className="font-mono-label text-[#161616]">₹ 2,44,000</span>
                  </div>
                  <div className="flex justify-between font-semibold border-t border-[#EAE8E3] pt-2">
                    <span className="text-[#161616]">Branded PDF + Agreement</span>
                    <span className="font-mono-label text-[#C8543A]">Exported ✓</span>
                  </div>
                </div>
              </div>
            </StepPhotoFrame>
          }
        />

        <StepLayout
          eyebrow="03 · YOUR STUDIO, ONE COCKPIT"
          heading="Run the whole studio here, free"
          paragraphs={[
            {
              title: 'Quote Studio.',
              body: 'Build standardized, margin-checked BOQs from your own material library.',
            },
            {
              title: 'Quotation-cum-Agreement.',
              body: 'Turn approved quotes into milestone schedules with clear payment stages.',
            },
            {
              title: 'Your storefront.',
              body: 'Showcase finished Indian homes with verified reviews — your brand stays front and centre.',
            },
          ]}
          ctaLabel="Open the workspace"
          onCta={onOpenDesignerWorkspace}
          media={
            <StepPhotoFrame
              badge="03 / 04"
              image={WORKFLOW_IMAGES.designerCockpit}
              alt="Studio workspace cockpit"
            >
              <div className="absolute right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 w-[84%] max-w-[325px] rounded-2xl bg-white/96 backdrop-blur-md p-4 shadow-xl border border-black/5">
                <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#78716C]">
                  STUDIO COCKPIT · 4 ACTIVE SITES
                </div>
                <div className="mt-2.5 space-y-2">
                  {[
                    ['Mehta 3BHK', 'Carpentry stage', '68%'],
                    ['Kapoor Villa', 'Quote sent', 'Shortlisted'],
                    ['Rao 2BHK', 'Handover QC', '96%'],
                  ].map(([name, stage, badge]) => (
                    <div
                      key={name}
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#FAF9F7] border border-[#EAE8E3] text-[12px]"
                    >
                      <div>
                        <div className="font-semibold text-[#161616]">{name}</div>
                        <div className="text-[11px] text-[#78716C]">{stage}</div>
                      </div>
                      <span className="font-mono-label text-[11px] font-medium text-[#C8543A]">
                        {badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </StepPhotoFrame>
          }
        />

        <StepLayout
          reverse
          eyebrow="04 · QUALITY BUILDS YOUR REPUTATION"
          heading="QC-backed delivery, fewer disputes"
          bullets={[
            'Pre-work and post-work property scans protect both homeowner and studio',
            'On-site raw material verification proves you delivered every promised brand',
            'Build verified ratings that win your next three projects automatically',
          ]}
          ctaLabel="List your studio"
          onCta={onOpenDesignerWorkspace}
          media={
            <StepPhotoFrame
              badge="04 / 04"
              image={WORKFLOW_IMAGES.designerQc}
              alt="QC backed delivery"
            >
              <div className="absolute right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 w-[80%] max-w-[295px] rounded-2xl bg-white/96 backdrop-blur-md p-4 sm:p-5 shadow-xl border border-black/5">
                <div className="font-mono-label text-[10px] text-[#78716C] uppercase tracking-wider">
                  HANDOVER SIGN-OFF
                </div>
                <div className="mt-2.5 space-y-2 text-[12.5px]">
                  {[
                    'Pre-work moisture & level scan',
                    'BWR ply & hardware batch check',
                    'Final snag-free handover',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-[#161616]">
                      <span className="w-4 h-4 rounded-full bg-[#C8543A] text-white flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </StepPhotoFrame>
          }
        />
      </section>
    );
  }

  return (
    <section className="px-5 sm:px-10 lg:px-14 max-w-[1160px] mx-auto">
      {/* 01 / 05 */}
      <StepLayout
        eyebrow="01 · ONE VISIT, ONE CONVERSATION"
        heading="Show your flat, once"
        bullets={[
          'A Red Soil Consultancy executive visits your home and walks it with you, room by room',
          'You discuss your requirement, budget and style with our architect',
          'Our architect shortlists designers who fit your budget and style',
        ]}
        ctaLabel="Book a free visit"
        onCta={onBookVisit}
        media={
          <StepPhotoFrame
            badge="01 / 05"
            image={WORKFLOW_IMAGES.visit}
            alt="Home visit walkthrough"
          >
            <div className="absolute right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 w-[82%] max-w-[310px] rounded-2xl bg-white/96 backdrop-blur-md p-4 sm:p-5 shadow-xl border border-black/5">
              <div className="flex items-center justify-between font-mono-label text-[10px] text-[#78716C] uppercase tracking-wider">
                <span>HOME VISIT</span>
                <span>60–90 min</span>
              </div>
              <div className="font-display text-[17px] font-bold text-[#161616] mt-1">
                3BHK · Andheri W.
              </div>

              <div className="mt-3 space-y-2 text-[12.5px] border-t border-[#EAE8E3] pt-2.5">
                <div className="flex justify-between">
                  <span className="text-[#78716C]">Requirement</span>
                  <span className="text-[#15803D] font-medium">Captured ✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#78716C]">Budget band</span>
                  <span className="font-mono-label font-semibold text-[#161616]">₹10–12L</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#78716C]">Style</span>
                  <span className="font-medium text-[#161616]">Warm Modern</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#78716C]">Rooms discussed</span>
                  <span className="font-mono-label font-semibold text-[#161616]">5/5</span>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#EAE8E3] font-mono-label text-[11px] text-[#57534E]">
                ✓ Nothing to repeat, ever
              </div>
            </div>
          </StepPhotoFrame>
        }
      />

      {/* 02 / 05 */}
      <StepLayout
        reverse
        eyebrow="02 · YOUR BRIEF, BUILT BY AI"
        heading="One brief every designer quotes on"
        bullets={[
          'AI turns your visit into one standardized brief: rooms, scope, style, budget band',
          'Approve it, and AI sends it to designers who match your budget, locality and style',
          'The brief goes only to them, never your phone number',
        ]}
        ctaLabel="Get an estimate"
        onCta={onOpenEstimates}
        media={
          <StepPhotoFrame
            badge="02 / 05"
            image={WORKFLOW_IMAGES.brief}
            alt="Standardized AI brief and rate card"
          >
            <div className="absolute right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 w-[86%] max-w-[330px] rounded-2xl bg-white/96 backdrop-blur-md p-4 sm:p-5 shadow-xl border border-black/5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#78716C]">
                    NCR RATE-CARD
                  </div>
                  <div className="font-display text-[17px] font-bold text-[#161616]">
                    Studio Banyan
                  </div>
                </div>
                <span className="font-mono-label text-[10px] px-2 py-0.5 rounded-full bg-[#F4F4F2] border border-[#E5E2DC] text-[#3D3A36]">
                  LIVE
                </span>
              </div>

              <div className="mt-3 divide-y divide-[#EAE8E3] text-[12px]">
                {NCR_RATE_CARD_ITEMS.map((row) => (
                  <div key={row.name} className="py-1.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-medium text-[#161616] truncate">{row.name}</div>
                      <div className="text-[10.5px] text-[#8A847D] truncate">{row.detail}</div>
                    </div>
                    <div className="font-mono-label font-medium text-[#161616] shrink-0">
                      {formatInr(row.amount)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-2 pt-2 border-t border-[#161616]/15 flex items-center justify-between text-[12px]">
                <span className="text-[#6E6A64] text-[11px]">Locked. No &ldquo;starting from&rdquo;.</span>
                <span className="font-mono-label font-bold text-[#161616]">
                  {formatInr(ncrTotal)}
                </span>
              </div>
            </div>
          </StepPhotoFrame>
        }
      />

      {/* 03 / 05 */}
      <StepLayout
        eyebrow="03 · QUOTES + DESIGN REFERENCES"
        heading="Matched designers respond with quotes and designs"
        bullets={[
          'Every designer is chosen on evidence: past projects, style and budget that match your brief',
          'Get an itemized quotation and design references from each designer',
          'Same brief, same format: compare side by side and choose with confidence',
        ]}
        ctaLabel="Browse designers"
        onCta={onBrowseDesigners}
        media={
          <StepPhotoFrame
            badge="03 / 05"
            image={WORKFLOW_IMAGES.quotes}
            alt="Designer quotes grid"
          >
            <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-5 sm:bottom-5 grid grid-cols-2 gap-2.5">
              {MATCHED_QUOTES.map((q) => (
                <div
                  key={q.studio}
                  className="rounded-xl bg-white/96 backdrop-blur-md p-3 shadow-lg border border-black/5"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#FDF2EF] border border-[#F0D5CE] text-[#C8543A] font-mono-label text-[11px] font-semibold flex items-center justify-center shrink-0">
                      {q.initials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold text-[#161616] truncate">
                        {q.studio}
                      </div>
                      <div className="text-[10px] text-[#78716C]">{q.reply}</div>
                    </div>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-[#EAE8E3] flex items-center justify-between">
                    <span className="font-mono-label text-[9.5px] uppercase text-[#8A847D]">
                      QUOTE
                    </span>
                    <span className="font-mono-label text-[12px] sm:text-[12.5px] font-bold text-[#161616]">
                      {q.quote}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </StepPhotoFrame>
        }
      />

      {/* 04 / 05 */}
      <StepLayout
        reverse
        eyebrow="04 · MEET YOUR SHORTLIST"
        heading="Meet only the designers you shortlist"
        bullets={[
          'Shortlist the designers whose quote and design match your expectation',
          'Meet only them, at your home or their studio',
          'Ask everything, and book the one that fits',
        ]}
        ctaLabel="See how booking works"
        onCta={onOpenBookings}
        media={
          <StepPhotoFrame
            badge="04 / 05"
            image={WORKFLOW_IMAGES.shortlist}
            alt="Shortlisting interior designers"
          >
            <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-6 sm:bottom-5 rounded-2xl bg-[#F8F6F1]/95 backdrop-blur-md p-4 sm:p-5 shadow-xl border border-black/5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#78716C]">
                    IYER 3BHK · WHITEFIELD
                  </div>
                  <div className="font-display text-[17px] font-bold text-[#161616] mt-0.5">
                    Shortlisted 2 of 6
                  </div>
                </div>
                <span className="font-mono-label text-[10px] uppercase text-[#78716C]">
                  QUOTES IN
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {[
                  { name: 'Studio Banyan', slot: 'Meeting Sat 11:00 AM' },
                  { name: 'Kothi & Co.', slot: 'Meeting Sun 4:00 PM' },
                ].map((s) => {
                  const isSelected = shortlisted === s.name;
                  return (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => setShortlisted(s.name)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white border-[#C8543A]/40 shadow-xs'
                          : 'bg-white/75 border-[#E5E2DC] hover:bg-white'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#C8543A] text-white'
                            : 'border border-[#D6D1C9] bg-white'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <div>
                        <div className="text-[13px] font-semibold text-[#161616]">{s.name}</div>
                        <div className="text-[11px] text-[#78716C]">{s.slot}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#EAE8E3] flex items-center justify-between text-[12px]">
                <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#78716C]">
                  BOOKED
                </span>
                <span className="font-display font-bold text-[#161616]">{shortlisted} ✓</span>
              </div>
            </div>
          </StepPhotoFrame>
        }
      />

      {/* 05 / 05 */}
      <StepLayout
        eyebrow="05 · YOUR TOOLKIT, FREE"
        heading="Tools that protect you, start to finish"
        paragraphs={[
          {
            title: 'Raw Material Check, free.',
            body: 'A verification tool that checks tier, finish and brand on site, across 8 categories and 60+ brands. What you paid for is what goes in. No silent downgrades.',
          },
          {
            title: 'Property Scan, free.',
            body: 'Scan walls, floors, ceilings, electrical and plumbing before the design, and again after the work.',
          },
          {
            title: 'Design with AI.',
            body: 'Upload a room photo and see it redesigned in 30 seconds. Explore what you like, free.',
          },
        ]}
        ctaLabel="Explore free tools"
        onCta={onOpenTools}
        media={
          <StepPhotoFrame
            badge="05 / 05"
            image={WORKFLOW_IMAGES.toolkit}
            alt="On-site raw material quality check"
          >
            <div className="absolute right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 w-[82%] max-w-[310px] rounded-2xl bg-white/96 backdrop-blur-md p-4 sm:p-5 shadow-xl border border-black/5">
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#78716C]">
                MATERIAL QC · 8 cats · 60+ brands
              </div>

              <div className="mt-3 space-y-2.5">
                {MATERIAL_QC_ITEMS.map((item) => (
                  <div key={item.category} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#C8543A] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[12.5px] font-semibold text-[#161616]">
                        {item.category}
                      </div>
                      <div className="text-[11px] text-[#78716C]">{item.spec}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-[#EAE8E3] font-mono-label text-[11px] text-[#57534E]">
                ✓ Verified on site
              </div>
            </div>
          </StepPhotoFrame>
        }
      />
    </section>
  );
};
