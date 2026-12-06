import React, { useState } from 'react';
import { BadgeCheck, Building2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CITIES } from '../data/mockData';

export const DesignerRegisterPage: React.FC = () => {
  const { registerStudio } = useApp();

  const [name, setName] = useState('');
  const [leadDesigner, setLeadDesigner] = useState('');
  const [citySlug, setCitySlug] = useState('gurgaon');
  const [pincodes, setPincodes] = useState('122002, 122009');
  const [minLakhs, setMinLakhs] = useState('8');
  const [styles, setStyles] = useState('Warm Modern, Contemporary Indian');
  const [summary, setSummary] = useState('');
  const [registeredSlug, setRegisteredSlug] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cityObj = CITIES.find((c) => c.slug === citySlug) || CITIES[0];
    registerStudio({
      name,
      leadDesigner,
      city: cityObj.name,
      citySlug: cityObj.slug,
      localities: cityObj.localities.slice(0, 3),
      servicePincodes: pincodes.split(',').map((p) => p.trim()).filter(Boolean),
      minProjectValueLakhs: Number(minLakhs) || null,
      soonestAvailabilityDays: 2,
      styles: styles.split(',').map((s) => s.trim()).filter(Boolean),
      services: ['Turnkey Interiors', 'Modular Kitchen & Wardrobes'],
      summary: summary || `${name} serves ${cityObj.name} homeowners with transparent BOQs and milestone tracking.`,
      portfolioImages: [
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80',
      ],
      phoneMasked: 'Hidden until shortlist',
      phonePermitted: false,
    });
    setRegisteredSlug(cityObj.slug);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#15803D]">
        <Building2 className="h-3.5 w-3.5" /> Listing is Free · Verified Leads in Your Pincodes
      </span>
      <h1 className="mt-3 headline-lg text-[#161616] sm:text-4xl">
        List Your Interior Design Studio
      </h1>
      <p className="mt-2 text-sm text-[#6E6A64]">
        Create your studio profile to receive pre-scoped homeowner briefs, build AI-assisted BOQs, and manage site milestones. New listings undergo business verification before receiving the Verified badge.
      </p>

      {registeredSlug ? (
        <div className="mt-8 rounded-2xl border border-[#15803D]/30 bg-[#F0FDF4] p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#15803D]">
            <CheckCircle2 className="h-5 w-5" />
            <h2 className="headline-sm text-[20px] text-[#161616]">
              Studio Listed (Review Pending)
            </h2>
          </div>
          <p className="text-xs text-[#6E6A64]">
            Your studio is now visible in the directory as a <strong>New Listing</strong> while our team verifies GST/business credentials.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to={`/designers/${registeredSlug}`}
              className="rounded-xl bg-[#15803D] px-4 py-2 text-xs font-semibold text-white"
            >
              View in Directory
            </Link>
            <Link
              to="/guide/studio-workspace"
              className="rounded-xl border border-[#EAE8E3] bg-white px-4 py-2 text-xs font-semibold text-[#161616]"
            >
              Open Studio Workspace
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border border-[#EAE8E3] bg-white p-6 shadow-2xs space-y-4 text-xs"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#161616] mb-1">Studio Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Atelier Rekha"
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#161616] mb-1">Lead Designer Name</label>
              <input
                required
                value={leadDesigner}
                onChange={(e) => setLeadDesigner(e.target.value)}
                placeholder="e.g., Rekha Iyer"
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-[#161616] mb-1">Primary City</label>
              <select
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2.5 text-sm"
              >
                {CITIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#161616] mb-1">Service Pincodes</label>
              <input
                required
                value={pincodes}
                onChange={(e) => setPincodes(e.target.value)}
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#161616] mb-1">Min. Project Value (₹ Lakhs)</label>
              <input
                type="number"
                value={minLakhs}
                onChange={(e) => setMinLakhs(e.target.value)}
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#161616] mb-1">Specialties &amp; Styles</label>
            <input
              value={styles}
              onChange={(e) => setStyles(e.target.value)}
              className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#161616] mb-1">Studio Summary</label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Describe your execution process, factory finish, and handover timelines..."
              className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3 text-sm"
            />
          </div>

          <div className="rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3 flex items-start gap-2 text-[#6E6A64]">
            <BadgeCheck className="h-4 w-4 text-[#15803D] shrink-0 mt-0.5" />
            <span>
              Verification: Our operations team reviews GST/company registration and portfolio authenticity before granting the Verified Studio badge.
            </span>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
          >
            Submit Studio Listing (Free)
          </button>
        </form>
      )}
    </div>
  );
};
