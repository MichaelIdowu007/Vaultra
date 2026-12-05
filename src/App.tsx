import { useState } from 'react';
import { Campaign, DemoStep, ViewMode } from './types';
import { SAMPLE_CAMPAIGNS, TIMELINE_STEPS } from './data/sampleData';
import { Navbar } from './components/Navbar';
import { LandingHero } from './components/LandingHero';
import { DemoFlow } from './components/demo/DemoFlow';
import { WaitlistModal } from './components/WaitlistModal';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('landing');
  const [demoStep, setDemoStep] = useState<DemoStep>(1);
  const [campaigns, setCampaigns] = useState<Campaign[]>(SAMPLE_CAMPAIGNS);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(SAMPLE_CAMPAIGNS[0].id);
  const [lastDonationAmount, setLastDonationAmount] = useState<number>(5000);
  const [waitlistOpen, setWaitlistOpen] = useState<boolean>(false);

  const selectedCampaign =
    campaigns.find((c) => c.id === selectedCampaignId) || campaigns[0];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (mode: ViewMode) => {
    setViewMode(mode);
    if (mode === 'demo' && demoStep < 1) {
      setDemoStep(1);
    }
    scrollToTop();
  };

  const handleStartDemo = () => {
    setViewMode('demo');
    setDemoStep(1);
    scrollToTop();
  };

  const handleInspectCampaign = (campaignId: string) => {
    setSelectedCampaignId(campaignId);
    setViewMode('demo');
    setDemoStep(2);
    scrollToTop();
  };

  const handleSelectStep = (step: DemoStep) => {
    setDemoStep(step);
    scrollToTop();
  };

  const handleConfirmDonation = (amount: number) => {
    setLastDonationAmount(amount);
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === selectedCampaign.id
          ? {
              ...c,
              raisedAmount: Math.min(c.goalAmount, c.raisedAmount + amount),
              supportersCount: c.supportersCount + 1,
            }
          : c
      )
    );
    setDemoStep(4);
    scrollToTop();
  };

  const handleResetDemo = () => {
    setCampaigns(SAMPLE_CAMPAIGNS);
    setSelectedCampaignId(SAMPLE_CAMPAIGNS[0].id);
    setLastDonationAmount(5000);
    setDemoStep(1);
    scrollToTop();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1B4332] flex flex-col">
      <Navbar
        viewMode={viewMode}
        onNavigate={handleNavigate}
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />

      <main className="flex-1">
        {viewMode === 'landing' ? (
          <LandingHero
            featuredCampaign={campaigns[0]}
            onStartDemo={handleStartDemo}
            onInspectFeatured={handleInspectCampaign}
            onOpenWaitlist={() => setWaitlistOpen(true)}
          />
        ) : (
          <DemoFlow
            campaigns={campaigns}
            selectedCampaign={selectedCampaign}
            currentStep={demoStep}
            lastDonationAmount={lastDonationAmount}
            timelineSteps={TIMELINE_STEPS}
            onSelectStep={handleSelectStep}
            onSelectCampaign={setSelectedCampaignId}
            onConfirmDonation={handleConfirmDonation}
            onResetDemo={handleResetDemo}
            onBackToLanding={() => handleNavigate('landing')}
            onOpenWaitlist={() => setWaitlistOpen(true)}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-6 text-xs text-slate-600">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <div className="font-bold text-sm text-[#1B4332]">Vaultra</div>
            <p className="text-slate-500">
              Verified direct-to-organizer fundraising. Sample campaign data shown for interactive demonstration.
            </p>
          </div>

          <div className="flex items-center gap-5 font-medium">
            <button
              type="button"
              onClick={() => handleNavigate('landing')}
              className="hover:text-[#1B4332] hover:underline underline-offset-4"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={handleStartDemo}
              className="hover:text-[#1B4332] hover:underline underline-offset-4"
            >
              Interactive Demo
            </button>
            <button
              type="button"
              onClick={() => setWaitlistOpen(true)}
              className="hover:text-[#1B4332] hover:underline underline-offset-4"
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </footer>

      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
      />
    </div>
  );
}