import React from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Campaign, DemoStep, TimelineStep } from '../../types';
import { Step1Choose } from './Step1Choose';
import { Step2Profile } from './Step2Profile';
import { Step3Give } from './Step3Give';
import { Step4Timeline } from './Step4Timeline';

interface DemoFlowProps {
  campaigns: Campaign[];
  selectedCampaign: Campaign;
  currentStep: DemoStep;
  lastDonationAmount: number;
  timelineSteps: TimelineStep[];
  onSelectStep: (step: DemoStep) => void;
  onSelectCampaign: (campaignId: string) => void;
  onConfirmDonation: (amount: number) => void;
  onResetDemo: () => void;
  onBackToLanding: () => void;
  onOpenWaitlist: () => void;
}

const STEP_LABELS: { step: DemoStep; label: string }[] = [
  { step: 1, label: 'Choose' },
  { step: 2, label: 'Profile' },
  { step: 3, label: 'Give' },
  { step: 4, label: 'Timeline' },
];

export const DemoFlow: React.FC<DemoFlowProps> = ({
  campaigns,
  selectedCampaign,
  currentStep,
  lastDonationAmount,
  timelineSteps,
  onSelectStep,
  onSelectCampaign,
  onConfirmDonation,
  onResetDemo,
  onBackToLanding,
  onOpenWaitlist,
}) => {
  return (
    <div className="bg-[#F8FAFC] min-h-[calc(100vh-140px)] pb-16">
      {/* Demo Step Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToLanding}
            className="self-start sm:self-auto text-xs font-semibold text-slate-600 hover:text-[#1B4332] inline-flex items-center gap-1.5 py-1.5 min-h-[36px] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Overview</span>
          </button>

          <nav aria-label="Demo steps" className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
            {STEP_LABELS.map(({ step, label }) => {
              const isActive = step === currentStep;
              const isCompleted = step < currentStep;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => onSelectStep(step)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : isCompleted
                        ? 'bg-white text-[#1B4332] border-slate-300 hover:border-[#1B4332]'
                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:text-[#1B4332]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3.5 h-3.5 text-[#C98A3D]" aria-hidden="true" />
                  ) : (
                    <span className="font-mono">{step}.</span>
                  )}
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Active Step Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        {currentStep === 1 && (
          <Step1Choose
            campaigns={campaigns}
            selectedCampaignId={selectedCampaign.id}
            onSelectCampaign={(id) => {
              onSelectCampaign(id);
              onSelectStep(2);
            }}
          />
        )}

        {currentStep === 2 && (
          <Step2Profile
            campaign={selectedCampaign}
            onBack={() => onSelectStep(1)}
            onContinue={() => onSelectStep(3)}
          />
        )}

        {currentStep === 3 && (
          <Step3Give
            campaign={selectedCampaign}
            onBack={() => onSelectStep(2)}
            onConfirmDonation={onConfirmDonation}
          />
        )}

        {currentStep === 4 && (
          <Step4Timeline
            campaign={selectedCampaign}
            donationAmount={lastDonationAmount}
            timelineSteps={timelineSteps}
            onResetDemo={onResetDemo}
            onOpenWaitlist={onOpenWaitlist}
          />
        )}
      </div>
    </div>
  );
};
