import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Quote, ShieldCheck } from 'lucide-react';
import { Campaign } from '../../types';

interface Step2ProfileProps {
  campaign: Campaign;
  onBack: () => void;
  onContinue: () => void;
}

export const Step2Profile: React.FC<Step2ProfileProps> = ({
  campaign,
  onBack,
  onContinue,
}) => {
  const [imgError, setImgError] = useState(false);

  const progressPct = Math.min(
    100,
    Math.round((campaign.raisedAmount / campaign.goalAmount) * 100)
  );
  const remainingAmount = Math.max(0, campaign.goalAmount - campaign.raisedAmount);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#C98A3D]">Step 2 of 4</div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1B4332]">
            Inspect organizer need & verification
          </h2>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="self-start sm:self-auto min-h-[40px] px-3.5 py-2 text-xs font-semibold text-[#1B4332] bg-white border border-slate-300 hover:border-[#1B4332] rounded-md inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Choose Another Campaign</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Campaign Context & Photo */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-md overflow-hidden">
          <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
            {!imgError ? (
              <img
                src={campaign.imageUrl}
                alt={campaign.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#F8FAFC] text-[#1B4332] p-6 text-center">
                <ShieldCheck className="w-8 h-8 text-[#C98A3D]" aria-hidden="true" />
                <span className="text-sm font-semibold">{campaign.title}</span>
              </div>
            )}
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
              <span className="font-semibold text-[#C98A3D]">{campaign.sector}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                {campaign.location}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-[#1B4332] leading-snug">
                {campaign.title}
              </h3>
              <p className="text-xs text-slate-600">
                {campaign.organizerName} · {campaign.organizerRole}
              </p>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{campaign.story}</p>

            <div className="pt-3 border-t border-slate-200 space-y-2">
              <div className="flex items-baseline justify-between text-xs">
                <span>
                  <strong className="text-base font-bold text-[#1B4332] font-mono">
                    ₦{campaign.raisedAmount.toLocaleString()}
                  </strong>{' '}
                  <span className="text-slate-500">
                    raised of{' '}
                    <span className="font-mono">
                      ₦{campaign.goalAmount.toLocaleString()}
                    </span>
                  </span>
                </span>
                <span className="font-semibold text-[#1B4332] font-mono">{progressPct}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-md overflow-hidden">
                <div
                  className="h-full bg-[#1B4332] rounded-md"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  <span className="font-mono">{campaign.supportersCount}</span> supporters
                </span>
                <span>
                  <span className="font-mono">₦{remainingAmount.toLocaleString()}</span> remaining
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Cost Breakdown & Verifier Quote */}
        <div className="lg:col-span-7 space-y-6">
          {/* Itemized Need & Cost Breakdown */}
          <div className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-base font-bold text-[#1B4332]">
                  Itemized Need & Cost Breakdown
                </h3>
                <p className="text-xs text-slate-500">
                  Funds are allocated strictly to these verified line items.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#1B4332]">
                Total Goal:{' '}
                <span className="font-mono">₦{campaign.goalAmount.toLocaleString()}</span>
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {campaign.costBreakdown.map((line) => (
                <div
                  key={line.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                >
                  <div>
                    <div className="font-semibold text-[#1B4332]">{line.item}</div>
                    <div className="text-xs text-slate-500">{line.quantity}</div>
                  </div>
                  <div className="font-bold text-[#1B4332] font-mono sm:text-right">
                    ₦{line.amount.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-sm font-bold text-[#1B4332]">
              <span>Verified Campaign Total</span>
              <span className="font-mono">₦{campaign.goalAmount.toLocaleString()}</span>
            </div>
          </div>

          {/* Verifier Quote Card */}
          <div className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1B4332]">
                <CheckCircle2 className="w-4 h-4 text-[#C98A3D]" aria-hidden="true" />
                <span>Independent Local Verification</span>
              </div>
              <span className="text-xs text-slate-500">{campaign.verifier.verifiedDate}</span>
            </div>

            <blockquote className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 space-y-2">
              <Quote className="w-4 h-4 text-[#C98A3D]" aria-hidden="true" />
              <p className="text-sm text-[#1B4332] leading-relaxed">
                “{campaign.verifier.quote}”
              </p>
            </blockquote>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
              <div>
                <span className="font-semibold text-[#1B4332]">{campaign.verifier.name}</span>
                <span aria-hidden="true"> · </span>
                <span>{campaign.verifier.role}</span>
              </div>
              <span className="text-slate-500">{campaign.verifier.organization}</span>
            </div>
          </div>

          {/* Primary Action */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onContinue}
              className="min-h-[48px] px-6 py-3 bg-[#1B4332] hover:bg-[#143326] text-white font-semibold text-sm rounded-md transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Proceed to Fund This Need</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
