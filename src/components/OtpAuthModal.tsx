import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const OtpAuthModal: React.FC = () => {
  const { isAuthModalOpen, authMode, closeAuthModal, authReason, loginWithOtp } = useApp();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthModalOpen) {
      setStep('phone');
      setOtp('');
      setError('');
    }
  }, [isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const cleanPhone = phone.replace(/\D/g, '').slice(0, 10);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim().length < 4) {
      setError('Enter the 4–6 digit code (demo: 123456).');
      return;
    }
    setError('');
    loginWithOtp(cleanPhone);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="otp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[3px]"
      onClick={closeAuthModal}
    >
      <div
        className="w-full max-w-[420px] rounded-[22px] bg-white p-6 sm:p-7 shadow-2xl border border-[#EAE8E3] hbv-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#6E6A64]">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded border border-[#D6D1C9] text-[10px] font-bold text-[#C8543A]">
              R
            </span>
            <span>
              {authMode === 'signup' ? 'SIGN UP · RED SOIL CONSULTANCY' : 'LOG IN · RED SOIL CONSULTANCY'}
            </span>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close login modal"
            className="w-8 h-8 rounded-full bg-[#F4F4F2] hover:bg-[#EAE8E3] flex items-center justify-center text-[#57534E] cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 'phone' ? (
          <form onSubmit={handleSendOtp}>
            <h2 id="otp-modal-title" className="font-display text-[25px] font-bold text-[#161616] leading-tight">
              What&apos;s your phone number?
            </h2>
            <p className="text-[13.5px] text-[#6E6A64] mt-2 leading-relaxed">
              {authReason ||
                "We'll send a one-time code to sign you in. Same number across devices = same designs & ₹30 welcome credit."}
            </p>

            <div className="mt-5 flex items-center rounded-xl border border-[#DFDBD4] focus-within:border-[#161616] px-3.5 py-3 transition-colors bg-white">
              <span className="text-[14px] font-medium text-[#161616] pr-2.5 border-r border-[#EAE8E3] mr-3">
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                autoFocus
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98xxx xxxxx"
                className="w-full text-[14.5px] text-[#161616] placeholder:text-[#B0AAA2] focus:outline-none"
              />
            </div>

            {error && <p className="text-[12px] text-[#C8543A] mt-2">{error}</p>}

            <p className="text-[12px] text-[#6E6A64] mt-4">
              Privacy guarantee: Your phone stays hidden from studios until you shortlist &amp; choose to meet.
            </p>

            <button
              type="submit"
              className={`w-full mt-4 py-3 rounded-xl text-[14px] font-semibold text-white transition-colors cursor-pointer ${
                cleanPhone.length === 10
                  ? 'bg-[#C8543A] hover:bg-[#B2452D]'
                  : 'bg-[#DFB5AB] hover:bg-[#D59E92]'
              }`}
            >
              Send code
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <h2 id="otp-modal-title" className="font-display text-[24px] font-bold text-[#161616] leading-tight">
              Enter verification code
            </h2>
            <p className="text-[13.5px] text-[#6E6A64] mt-2">
              Sent to <strong className="text-[#161616]">+91 {cleanPhone}</strong>. Use{' '}
              <span className="font-mono-label text-[#C8543A]">123456</span> for demo preview.
            </p>

            <input
              type="text"
              inputMode="numeric"
              autoFocus
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              className="w-full mt-5 rounded-xl border border-[#DFDBD4] focus:border-[#161616] px-4 py-3 text-center font-mono-label text-[18px] tracking-[0.28em] text-[#161616] focus:outline-none"
            />

            {error && <p className="text-[12px] text-[#C8543A] mt-2">{error}</p>}

            <div className="flex gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="px-4 py-3 rounded-xl border border-[#EAE8E3] text-[13px] font-medium text-[#57534E] hover:bg-[#F7F6F3] cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl bg-[#C8543A] hover:bg-[#B2452D] text-[14px] font-semibold text-white cursor-pointer"
              >
                Verify &amp; continue
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
