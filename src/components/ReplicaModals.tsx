import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Mail, MapPin, Phone, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CITIES } from '../data/mockData';

export const ContactModal: React.FC = () => {
  const { isContactOpen, closeContact } = useApp();
  if (!isContactOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact us"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[3px]"
      onClick={closeContact}
    >
      <div
        className="w-full max-w-[430px] rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl border border-[#EAE8E3] hbv-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[24px] font-bold text-[#161616]">
              Contact us
            </h2>
            <p className="text-[13.5px] text-[#6E6A64] mt-1 leading-relaxed">
              Questions, partnerships, or want to visit — here&apos;s where to find us.
            </p>
          </div>
          <button
            type="button"
            onClick={closeContact}
            aria-label="Close contact modal"
            className="w-8 h-8 rounded-lg border border-[#EAE8E3] hover:bg-[#F7F6F3] flex items-center justify-center text-[#57534E] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          <div className="rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7] p-4 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#FCEAE5] text-[#C8543A] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#78716C]">
                OUR OFFICE
              </div>
              <div className="text-[14px] font-medium text-[#161616] mt-0.5 leading-snug">
                8th floor, Groovy Optiva, Sector 68, Noida
              </div>
              <a
                href="https://maps.google.com/?q=Groovy+Optiva+Sector+68+Noida"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#C8543A] hover:underline mt-1.5"
              >
                View on map <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <a
            href="tel:+919717292661"
            className="rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7] hover:border-[#D6D1C9] p-4 flex items-center gap-3.5 transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FCEAE5] text-[#C8543A] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#78716C]">
                CALL US
              </div>
              <div className="text-[14px] font-medium text-[#161616] mt-0.5">
                +91 97172 92661
              </div>
            </div>
          </a>

          <a
            href="mailto:admin@redsoilconsultancy.in"
            className="rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7] hover:border-[#D6D1C9] p-4 flex items-center gap-3.5 transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FCEAE5] text-[#C8543A] flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#78716C]">
                EMAIL
              </div>
              <div className="text-[14px] font-medium text-[#161616] mt-0.5">
                admin@redsoilconsultancy.in
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export const FreeVisitModal: React.FC = () => {
  const { isFreeVisitOpen, closeFreeVisit, addVisitBooking } = useApp();
  const [city, setCity] = useState('Gurgaon');
  const [config, setConfig] = useState('3BHK Apartment');
  const [locality, setLocality] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isFreeVisitOpen) setSubmitted(false);
  }, [isFreeVisitOpen]);

  if (!isFreeVisitOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addVisitBooking({
      name: 'Homeowner',
      phone,
      city,
      locality,
      homeType: config,
      stage: 'keys_in_hand',
      preferredDate: 'Next available slot',
      preferredSlot: '11:00 AM – 12:30 PM',
      notes: 'Booked via quick visit modal',
    });
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a free home visit"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[3px]"
      onClick={closeFreeVisit}
    >
      <div
        className="w-full max-w-[460px] rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl border border-[#EAE8E3] hbv-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono-label text-[10.5px] uppercase tracking-[0.14em] text-[#C8543A]">
              01 · ONE FREE VISIT
            </div>
            <h2 className="font-display text-[23px] font-bold text-[#161616] mt-1">
              Book your free architect visit
            </h2>
          </div>
          <button
            type="button"
            onClick={closeFreeVisit}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-[#F4F4F2] hover:bg-[#EAE8E3] flex items-center justify-center text-[#57534E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl bg-[#FAF9F7] border border-[#EAE8E3] p-5 text-center">
            <CheckCircle2 className="w-10 h-10 text-[#15803D] mx-auto" />
            <h3 className="font-display text-[18px] font-bold text-[#161616] mt-3">
              Visit request captured
            </h3>
            <p className="text-[13.5px] text-[#6E6A64] mt-1.5 leading-relaxed">
              A Red Soil Consultancy executive for <strong>{city}</strong> ({config}
              {locality ? ` · ${locality}` : ''}) will confirm your 60–90 min slot via WhatsApp.
            </p>
            <button
              type="button"
              onClick={closeFreeVisit}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#161616] text-white text-[13px] font-medium cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono-label text-[10px] uppercase tracking-wider text-[#6E6A64] mb-1">
                  City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-[#DFDBD4] px-3 py-2.5 text-[13.5px] text-[#161616] bg-white focus:outline-none focus:border-[#161616]"
                >
                  {CITIES.map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono-label text-[10px] uppercase tracking-wider text-[#6E6A64] mb-1">
                  Home size
                </label>
                <select
                  value={config}
                  onChange={(e) => setConfig(e.target.value)}
                  className="w-full rounded-xl border border-[#DFDBD4] px-3 py-2.5 text-[13.5px] text-[#161616] bg-white focus:outline-none focus:border-[#161616]"
                >
                  <option>2BHK Apartment</option>
                  <option>3BHK Apartment</option>
                  <option>4BHK / Villa</option>
                  <option>1BHK / Studio</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono-label text-[10px] uppercase tracking-wider text-[#6E6A64] mb-1">
                Locality / Society
              </label>
              <input
                type="text"
                required
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="e.g., DLF Phase 4 or Whitefield"
                className="w-full rounded-xl border border-[#DFDBD4] px-3.5 py-2.5 text-[13.5px] text-[#161616] focus:outline-none focus:border-[#161616]"
              />
            </div>

            <div>
              <label className="block font-mono-label text-[10px] uppercase tracking-wider text-[#6E6A64] mb-1">
                Mobile number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98xxx xxxxx"
                className="w-full rounded-xl border border-[#DFDBD4] px-3.5 py-2.5 text-[13.5px] text-[#161616] focus:outline-none focus:border-[#161616]"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 rounded-full bg-[#161616] hover:bg-[#2E2C29] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule free visit</span>
            </button>
            <p className="text-[11.5px] text-center text-[#78716C]">
              Zero obligation. Your phone number is never shared without approval.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
