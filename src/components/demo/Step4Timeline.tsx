import React, { useState } from 'react';
import { Camera, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { Campaign, TimelineStep } from '../../types';

interface Step4TimelineProps {
  campaign: Campaign;
  donationAmount: number;
  timelineSteps: TimelineStep[];
  onResetDemo: () => void;
  onOpenWaitlist: () => void;
}

export const Step4Timeline: React.FC<Step4TimelineProps> = ({
  campaign,
  donationAmount,
  timelineSteps,
  onResetDemo,
  onOpenWaitlist,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#C98A3D]">
            <CheckCircle2 className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
            <span>Step 4 of 4 · Impact Tracking Complete</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#1B4332]">
            <span className="font-mono">₦{donationAmount.toLocaleString()}</span> allocated directly to {campaign.organizerName}
          </h2>
          <p className="text-sm text-slate-600">
            Track how Vaultra routes funds from escrow through delivery confirmation and uploaded proof.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetDemo}
          className="self-start sm:self-auto min-h-[40px] px-3.5 py-2 text-xs font-semibold text-[#1B4332] bg-white border border-slate-300 hover:border-[#1B4332] rounded-md inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Explore Another Campaign</span>
        </button>
      </div>

      {/* 4-Step Visual Tracker */}
      <div className="bg-white border border-slate-200 rounded-md p-5 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <h3 className="text-base font-bold text-[#1B4332]">
            Verification & Fulfillment Timeline
          </h3>
          <span className="text-xs font-semibold text-[#1B4332]">
            <span className="font-mono">4</span> of <span className="font-mono">4</span> milestones verified
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {timelineSteps.map((step) => (
            <div
              key={step.key}
              className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-md bg-[#1B4332] text-white text-xs font-bold inline-flex items-center justify-center font-mono">
                  {step.stepNumber}
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#C98A3D]">{step.subtitle}</div>
                <h4 className="text-sm font-bold text-[#1B4332]">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Proof Summary */}
      <div className="bg-white border border-slate-200 rounded-md p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-4 aspect-[4/3] bg-slate-100 rounded-md overflow-hidden border border-slate-200">
          {!imgError ? (
            <img
              src={campaign.imageUrl}
              alt={`Verified proof for ${campaign.title}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#F8FAFC] text-[#1B4332] p-4 text-center">
              <ShieldCheck className="w-7 h-7 text-[#C98A3D]" aria-hidden="true" />
              <span className="text-xs font-semibold">Verified Goal Proof</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1B4332]">
            <Camera className="w-4 h-4 text-[#C98A3D]" aria-hidden="true" />
            <span>Uploaded Proof of Goal Completion</span>
          </div>

          <h3 className="text-lg font-bold text-[#1B4332]">{campaign.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{campaign.proofSummary}</p>

          <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-slate-600">
              Signed off by <strong className="text-[#1B4332]">{campaign.verifier.name}</strong> ({campaign.verifier.organization})
            </div>

            <button
              type="button"
              onClick={onOpenWaitlist}
              className="min-h-[44px] px-5 py-2.5 bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              Join the Waitlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
