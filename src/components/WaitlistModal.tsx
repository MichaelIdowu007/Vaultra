import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { WaitlistSector } from '../types';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SECTOR_OPTIONS: WaitlistSector[] = [
  'All of the above',
  'Agriculture',
  'Healthcare',
  'Education',
];

export const WaitlistModal: React.FC<WaitlistModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState<WaitlistSector>('All of the above');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setEmail('');
    setSector('All of the above');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md bg-white border border-slate-200 rounded-md shadow-xl p-6 sm:p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close waitlist modal"
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-md text-slate-500 hover:text-[#1B4332] hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332]"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="space-y-1.5 pr-8">
              <div className="text-xs font-semibold text-[#C98A3D]">Early Access</div>
              <h2
                id="waitlist-modal-title"
                className="text-xl font-bold text-[#1B4332] tracking-tight"
              >
                Join the Vaultra waitlist
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Get early access when verified fundraising campaigns launch across key community needs.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="waitlist-email"
                  className="block text-xs font-semibold text-[#1B4332] mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#1B4332] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20"
                />
                {error && (
                  <p className="mt-1.5 text-xs text-red-600 font-medium" role="alert">
                    {error}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="waitlist-sector"
                  className="block text-xs font-semibold text-[#1B4332] mb-1.5"
                >
                  Which sector are you most excited to support?
                </label>
                <select
                  id="waitlist-sector"
                  value={sector}
                  onChange={(e) => setSector(e.target.value as WaitlistSector)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-[#1B4332] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20"
                >
                  {SECTOR_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold text-slate-600 hover:text-[#1B4332] border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-md transition-colors whitespace-nowrap"
              >
                Join Waitlist
              </button>
            </div>
          </form>
        ) : (
          <div className="py-4 text-center space-y-4">
            <div className="w-12 h-12 rounded-md bg-[#1B4332]/10 text-[#1B4332] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-[#1B4332]">You’re on the waitlist</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We’ve reserved an early-access invite for{' '}
                <span className="font-semibold text-[#1B4332]">{email}</span> with focus on{' '}
                <span className="font-semibold text-[#1B4332]">{sector}</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full min-h-[44px] px-5 py-2.5 bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-semibold rounded-md transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
