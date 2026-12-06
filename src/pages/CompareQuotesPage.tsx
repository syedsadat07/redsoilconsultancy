import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileSpreadsheet,
  Link2,
  Lock,
  Printer,
  ShieldCheck,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_COMPARISON_ROWS, SAMPLE_QUOTE_DOCS } from '../data/mockData';

export const CompareQuotesPage: React.FC = () => {
  const { userPhone, openAuthModal } = useApp();

  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; sizeMb: number }[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [analysisReady, setAnalysisReady] = useState(true); // Show rich sample report by default, or re-run on upload
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [shareLink, setShareLink] = useState<string | null>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (uploadedFiles.length + files.length > 4) {
      setUploadError('You can compare 1 to 4 quote documents at a time.');
      return;
    }

    for (const f of files) {
      const mb = f.size / (1024 * 1024);
      if (mb > 25) {
        setUploadError(`"${f.name}" exceeds the 25 MB per-file limit.`);
        return;
      }
    }

    setUploadError(null);
    setUploadedFiles((prev) => [
      ...prev,
      ...files.map((f) => ({ name: f.name, sizeMb: Number((f.size / (1024 * 1024)).toFixed(2)) })),
    ]);
  };

  const handleRunAnalysis = () => {
    if (!userPhone) {
      openAuthModal('Verify your mobile number via OTP to run quote comparison. Uploaded quotes stay private by default.');
      return;
    }
    setAnalysisReady(true);
  };

  const whatsappQuestions = [
    {
      id: 'wa-a',
      studio: 'Questions for Quote A (Studio Alpha)',
      text: 'Hi, reviewing your BOQ: 1) Can you quote BWP 710 ply + Hettich soft-close for the kitchen instead of MR ply + Ebco? 2) Please confirm exact 18% GST amount and whether chimney/hob installation is excluded.',
    },
    {
      id: 'wa-b',
      studio: 'Questions for Quote B (Studio Beta)',
      text: 'Hi, reviewing your estimate: 1) Your Master Bedroom wardrobe is measured at 104 sq.ft vs 92 sq.ft in another quote—can you share the elevation height/width split? 2) Confirm if civil wall modifications are billed separately.',
    },
    {
      id: 'wa-c',
      studio: 'Questions for Quote C (Local Contractor)',
      text: 'Hi, your sheet lists scope only without item rates or brands. Could you share: 1) Plywood brand & IS grade (BWP 710 vs MR), 2) Hardware brand, 3) Whether false ceiling & electrical shifting are included, and 4) GST terms?',
    },
  ];

  const copyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatINR = (v: number | null) =>
    v === null
      ? '—'
      : new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
          maximumFractionDigits: 0,
        }).format(v);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#15803D]">
          <ShieldCheck className="h-3.5 w-3.5" /> Free · Neutral · Works for Outside Quotes
        </span>
        <h1 className="mt-2 headline-lg text-[#161616] sm:text-4xl">
          Compare Designer Quotations
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#6E6A64]">
          Upload 1 quote for a deep audit or 2–4 quotes side by side (PDF, phone photos, Excel, or Word up to 25 MB each). We never rank, recommend, or declare a winner—we show you the exact scope, brand, area, and GST differences.
        </p>
      </div>

      {/* Upload Box */}
      <div className="mt-6 rounded-2xl border border-[#EAE8E3] bg-white p-6 shadow-2xs no-print">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#EAE8E3] bg-[#FAF9F7] p-6 text-center cursor-pointer hover:border-[#15803D]">
              <UploadCloud className="h-7 w-7 text-[#15803D]" />
              <span className="mt-2 text-sm font-semibold text-[#161616]">
                Drop 1–4 Quotes (PDF, JPG/PNG, XLSX, DOCX · Max 25 MB/file)
              </span>
              <span className="mt-1 text-xs text-[#6E6A64]">
                Private by default · Never shared with designers
              </span>
              <input
                type="file"
                multiple
                accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,image/*"
                onChange={handleFiles}
                className="hidden"
              />
            </label>
            {uploadError && (
              <p className="mt-2 text-xs font-medium text-red-700 flex items-center gap-1">
                <AlertCircle className="h-3.5 w-3.5" /> {uploadError}
              </p>
            )}
            {uploadedFiles.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {uploadedFiles.map((f, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE8E3] bg-[#FAF9F7] px-2.5 py-1 text-xs"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5 text-[#15803D]" />
                    {f.name} ({f.sizeMb} MB)
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3.5 text-xs text-[#6E6A64] flex items-start gap-2">
              <Lock className="h-4 w-4 text-[#15803D] shrink-0 mt-0.5" />
              <span>
                <strong>OTP &amp; Privacy:</strong> Mobile OTP verification is required before parsing to enforce fair-use limits and keep your uploaded BOQs encrypted and private.
              </span>
            </div>
            <button
              type="button"
              onClick={handleRunAnalysis}
              className="w-full rounded-xl bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              {uploadedFiles.length > 0 ? 'Analyze Uploaded Quotes' : 'View Sample 3-Quote Report Below'}
            </button>
          </div>
        </div>
      </div>

      {/* Comparison Report */}
      {analysisReady && (
        <div className="mt-8 space-y-6">
          {/* Report Actions Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7]/70 p-4 sm:px-5 sm:py-4 no-print">
            <div>
              <h2 className="headline-sm text-[20px] text-[#161616]">
                Neutral Comparison Report (Sample 3BHK Quotes)
              </h2>
              <p className="text-xs text-[#6E6A64]">
                Private to your account. No studio is ranked or recommended.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#EAE8E3] bg-white px-3.5 py-2 text-xs font-semibold text-[#161616] hover:bg-[#FAF9F7] cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" /> Download PDF / Print
              </button>

              {!shareLink ? (
                <button
                  type="button"
                  onClick={() =>
                    setShareLink(`https://redsoilconsultancy.in/share/cmp-${Math.random().toString(36).slice(2, 8)}`)
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#161616] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#6E6A64] cursor-pointer"
                >
                  <Link2 className="h-3.5 w-3.5" /> Create Optional Share Link
                </button>
              ) : (
                <div className="flex items-center justify-between gap-2 rounded-full border border-[#15803D]/30 bg-[#F0FDF4] px-3 py-1.5 text-xs">
                  <span className="font-mono text-[#15803D] truncate max-w-36 sm:max-w-44">{shareLink}</span>
                  <button
                    type="button"
                    onClick={() => copyText('share', shareLink)}
                    className="font-semibold text-[#161616] underline cursor-pointer"
                  >
                    {copiedId === 'share' ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShareLink(null)}
                    aria-label="Revoke share link"
                    className="text-red-700 hover:text-red-900 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quote Summary Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {SAMPLE_QUOTE_DOCS.map((doc) => (
              <div
                key={doc.id}
                className="rounded-2xl border border-[#EAE8E3] bg-white p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-[#161616]">{doc.studioLabel}</h3>
                  {doc.isScopeOnly && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                      Scope-Only Doc
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-mono text-[#6E6A64]">{doc.fileName}</p>
                <p className="font-mono text-2xl font-bold text-[#161616]">
                  {doc.declaredTotal !== null ? formatINR(doc.declaredTotal) : 'No prices listed'}
                </p>
                <p className="text-xs text-[#6E6A64]">
                  GST: <strong>{doc.gstIncluded ? 'Included' : doc.isScopeOnly ? 'Unstated' : '18% Extra'}</strong> · Timeline:{' '}
                  <strong>{doc.timelineWeeks ? `${doc.timelineWeeks} weeks` : 'Unstated'}</strong>
                </p>
                <div className="pt-2 border-t border-[#EAE8E3]">
                  <p className="text-[11px] font-semibold text-[#161616]">Notable Exclusions:</p>
                  <ul className="mt-1 list-disc pl-4 text-[11px] text-[#6E6A64] space-y-0.5">
                    {doc.exclusions.map((ex) => (
                      <li key={ex}>{ex}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Normalized Line-by-Line Table */}
          <div className="rounded-2xl border border-[#EAE8E3] bg-white p-4 sm:p-5">
            <h3 className="headline-sm text-[20px] text-[#161616] mb-2 sm:mb-4">
              Normalized Line-by-Line Alignment
            </h3>
            <p className="sm:hidden text-[11px] text-[#6E6A64] mb-3">← Scroll table horizontally to compare items →</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[640px]">
              <thead>
                <tr className="border-b border-[#EAE8E3] text-[#6E6A64]">
                  <th className="py-2.5 pr-4">Item &amp; Discrepancy Driver</th>
                  <th className="py-2.5 pr-4">Quote A (Alpha)</th>
                  <th className="py-2.5 pr-4">Quote B (Beta)</th>
                  <th className="py-2.5 pr-4">Quote C (Scope-Only)</th>
                  <th className="py-2.5">Neutral Observation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE8E3]">
                {SAMPLE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.id} className="align-top">
                    <td className="py-3.5 pr-4 min-w-44">
                      <span className="font-bold text-[#161616] block">{row.item}</span>
                      <span className="mt-1 inline-block rounded bg-[#FAF9F7] px-2 py-0.5 text-[10px] font-semibold text-[#C8543A]">
                        Driver: {row.discrepancyReason}
                      </span>
                    </td>
                    {(['q-a', 'q-b', 'q-c'] as const).map((qid) => {
                      const v = row.values[qid];
                      return (
                        <td key={qid} className="py-3.5 pr-4 min-w-40">
                          <p className="font-mono font-semibold text-[#161616]">
                            {v.total !== null ? formatINR(v.total) : v.qty}
                          </p>
                          <p className="text-[11px] text-[#6E6A64]">{v.spec}</p>
                        </td>
                      );
                    })}
                    <td className="py-3.5 min-w-52 text-[#6E6A64] leading-relaxed">
                      {row.neutralNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>

          {/* Copyable WhatsApp Questions */}
          <div className="rounded-2xl border border-[#EAE8E3] bg-white p-6">
            <h3 className="headline-sm text-[20px] text-[#161616]">
              Neutral Questions to Ask Each Designer (Copy to WhatsApp)
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {whatsappQuestions.map((wq) => (
                <div
                  key={wq.id}
                  className="flex flex-col justify-between rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-4 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#161616]">{wq.studio}</p>
                    <p className="mt-2 leading-relaxed text-[#6E6A64]">{wq.text}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(wq.id, wq.text)}
                    className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#EAE8E3] bg-white py-2 font-semibold text-[#161616] hover:border-[#15803D] cursor-pointer"
                  >
                    {copiedId === wq.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#15803D]" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy for WhatsApp
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
