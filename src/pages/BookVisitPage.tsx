import React, { useState } from 'react';
import { CalendarCheck, CheckCircle2, Lock, MapPin, ShieldCheck, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CITIES } from '../data/mockData';
import type { ProjectStage } from '../types/heybuddy';

export const BookVisitPage: React.FC = () => {
  const { addVisitBooking, visitBookings, cancelVisitBooking, selectedCitySlug } = useApp();
  const visitCities = CITIES.filter((c) => c.homeVisitSupported);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(
    visitCities.find((c) => c.slug === selectedCitySlug)?.name || 'Gurgaon'
  );
  const [locality, setLocality] = useState('');
  const [homeType, setHomeType] = useState('3BHK Apartment');
  const [stage, setStage] = useState<ProjectStage>('keys_in_hand');
  const [preferredDate, setPreferredDate] = useState('2026-12-05');
  const [preferredSlot, setPreferredSlot] = useState('11:00 AM – 12:30 PM');
  const [notes, setNotes] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const booking = addVisitBooking({
      name,
      phone,
      city,
      locality,
      homeType,
      stage,
      preferredDate,
      preferredSlot,
      notes,
    });
    setSubmittedId(booking.id);
    setLocality('');
    setNotes('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#15803D]">
            <CalendarCheck className="h-3.5 w-3.5" /> Free 60–90 Min Executive Visit
          </span>
          <h1 className="mt-3 headline-lg text-[#161616] sm:text-4xl">
            Book a Free Home Visit
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6E6A64]">
            We measure your rooms, check for dampness or wiring snags, capture your budget &amp; style, and build one Master Brief you approve before any studio sees it.
          </p>

          {submittedId && (
            <div className="mt-6 rounded-2xl border border-[#15803D]/30 bg-[#F0FDF4] p-5 text-[#161616]">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-bold text-sm">Visit Confirmed (Ref #{submittedId})</h2>
                  <p className="mt-1 text-xs text-[#6E6A64]">
                    Our executive will message you on WhatsApp to confirm the exact arrival window. After the visit, you&apos;ll review and approve your Master Brief in{' '}
                    <Link to="/projects" className="font-semibold text-[#15803D] underline">
                      My Projects
                    </Link>.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-6 rounded-2xl border border-[#EAE8E3] bg-white p-6 shadow-2xs space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bv-name" className="block text-xs font-semibold text-[#161616] mb-1">
                  Full Name
                </label>
                <input
                  id="bv-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rohan Kapoor"
                  className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="bv-phone" className="block text-xs font-semibold text-[#161616] mb-1">
                  Mobile Number (+91)
                </label>
                <input
                  id="bv-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98110 12345"
                  className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bv-city" className="block text-xs font-semibold text-[#161616] mb-1">
                  City (Live Visit Coverage)
                </label>
                <select
                  id="bv-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
                >
                  {visitCities.map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bv-loc" className="block text-xs font-semibold text-[#161616] mb-1">
                  Locality / Society Name
                </label>
                <input
                  id="bv-loc"
                  required
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="e.g., DLF Phase 4 / Sector 57"
                  className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bv-type" className="block text-xs font-semibold text-[#161616] mb-1">
                  Home Type
                </label>
                <select
                  id="bv-type"
                  value={homeType}
                  onChange={(e) => setHomeType(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
                >
                  <option>2BHK Apartment</option>
                  <option>3BHK Apartment</option>
                  <option>4BHK / Penthouse</option>
                  <option>Builder Floor / Villa</option>
                </select>
              </div>
              <div>
                <label htmlFor="bv-stage" className="block text-xs font-semibold text-[#161616] mb-1">
                  Project Stage
                </label>
                <select
                  id="bv-stage"
                  value={stage}
                  onChange={(e) => setStage(e.target.value as ProjectStage)}
                  className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
                >
                  <option value="keys_in_hand">Keys in hand (new flat)</option>
                  <option value="builder_handover">Awaiting builder handover</option>
                  <option value="renovation_occupied">Renovating while living at home</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bv-date" className="block text-xs font-semibold text-[#161616] mb-1">
                  Preferred Date
                </label>
                <input
                  id="bv-date"
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="bv-slot" className="block text-xs font-semibold text-[#161616] mb-1">
                  Preferred 90-Min Slot
                </label>
                <select
                  id="bv-slot"
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2.5 text-sm"
                >
                  <option>10:00 AM – 11:30 AM</option>
                  <option>11:00 AM – 12:30 PM</option>
                  <option>2:30 PM – 4:00 PM</option>
                  <option>4:30 PM – 6:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="bv-notes" className="block text-xs font-semibold text-[#161616] mb-1">
                Key priorities (optional)
              </label>
              <textarea
                id="bv-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Modular kitchen, pooja unit, elderly-friendly bathroom"
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3.5 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#161616] py-3 text-sm font-semibold text-white hover:bg-[#6E6A64] transition-colors cursor-pointer"
            >
              Confirm Free Home Visit
            </button>
          </form>
        </div>

        {/* Right Info & Scheduled Visits */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#EAE8E3] bg-white p-6 space-y-4">
            <h2 className="headline-sm text-[20px] text-[#161616]">
              What happens during the visit
            </h2>
            <ul className="space-y-3 text-xs text-[#6E6A64]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C8543A] shrink-0 mt-0.5" />
                <span>Room-by-room dimensions &amp; initial dampness/electrical/plumbing scan.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="h-4 w-4 text-[#15803D] shrink-0 mt-0.5" />
                <span>Your phone number is never shared with studios during quoting.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#15803D] shrink-0 mt-0.5" />
                <span>Outside our 7 live-visit cities? Use our AI Design &amp; Brief tool from anywhere in India.</span>
              </li>
            </ul>
          </div>

          {visitBookings.length > 0 && (
            <div className="rounded-2xl border border-[#EAE8E3] bg-white p-6">
              <h3 className="font-grotesk text-[18px] font-semibold text-[#161616] mb-3">
                Your Scheduled Visits
              </h3>
              <div className="space-y-3">
                {visitBookings.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#161616]">
                        {b.city} · {b.locality}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          b.status === 'cancelled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-[#F0FDF4] text-[#15803D]'
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[#6E6A64]">
                      {b.preferredDate} · {b.preferredSlot} · {b.homeType}
                    </p>
                    {b.status === 'scheduled' && (
                      <button
                        type="button"
                        onClick={() => cancelVisitBooking(b.id)}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 hover:underline cursor-pointer"
                      >
                        <XCircle className="h-3.5 w-3.5" /> Cancel visit
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
