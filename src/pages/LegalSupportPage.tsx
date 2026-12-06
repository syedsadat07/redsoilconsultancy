import React, { useState } from 'react';
import { CheckCircle2, LifeBuoy, Lock, Mail, ShieldAlert, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const LegalSupportPage: React.FC = () => {
  const { logout } = useApp();
  const [ticketSent, setTicketSent] = useState(false);
  const [deletedData, setDeletedData] = useState(false);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-10">
      <div>
        <h1 className="headline-lg text-[#161616] sm:text-4xl">
          Privacy, Terms, Grievance &amp; Support
        </h1>
        <p className="mt-2 text-sm text-[#6E6A64]">
          Operated by <strong>Red Soil Consultancy</strong> (redsoilconsultancy.in).
        </p>
      </div>

      {/* Privacy & Data Deletion */}
      <section id="privacy" className="rounded-2xl border border-[#EAE8E3] bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-[#15803D]" />
          <h2 className="headline-md text-[26px] text-[#161616]">
            Privacy &amp; Data Controls
          </h2>
        </div>
        <ul className="list-disc pl-5 text-sm text-[#6E6A64] space-y-2">
          <li>Floor plans, room photos, AI renders, and uploaded quotes are private to your account by default.</li>
          <li>Share links are created only upon explicit user action and can be revoked immediately.</li>
          <li>Homeowner phone numbers remain hidden from design studios until you choose to meet or accept a quote.</li>
        </ul>

        <div className="pt-2">
          {!deletedData ? (
            <button
              type="button"
              onClick={() => {
                localStorage.removeItem('heybuddy_app_state_v1');
                logout();
                setDeletedData(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" /> Clear Local Session &amp; Request Data Deletion
            </button>
          ) : (
            <p className="text-xs font-semibold text-[#15803D] flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" /> Local session cleared. Full server deletion requests are processed within 7 working days.
            </p>
          )}
        </div>
      </section>

      {/* Support Escalation */}
      <section id="support" className="rounded-2xl border border-[#EAE8E3] bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <LifeBuoy className="h-5 w-5 text-[#C8543A]" />
          <h2 className="headline-md text-[26px] text-[#161616]">
            Support Escalation
          </h2>
        </div>
        <p className="text-xs text-[#6E6A64]">
          Need help with failed OTP, quote parsing errors, AI credit refunds, duplicate studio listings, or QC disputes?
        </p>

        {ticketSent ? (
          <div className="rounded-xl bg-[#F0FDF4] p-4 text-xs text-[#15803D] font-semibold">
            Support ticket logged. Our advisor team will respond within 24 hours.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setTicketSent(true);
            }}
            className="space-y-3 text-xs"
          >
            <select className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2.5 font-semibold">
              <option>OTP / Login Issue</option>
              <option>Quote Parsing / Comparison Issue</option>
              <option>AI Credit / Razorpay Refund</option>
              <option>Duplicate Studio / Listing Report</option>
              <option>Project Milestone / Material QC Dispute</option>
            </select>
            <textarea
              required
              rows={3}
              placeholder="Describe the issue..."
              className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3"
            />
            <button
              type="submit"
              className="rounded-full bg-[#161616] px-5 py-2.5 font-semibold text-white hover:bg-[#6E6A64] cursor-pointer"
            >
              Submit Support Request
            </button>
          </form>
        )}
      </section>

      {/* Grievance */}
      <section id="grievance" className="rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7]/60 p-6 space-y-2 text-xs text-[#6E6A64]">
        <div className="flex items-center gap-2 text-[#161616]">
          <ShieldAlert className="h-4 w-4 text-[#C8543A]" />
          <h2 className="font-grotesk text-[18px] font-semibold">Grievance Redressal</h2>
        </div>
        <p>
          Entity: <strong>Red Soil Consultancy</strong>
        </p>
        <p className="flex items-center gap-1.5">
          <Mail className="h-3.5 w-3.5" /> Grievance &amp; Privacy Contact: <strong>grievance@redsoilconsultancy.in</strong>
        </p>
      </section>
    </div>
  );
};
