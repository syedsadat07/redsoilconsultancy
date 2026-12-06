import React from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  HelpCircle,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const HowItWorksPage: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Book a free 60–90 minute home visit',
      time: 'Day 1',
      desc: 'A Red Soil Consultancy executive walks every room with you, records laser/tape measurements, takes photos, and notes property issues like dampness, hollow tiles, or loose electrical points.',
      icon: CalendarCheck,
    },
    {
      num: '02',
      title: 'Review & approve your AI-structured Master Brief',
      time: 'Same day (WhatsApp & Web)',
      desc: 'Your visit notes become a clean brief covering room dimensions, scope, style, materials, budget band, and household needs. You edit and explicitly approve it—nothing is broadcast beforehand.',
      icon: ClipboardList,
    },
    {
      num: '03',
      title: 'Matched with 4–6 relevant studios',
      time: 'Within hours of approval',
      desc: 'We match by service pincodes, budget range, style, and past work. Designers receive your brief—never your phone number.',
      icon: Users,
    },
    {
      num: '04',
      title: 'Receive normalized, itemized quotes',
      time: '48–72 hours (2–3 days)',
      desc: 'Studios return room-by-room BOQs and design references in a consistent format so you can compare plywood grades, hardware brands, timelines, and GST.',
      icon: FileCheck2,
    },
    {
      num: '05',
      title: 'Shortlist 2–3 studios & meet on your terms',
      time: 'Your pace',
      desc: 'Review profiles and quotes (with an optional advisor walkthrough), shortlist 2–3 studios, and share your contact only with those you want to meet by video or in person.',
      icon: Lock,
    },
    {
      num: '06',
      title: 'Lock scope & verify incoming materials',
      time: 'During execution',
      desc: 'Record the agreed specification. Site deliveries are checked across 8 categories & 60+ brands (plywood, laminates, hardware, paints, electrical, sanitary, tiles, adhesives) with photo proof.',
      icon: ShieldCheck,
    },
    {
      num: '07',
      title: 'Post-work property scan & snag closure',
      time: 'Handover',
      desc: 'Final inspection compares against your initial property scan, creates a snag list for closure, and records your formal sign-off.',
      icon: CheckCircle2,
    },
  ];

  const faqs = [
    {
      q: 'Is Red Soil Consultancy really free for homeowners?',
      a: 'Yes. The home visit, Master Brief creation, studio matching, quote comparison tool, and AI cost estimates are free with zero obligation to hire.',
    },
    {
      q: 'Does Red Soil Consultancy add a commission or markup to my studio quote?',
      a: 'No. Red Soil Consultancy does not add any markup to homeowner quotes. You contract and pay directly with your chosen design studio.',
    },
    {
      q: 'When do studios get my phone number?',
      a: 'Never during matching or quoting. Your contact details remain hidden until you explicitly shortlist a studio and choose to meet or accept their quote.',
    },
    {
      q: 'What if I already have quotes from outside designers?',
      a: 'You can use our free Quote Comparison tool independently to analyze 1 to 4 quotes—even from designers outside HeyBuddy.',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#15803D]/10 px-3 py-1 text-xs font-semibold text-[#15803D]">
          Zero Obligation · Free for Homeowners
        </span>
        <h1 className="mt-3 headline-lg text-[#161616]">
          How Red Soil Consultancy Works
        </h1>
        <p className="mt-3 text-base text-[#6E6A64]">
          A transparent 7-step journey from your first home walkthrough to material-verified handover.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto">
          <Link
            to="/book-visit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#161616] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6E6A64] w-full sm:w-auto text-center"
          >
            Book a Free Home Visit <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/ai-interior-design"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EAE8E3] bg-white px-5 py-3 text-sm font-semibold text-[#161616] hover:bg-[#FAF9F7] w-full sm:w-auto text-center"
          >
            Or Start with AI Floor Plan
          </Link>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-14 space-y-5">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.num}
              className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-[#EAE8E3] bg-white p-6 shadow-2xs"
            >
              <div className="flex items-center sm:items-start gap-3 sm:w-44 shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#161616]/10 text-[#C8543A]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-xs font-bold text-[#C8543A]">STEP {s.num}</span>
                  <p className="text-xs font-medium text-[#6E6A64]">{s.time}</p>
                </div>
              </div>
              <div>
                <h2 className="headline-sm text-[20px] text-[#161616]">{s.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6E6A64]">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQs */}
      <div className="mt-16 rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7]/60 p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="h-5 w-5 text-[#C8543A]" />
          <h2 className="headline-md text-[26px] text-[#161616]">
            Price, Privacy &amp; Process FAQs
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-xl border border-[#EAE8E3] bg-white p-4">
              <h3 className="text-sm font-bold text-[#161616]">{f.q}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6E6A64]">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
