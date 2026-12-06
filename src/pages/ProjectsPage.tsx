import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FolderKanban,
  Lock,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const ProjectsPage: React.FC = () => {
  const {
    briefs,
    approveAndBroadcastBrief,
    milestones,
    updateMilestoneStatus,
    materialQC,
    propertyScans,
    shortlistedStudioIds,
    allStudios,
    credits,
    creditLedger,
  } = useApp();

  const [tab, setTab] = useState<'brief' | 'milestones' | 'qc' | 'wallet'>('brief');
  const [commentByMs, setCommentByMs] = useState<Record<string, string>>({});

  const activeBrief = briefs[0];
  const shortlistedStudios = allStudios.filter((s) => shortlistedStudioIds.includes(s.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#EAE8E3] pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C8543A]">
            Homeowner Project Workspace
          </span>
          <h1 className="mt-1 headline-lg text-[#161616]">
            {activeBrief.projectName}
          </h1>
          <p className="mt-1 text-xs text-[#6E6A64]">
            {activeBrief.city} · {activeBrief.homeType} ({activeBrief.areaSqFt} sq.ft) · Budget: {activeBrief.budgetRangeLakhs}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Link
            to="/book-visit"
            className="rounded-full border border-[#EAE8E3] bg-white px-4 py-2 text-xs font-semibold text-[#161616] hover:bg-[#FAF9F7] text-center justify-center"
          >
            + Book Home Visit
          </Link>
          <Link
            to="/ai-interior-design"
            className="rounded-full bg-[#161616] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6E6A64] text-center justify-center"
          >
            Open AI Studio
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none sm:flex-wrap">
        {[
          { id: 'brief', label: 'Master Brief & Shortlist', icon: FileCheck2 },
          { id: 'milestones', label: 'Milestones & Approvals', icon: FolderKanban },
          { id: 'qc', label: 'Material QC & Property Scan', icon: ClipboardCheck },
          { id: 'wallet', label: `Credits (₹${credits})`, icon: ShieldCheck },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                tab === t.id
                  ? 'bg-[#161616] text-white shadow-xs'
                  : 'border border-[#EAE8E3] bg-white text-[#6E6A64] hover:text-[#161616]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Brief & Shortlist */}
      {tab === 'brief' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border border-[#EAE8E3] bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="headline-sm text-[20px] text-[#161616]">
                  Master Brief (v{activeBrief.version})
                </h2>
                <p className="text-xs text-[#6E6A64]">
                  Status:{' '}
                  <strong className="uppercase text-[#15803D]">{activeBrief.status}</strong>
                  {activeBrief.approvedAt ? ` · Approved ${activeBrief.approvedAt}` : ''}
                </p>
              </div>
              {activeBrief.status !== 'broadcasted' ? (
                <button
                  type="button"
                  onClick={() => approveAndBroadcastBrief(activeBrief.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534] cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" /> Approve &amp; Broadcast to 4–6 Studios
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Broadcasted Anonymously
                </span>
              )}
            </div>

            <div className="rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3 text-xs text-[#6E6A64] flex items-center gap-2">
              <Lock className="h-4 w-4 text-[#15803D] shrink-0" />
              <span>
                No designer receives this brief until you click Approve. Your phone number stays hidden until you shortlist &amp; choose to meet.
              </span>
            </div>

            <div className="space-y-3">
              {activeBrief.rooms.map((rm) => (
                <div key={rm.id} className="rounded-xl border border-[#EAE8E3] p-4 text-xs">
                  <div className="flex justify-between font-bold text-[#161616]">
                    <span>{rm.name}</span>
                    <span className="font-mono text-[#6E6A64]">
                      {rm.dimensionsFt} ({rm.areaSqFt} sq.ft)
                    </span>
                  </div>
                  <p className="mt-1 text-[#6E6A64]">Style: {rm.style} · {rm.notes}</p>
                  {rm.conditionNotes && (
                    <p className="mt-1 text-amber-800">Site note: {rm.conditionNotes}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-3">
            <h3 className="font-grotesk text-[18px] font-semibold text-[#161616]">
              Shortlisted Studios ({shortlistedStudios.length})
            </h3>
            {shortlistedStudios.length === 0 ? (
              <p className="text-xs text-[#6E6A64]">
                No studios shortlisted yet. Browse the directory to bookmark 2–3 studios.
              </p>
            ) : (
              shortlistedStudios.map((s) => (
                <div key={s.id} className="rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3 text-xs">
                  <p className="font-bold text-[#161616]">{s.name}</p>
                  <p className="text-[#6E6A64]">{s.city} · Lead: {s.leadDesigner}</p>
                </div>
              ))
            )}
            <Link
              to="/designers/gurgaon"
              className="block text-center rounded-xl border border-[#EAE8E3] py-2 text-xs font-semibold text-[#C8543A] hover:bg-[#FAF9F7]"
            >
              Browse More Studios
            </Link>
          </div>
        </div>
      )}

      {/* Tab 2: Milestones */}
      {tab === 'milestones' && (
        <div className="mt-6 space-y-4">
          {milestones.map((ms) => (
            <div
              key={ms.id}
              className="rounded-2xl border border-[#EAE8E3] bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[#161616]">{ms.stageName}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      ms.status === 'approved'
                        ? 'bg-[#F0FDF4] text-[#15803D]'
                        : ms.status === 'issue_raised'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {ms.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-xs text-[#6E6A64]">{ms.deliverable}</p>
                <p className="text-[11px] text-[#6E6A64]">
                  Target: <strong>{ms.targetDate}</strong> · Updated: {ms.updatedAt}
                </p>
                {ms.homeownerComment && (
                  <p className="text-xs italic text-[#15803D]">Note: &ldquo;{ms.homeownerComment}&rdquo;</p>
                )}
              </div>

              {ms.status === 'awaiting_approval' && (
                <div className="flex flex-col gap-2 sm:min-w-64">
                  <input
                    type="text"
                    placeholder="Optional approval or snag note..."
                    value={commentByMs[ms.id] || ''}
                    onChange={(e) =>
                      setCommentByMs((prev) => ({ ...prev, [ms.id]: e.target.value }))
                    }
                    className="rounded-lg border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-1.5 text-xs"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateMilestoneStatus(ms.id, 'approved', commentByMs[ms.id] || 'Approved by homeowner')
                      }
                      className="flex-1 rounded-lg bg-[#15803D] py-1.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Approve Stage
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateMilestoneStatus(ms.id, 'issue_raised', commentByMs[ms.id] || 'Snag reported')
                      }
                      className="flex-1 rounded-lg border border-red-300 bg-red-50 py-1.5 text-xs font-semibold text-red-700 cursor-pointer"
                    >
                      Raise Issue
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: QC & Property Scan */}
      {tab === 'qc' && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-3">
            <h2 className="headline-sm text-[20px] text-[#161616] flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#15803D]" />
              Material QC Log (8 Categories · 60+ Brands)
            </h2>
            {materialQC.map((qc) => (
              <div key={qc.id} className="rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3.5 text-xs space-y-1">
                <div className="flex justify-between font-bold text-[#161616]">
                  <span>{qc.category} — {qc.brand}</span>
                  <span className={qc.status === 'verified' ? 'text-[#15803D]' : 'text-amber-700'}>
                    {qc.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-[#6E6A64]">Agreed: {qc.agreedSpec}</p>
                <p className="text-[#6E6A64]">Delivered: {qc.deliveredSpec}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-3">
            <h2 className="headline-sm text-[20px] text-[#161616] flex items-center gap-2">
              <Wrench className="h-5 w-5 text-[#C8543A]" />
              Pre / Post Property Scan &amp; Snags
            </h2>
            {propertyScans.map((ps) => (
              <div key={ps.id} className="rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3.5 text-xs space-y-1">
                <div className="flex justify-between font-bold text-[#161616]">
                  <span>{ps.area} ({ps.severity} priority)</span>
                  <span className={ps.finalStatus === 'Resolved' ? 'text-[#15803D]' : 'text-red-700'}>
                    {ps.finalStatus}
                  </span>
                </div>
                <p className="text-[#6E6A64]">{ps.initialFinding}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Credits */}
      {tab === 'wallet' && (
        <div className="mt-6 rounded-2xl border border-[#EAE8E3] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="headline-sm text-[20px] text-[#161616]">AI Credit Ledger</h2>
            <span className="font-mono text-2xl font-bold text-[#15803D]">₹{credits}</span>
          </div>
          <div className="divide-y divide-[#EAE8E3] text-xs">
            {creditLedger.map((tx) => (
              <div key={tx.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#161616]">{tx.description}</p>
                  <p className="text-[#6E6A64]">{tx.timestamp}</p>
                </div>
                <span
                  className={`font-mono font-bold ${
                    tx.amount >= 0 ? 'text-[#15803D]' : 'text-[#C8543A]'
                  }`}
                >
                  {tx.amount >= 0 ? `+₹${tx.amount}` : `-₹${Math.abs(tx.amount)}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
