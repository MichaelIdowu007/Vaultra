import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { ViewMode } from '../types';

interface NavbarProps {
  viewMode: ViewMode;
  onNavigate: (mode: ViewMode) => void;
  onOpenWaitlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  viewMode,
  onNavigate,
  onOpenWaitlist,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[#1B4332] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4332] rounded-md px-1 py-1"
        >
          <ShieldCheck className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
          <span>Vaultra</span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B4332] hover:underline underline-offset-4 ${
              viewMode === 'landing' ? 'text-[#1B4332] font-semibold underline' : ''
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => onNavigate('demo')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B4332] hover:underline underline-offset-4 ${
              viewMode === 'demo' ? 'text-[#1B4332] font-semibold underline' : ''
            }`}
          >
            Interactive Demo
          </button>
          {viewMode === 'landing' && (
            <a
              href="#how-it-works"
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B4332] hover:underline underline-offset-4"
            >
              How It Works
            </a>
          )}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(viewMode === 'landing' ? 'demo' : 'landing')}
            className="md:hidden text-xs font-semibold text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap shrink-0 px-2 py-2 min-h-[40px]"
          >
            {viewMode === 'landing' ? 'Demo' : 'Overview'}
          </button>
          <button
            type="button"
            onClick={onOpenWaitlist}
            className="min-h-[40px] px-4 py-2 bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4332]"
          >
            Join Waitlist
          </button>
        </div>
      </div>
    </header>
  );
};
