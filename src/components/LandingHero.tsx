import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  Leaf,
  Plus,
  Receipt,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Campaign, Sector } from '../types';
import { VAULTRA_FEATURES } from '../data/sampleData';

interface LandingHeroProps {
  featuredCampaign: Campaign;
  onStartDemo: () => void;
  onInspectFeatured: (campaignId: string) => void;
  onOpenWaitlist: () => void;
}

const FeatureIcon: React.FC<{ name: 'shield' | 'receipt' | 'user-check' | 'camera' }> = ({
  name,
}) => {
  const iconClass = 'w-5 h-5 text-[#117A4B]';
  switch (name) {
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={iconClass} aria-hidden="true" />;
    case 'user-check':
      return <UserCheck className={iconClass} aria-hidden="true" />;
    case 'camera':
      return <Camera className={iconClass} aria-hidden="true" />;
  }
};

const SectorPillIcon: React.FC<{ sector: Sector }> = ({ sector }) => {
  switch (sector) {
    case 'Agriculture':
      return <Leaf className="w-3.5 h-3.5" aria-hidden="true" />;
    case 'Healthcare':
      return <Plus className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />;
    case 'Education':
      return <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />;
  }
};

export const LandingHero: React.FC<LandingHeroProps> = ({
  featuredCampaign,
  onStartDemo,
  onInspectFeatured,
  onOpenWaitlist,
}) => {
  const [imgError, setImgError] = useState(false);

  const progressPct = Math.min(
    100,
    Math.round((featuredCampaign.raisedAmount / featuredCampaign.goalAmount) * 100)
  );

  return (
    <div>
      {/* Hero Section: Standard Two-Column Layout */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Subtext, Primary Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#C98A3D]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Verified Fundraising Platform</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1B4332] leading-[1.12] text-balance">
              Donate to a specific need. We guarantee the impact.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              No middlemen. We connect you directly with verified campaign organizers and provide real proof that your donation achieved its goal.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onStartDemo}
                className="min-h-[48px] px-6 py-3 bg-[#1B4332] hover:bg-[#143326] text-white font-semibold text-sm sm:text-base rounded-md transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>How It Works</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenWaitlist}
                className="min-h-[48px] px-6 py-3 bg-white hover:bg-slate-50 text-[#1B4332] border border-slate-300 hover:border-[#1B4332] font-semibold text-sm sm:text-base rounded-md transition-colors inline-flex items-center justify-center whitespace-nowrap"
              >
                Join the Waitlist
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
              <span>Direct organizer payout</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>100% Verified</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Proof of completion</span>
            </div>
          </div>

          {/* Right Column: Standard Static Fundraising Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <article className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] overflow-hidden">
              <div className="aspect-[16/10] bg-slate-100 relative overflow-hidden">
                {!imgError ? (
                  <img
                    src={featuredCampaign.imageUrl}
                    alt={featuredCampaign.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#F8FAFC] text-[#1B4332] p-6 text-center">
                    <ShieldCheck className="w-8 h-8 text-[#C98A3D]" aria-hidden="true" />
                    <span className="text-sm font-semibold">{featuredCampaign.title}</span>
                  </div>
                )}
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E7F6EE] text-[#117A4B] text-xs font-semibold">
                    <SectorPillIcon sector={featuredCampaign.sector} />
                    <span>{featuredCampaign.sector}</span>
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-[#0F172A] leading-snug">
                    {featuredCampaign.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {featuredCampaign.summary}
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span>
                      <strong className="text-sm font-bold text-[#1B4332] font-mono">
                        ₦{featuredCampaign.raisedAmount.toLocaleString()}
                      </strong>{' '}
                      <span className="text-slate-500">
                        raised of{' '}
                        <span className="font-mono">
                          ₦{featuredCampaign.goalAmount.toLocaleString()}
                        </span>
                      </span>
                    </span>
                    <span className="font-semibold text-[#117A4B] font-mono">
                      {progressPct}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#117A4B] rounded-full transition-all"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700 min-w-0">
                    <span className="w-5 h-5 rounded-full bg-[#117A4B] text-white inline-flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span className="truncate">
                      Verified by {featuredCampaign.verifier.name}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectFeatured(featuredCampaign.id)}
                    className="min-h-[40px] px-3 py-2 text-sm font-semibold text-[#117A4B] hover:text-[#1B4332] rounded-md transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Features Section: 4 Clean Cards Explaining the Model */}
      <section id="how-it-works" className="bg-[#F8FAFC] py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#C98A3D]">How Vaultra Works</div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1B4332] text-balance">
              Built on verification, not blind trust.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every campaign follows a transparent, four-part accountability path from initial vetting to verified goal completion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VAULTRA_FEATURES.map((feature, index) => (
              <div
                key={feature.id}
                className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)] flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-full bg-[#E7F6EE] flex items-center justify-center">
                    <FeatureIcon name={feature.iconName} />
                  </div>
                  <span className="text-xs font-semibold text-slate-400 font-mono">
                    0{index + 1}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <h3 className="text-lg font-bold text-[#0F172A]">
                Walk through a verified campaign end-to-end
              </h3>
              <p className="text-sm text-slate-600">
                Choose a campaign, inspect the cost breakdown and verifier note, simulate a donation, and track the timeline.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartDemo}
              className="min-h-[44px] px-5 py-2.5 bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-semibold rounded-md transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Try Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
