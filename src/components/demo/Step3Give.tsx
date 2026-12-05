import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { Campaign } from '../../types';

interface Step3GiveProps {
  campaign: Campaign;
  onBack: () => void;
  onConfirmDonation: (amount: number) => void;
}

const PRESET_AMOUNTS = [2000, 5000, 10000];

export const Step3Give: React.FC<Step3GiveProps> = ({
  campaign,
  onBack,
  onConfirmDonation,
}) => {
  const [amountInput, setAmountInput] = useState<string>('5000');
  const [error, setError] = useState<string>('');

  const parsedAmount = Number(amountInput.replace(/,/g, '').trim());
  const isValidAmount = Number.isFinite(parsedAmount) && parsedAmount >= 500;

  const handleSelectPreset = (preset: number) => {
    setAmountInput(String(preset));
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidAmount) {
      setError('Please enter a demo donation amount of at least ₦500.');
      return;
    }
    setError('');
    onConfirmDonation(Math.round(parsedAmount));
  };

  const projectedRaised = Math.min(
    campaign.goalAmount,
    campaign.raisedAmount + (isValidAmount ? Math.round(parsedAmount) : 0)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#C98A3D]">Step 3 of 4</div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1B4332]">
            Choose your contribution
          </h2>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="self-start sm:self-auto min-h-[40px] px-3.5 py-2 text-xs font-semibold text-[#1B4332] bg-white border border-slate-300 hover:border-[#1B4332] rounded-md inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Profile</span>
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Preset Buttons & Always-Visible Custom Input */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-md p-5 sm:p-7 space-y-6">
          <div className="space-y-3">
            <div className="text-sm font-bold text-[#1B4332]">Quick preset amounts</div>
            <div className="grid grid-cols-3 gap-3">
              {PRESET_AMOUNTS.map((preset) => {
                const isActive = Number(amountInput) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`min-h-[48px] px-3 py-2.5 rounded-md border text-sm font-bold font-mono transition-colors ${
                      isActive
                        ? 'bg-[#1B4332] text-white border-[#1B4332]'
                        : 'bg-white text-[#1B4332] border-slate-300 hover:border-[#1B4332]'
                    }`}
                  >
                    ₦{preset.toLocaleString()}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="custom-donation-amount"
              className="block text-sm font-bold text-[#1B4332]"
            >
              Custom amount (₦)
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold font-mono text-slate-500"
              >
                ₦
              </span>
              <input
                id="custom-donation-amount"
                type="number"
                min={500}
                step={100}
                inputMode="numeric"
                value={amountInput}
                onChange={(e) => {
                  setAmountInput(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter amount (e.g. 7500)"
                className="w-full min-h-[48px] pl-8 pr-4 py-2.5 text-base font-semibold text-[#1B4332] font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20"
              />
            </div>
            <p className="text-xs text-slate-500">
              Minimum demo amount is <span className="font-mono">₦500</span>. This is a preview simulation; no real funds are charged.
            </p>
            {error && (
              <p className="text-xs font-medium text-red-600" role="alert">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Right: Direct-to-Organizer Summary */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-md p-5 sm:p-6 space-y-5">
          <div className="flex items-start gap-3 pb-4 border-b border-slate-200">
            <div className="w-9 h-9 rounded-md bg-[#F8FAFC] border border-slate-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold text-[#1B4332]">
                Direct-to-Organizer Allocation
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                100% of your simulated contribution goes directly toward{' '}
                <strong className="text-[#1B4332]">{campaign.organizerName}</strong>’s verified need—no middlemen or cash handouts.
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Recipient organizer</span>
              <span className="font-semibold text-[#1B4332] text-right">
                {campaign.organizerName}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Your contribution</span>
              <span className="font-bold text-[#1B4332] font-mono">
                ₦{isValidAmount ? Math.round(parsedAmount).toLocaleString() : '0'}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Platform disbursement fee</span>
              <span className="font-semibold text-[#1B4332] font-mono">₦0</span>
            </div>
            <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between text-sm font-bold text-[#1B4332]">
              <span>New campaign total</span>
              <span className="font-mono">
                ₦{projectedRaised.toLocaleString()} / ₦{campaign.goalAmount.toLocaleString()}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-5 py-3 bg-[#1B4332] hover:bg-[#143326] text-white font-semibold text-sm rounded-md transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Simulate Direct Donation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
};
