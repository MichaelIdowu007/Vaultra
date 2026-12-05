import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Leaf,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { Campaign, Sector } from '../../types';

interface Step1ChooseProps {
  campaigns: Campaign[];
  selectedCampaignId: string;
  onSelectCampaign: (campaignId: string) => void;
}

const SectorBadge: React.FC<{ sector: Sector }> = ({ sector }) => {
  const renderIcon = () => {
    switch (sector) {
      case 'Agriculture':
        return <Leaf className="w-3.5 h-3.5" aria-hidden="true" />;
      case 'Healthcare':
        return <Plus className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />;
      case 'Education':
        return <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />;
    }
  };

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7F6EE] text-[#117A4B] text-xs font-semibold">
      {renderIcon()}
      <span>{sector}</span>
    </span>
  );
};

const CampaignCard: React.FC<{
  campaign: Campaign;
  isSelected: boolean;
  onSelect: () => void;
}> = ({ campaign, isSelected, onSelect }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group text-left bg-white rounded-2xl overflow-hidden transition-all flex flex-col h-full border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] ${
        isSelected
          ? 'border-[#1B4332] ring-1 ring-[#1B4332] shadow-[0_14px_32px_-12px_rgba(27,67,50,0.2)]'
          : 'border-slate-200/80 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] hover:shadow-[0_16px_34px_-12px_rgba(27,67,50,0.18)] hover:border-[#1B4332]/40'
      }`}
    >
      {/* Top Full-Bleed Image */}
      <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden">
        {!imgError ? (
          <img
            src={campaign.imageUrl}
            alt={campaign.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#F8FAFC] text-[#1B4332] p-6 text-center">
            <ShieldCheck className="w-7 h-7 text-[#C98A3D]" aria-hidden="true" />
            <span className="text-xs font-semibold">{campaign.title}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-6">
        <div className="space-y-3.5">
          <div>
            <SectorBadge sector={campaign.sector} />
          </div>

          <h3 className="text-xl font-bold text-[#0F172A] leading-snug">
            {campaign.title}
          </h3>

          <p className="text-sm text-slate-600 leading-relaxed">
            {campaign.summary}
          </p>
        </div>

        {/* Bottom Verification & Action Row */}
        <div className="pt-1 flex items-center justify-between gap-3 w-full">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 min-w-0">
            <span className="w-5 h-5 rounded-full bg-[#117A4B] text-white inline-flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
            </span>
            <span className="truncate">Verified by {campaign.verifier.name}</span>
          </span>

          <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#117A4B] group-hover:text-[#1B4332] transition-colors whitespace-nowrap shrink-0">
            <span>Select</span>
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </button>
  );
};

export const Step1Choose: React.FC<Step1ChooseProps> = ({
  campaigns,
  selectedCampaignId,
  onSelectCampaign,
}) => {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <div className="text-xs font-semibold text-[#C98A3D]">Step 1 of 4</div>
        <h2 className="text-2xl font-bold tracking-tight text-[#1B4332]">
          Choose a verified campaign
        </h2>
        <p className="text-sm text-slate-600 max-w-2xl">
          Select one of the sample campaigns below to inspect its itemized cost breakdown, verifier confirmation, and funding flow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {campaigns.map((campaign) => (
          <CampaignCard
            key={campaign.id}
            campaign={campaign}
            isSelected={campaign.id === selectedCampaignId}
            onSelect={() => onSelectCampaign(campaign.id)}
          />
        ))}
      </div>
    </div>
  );
};
