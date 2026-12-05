export type ViewMode = 'landing' | 'demo';

export type DemoStep = 1 | 2 | 3 | 4;

export type Sector = 'Agriculture' | 'Healthcare' | 'Education';

export interface CostBreakdownItem {
  id: string;
  item: string;
  quantity: string;
  amount: number;
}

export interface CampaignVerifier {
  name: string;
  role: string;
  organization: string;
  verifiedDate: string;
  quote: string;
}

export interface Campaign {
  id: string;
  sector: Sector;
  title: string;
  organizerName: string;
  organizerRole: string;
  location: string;
  specificNeed: string;
  summary: string;
  story: string;
  imageUrl: string;
  imageAlt: string;
  goalAmount: number;
  raisedAmount: number;
  supportersCount: number;
  costBreakdown: CostBreakdownItem[];
  verifier: CampaignVerifier;
  proofSummary: string;
}

export interface TimelineStep {
  stepNumber: number;
  key: 'funded' | 'disbursed' | 'delivery_confirmed' | 'proof_uploaded';
  title: string;
  subtitle: string;
  description: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'receipt' | 'user-check' | 'camera';
}

export type WaitlistSector = 'All of the above' | 'Agriculture' | 'Healthcare' | 'Education';
