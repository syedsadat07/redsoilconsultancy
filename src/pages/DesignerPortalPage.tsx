import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  Inbox,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MATERIAL_QC_CATEGORIES } from '../data/mockData';
import type { FinishTier } from '../types/heybuddy';

interface DesignerPortalPageProps {
  defaultSection?: 'leads' | 'boq' | 'workspace' | 'qc';
}

export const DesignerPortalPage: React.FC<DesignerPortalPageProps> = ({
  defaultSection = 'leads',
}) => {
  const {
    briefs,
    acceptedLeadIds,
    acceptLead,
    estimateItems,
    updateEstimateTier,
    milestones,
    materialQC,
    addMaterialQC,
  } = useApp();

  const [section, setSection] = useState<'leads' | 'boq' | 'workspace' | 'qc'>(defaultSection);
  const [boqExported, setBoqExported] = useState(false);

  // QC form state
  const [qcCategory, setQcCategory] = useState(MATERIAL_QC_CATEGORIES[0].category);
  const [qcBrand, setQcBrand] = useState(MATERIAL_QC_CATEGORIES[0].brands[0]);
  const [qcSpec, setQcSpec] = useState('18mm BWP 710 IS:710');

  const availableBrands = useMemo(() => {
    return (
      MATERIAL_QC_CATEGORIES.find((c) => c.category === qcCategory)?.brands || []
    );
  }, [qcCategory]);

  const boqTotal = useMemo(() => {
    return estimateItems.reduce(
      (sum, it) => sum + it.rates[it.tier] * it.quantity,
      0
    );
  }, [estimateItems]);

  const formatINR = (n: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#EAE8E3] pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#15803D]">
            <Briefcase className="h-3.5 w-3.5" /> Red Soil Consultancy for Interior Studios
          </span>
          <h1 className="mt-2 headline-lg text-[#161616] sm:text-4xl">
            Studio Lead, BOQ &amp; Delivery Workspace
          </h1>
          <p className="mt-1 text-sm text-[#6E6A64]">
            Receive pre-scoped briefs in your service pincodes, build room-wise AI BOQs, and log verified site milestones &amp; material checks.
          </p>
        </div>
        <Link
          to="/designer/register"
          className="rounded-xl bg-[#15803D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#166534]"
        >
          + List Your Studio Free
        </Link>
      </div>

      {/* Section Switcher */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none sm:flex-wrap">
        {[
          { id: 'leads', label: 'Matched Leads Inbox', icon: Inbox },
          { id: 'boq', label: 'AI Quotes & BOQ Builder', icon: FileSpreadsheet },
          { id: 'workspace', label: 'Studio Workspace & Milestones', icon: Users },
          { id: 'qc', label: 'Material QC (8 Categories / 60+ Brands)', icon: ClipboardCheck },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id as typeof section)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                section === tab.id
                  ? 'bg-[#161616] text-white shadow-xs'
                  : 'border border-[#EAE8E3] bg-white text-[#6E6A64] hover:text-[#161616]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. Matched Leads */}
      {section === 'leads' && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {briefs.map((b) => {
            const accepted = acceptedLeadIds.includes(b.id);
            return (
              <div
                key={b.id}
                className="rounded-2xl border border-[#EAE8E3] bg-white p-6 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8543A]">
                      {b.city} · {b.locality}
                    </span>
                    <h2 className="headline-sm text-[20px] text-[#161616]">{b.homeType}</h2>
                  </div>
                  <span className="rounded-full bg-[#FAF9F7] px-2.5 py-1 font-mono text-xs font-semibold text-[#161616]">
                    {b.budgetRangeLakhs}
                  </span>
                </div>
                <p className="text-xs text-[#6E6A64]">
                  Area: <strong>{b.areaSqFt} sq.ft</strong> · Timeline: <strong>{b.timelineMonths}</strong> · Rooms: {b.rooms.length}
                </p>
                <p className="text-[11px] text-[#6E6A64]">
                  Privacy note: Homeowner phone number is revealed only if they shortlist your studio.
                </p>
                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => acceptLead(b.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
                      accepted
                        ? 'bg-[#F0FDF4] text-[#15803D]'
                        : 'bg-[#C8543A] text-white hover:bg-[#6E6A64]'
                    }`}
                  >
                    {accepted ? 'Brief Accepted ✓' : 'Accept & Prepare BOQ'}
                  </button>
                  {accepted && (
                    <button
                      type="button"
                      onClick={() => setSection('boq')}
                      className="rounded-xl border border-[#EAE8E3] px-4 py-2 text-xs font-semibold text-[#161616] cursor-pointer"
                    >
                      Open in BOQ Builder →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. AI Quotes & BOQ */}
      {section === 'boq' && (
        <div className="mt-6 rounded-2xl border border-[#EAE8E3] bg-white p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EAE8E3] pb-4">
            <div>
              <h2 className="headline-md text-[26px] text-[#161616]">
                AI Room-by-Room BOQ Builder
              </h2>
              <p className="text-xs text-[#6E6A64]">
                Select material tiers per element and export a branded proposal for the homeowner brief.
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#6E6A64]">Proposal Total (Excl. GST)</p>
              <p className="font-mono text-2xl font-bold text-[#15803D]">{formatINR(boqTotal)}</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#EAE8E3] text-[#6E6A64]">
                  <th className="py-2 pr-4">Room</th>
                  <th className="py-2 pr-4">Element</th>
                  <th className="py-2 pr-4">Qty</th>
                  <th className="py-2 pr-4">Material Tier</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE8E3]">
                {estimateItems.map((it) => (
                  <tr key={it.id}>
                    <td className="py-2.5 pr-4 font-semibold">{it.room}</td>
                    <td className="py-2.5 pr-4">{it.item}</td>
                    <td className="py-2.5 pr-4 font-mono">{it.quantity} {it.unit}</td>
                    <td className="py-2.5 pr-4">
                      <select
                        value={it.tier}
                        onChange={(e) => updateEstimateTier(it.id, e.target.value as FinishTier)}
                        className="rounded-lg border border-[#EAE8E3] bg-[#FAF9F7] px-2 py-1 font-semibold capitalize"
                      >
                        <option value="economy">Economy</option>
                        <option value="standard">Standard</option>
                        <option value="premium">Premium</option>
                      </select>
                    </td>
                    <td className="py-2.5 text-right font-mono font-bold">
                      {formatINR(it.rates[it.tier] * it.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setBoqExported(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              {boqExported ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Branded Proposal Sent to Brief
                </>
              ) : (
                'Send Branded Proposal'
              )}
            </button>
          </div>
        </div>
      )}

      {/* 3. Studio Workspace */}
      {section === 'workspace' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C8543A]">Active Projects</p>
            <h3 className="headline-sm text-[20px] text-[#161616]">DLF Phase 4 — 3BHK</h3>
            <p className="text-xs text-[#6E6A64]">Stage 2 of 3 · Target handover 18 Jan 2027</p>
            <div className="pt-2 space-y-2">
              {milestones.map((m) => (
                <div key={m.id} className="rounded-lg bg-[#FAF9F7] border border-[#EAE8E3] p-2.5 text-xs flex justify-between">
                  <span className="font-medium text-[#161616]">{m.stageName}</span>
                  <span className="font-semibold text-[#15803D] uppercase text-[10px]">{m.status.replace('_', ' ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#15803D]">Team &amp; Sourcing</p>
            <h3 className="headline-sm text-[20px] text-[#161616]">3 Active Members</h3>
            <ul className="text-xs text-[#6E6A64] space-y-1.5 pt-1">
              <li>• Aarav Malhotra (Principal Designer)</li>
              <li>• Ritu Verma (Site Supervisor — Gurgaon)</li>
              <li>• Karan Gill (BOQ &amp; Procurement)</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">Money &amp; Stage Payments</p>
            <h3 className="headline-sm text-[20px] text-[#161616]">Direct Studio Billing</h3>
            <p className="text-xs text-[#6E6A64]">
              Tranche 1 (Booking 10%): <strong className="text-[#15803D]">Received</strong>
            </p>
            <p className="text-xs text-[#6E6A64]">
              Tranche 2 (Carcass 40%): <strong className="text-amber-700">Awaiting Homeowner Approval</strong>
            </p>
          </div>
        </div>
      )}

      {/* 4. Material QC */}
      {section === 'qc' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addMaterialQC({
                category: qcCategory,
                brand: qcBrand,
                agreedSpec: qcSpec,
                deliveredSpec: `${qcBrand} — Site photo & batch verified`,
                status: 'verified',
                notes: 'Logged via Studio QC',
              });
            }}
            className="lg:col-span-5 rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-3 text-xs"
          >
            <h2 className="headline-sm text-[20px] text-[#161616] flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#15803D]" /> Log Delivery QC
            </h2>
            <div>
              <label className="block font-semibold text-[#6E6A64] mb-1">Category (8 supported)</label>
              <select
                value={qcCategory}
                onChange={(e) => {
                  const cat = e.target.value;
                  setQcCategory(cat);
                  const firstBrand = MATERIAL_QC_CATEGORIES.find((c) => c.category === cat)?.brands[0] || '';
                  setQcBrand(firstBrand);
                }}
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2 font-semibold"
              >
                {MATERIAL_QC_CATEGORIES.map((c) => (
                  <option key={c.category}>{c.category}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#6E6A64] mb-1">Verified Brand (60+ supported)</label>
              <select
                value={qcBrand}
                onChange={(e) => setQcBrand(e.target.value)}
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2 font-semibold"
              >
                {availableBrands.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#6E6A64] mb-1">Locked Specification</label>
              <input
                value={qcSpec}
                onChange={(e) => setQcSpec(e.target.value)}
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#15803D] py-2.5 font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              Record Verified Delivery
            </button>
          </form>

          <div className="lg:col-span-7 rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-3">
            <h2 className="headline-sm text-[20px] text-[#161616]">
              Recorded Site Material Checks ({materialQC.length})
            </h2>
            {materialQC.map((qc) => (
              <div key={qc.id} className="rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3.5 text-xs">
                <div className="flex justify-between font-bold text-[#161616]">
                  <span>{qc.category} — {qc.brand}</span>
                  <span className={qc.status === 'verified' ? 'text-[#15803D]' : 'text-amber-700'}>
                    {qc.status.toUpperCase()}
                  </span>
                </div>
                <p className="mt-1 text-[#6E6A64]">Agreed: {qc.agreedSpec} · Checked: {qc.checkedAt}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
