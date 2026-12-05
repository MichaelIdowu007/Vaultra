import { Campaign, FeatureItem, TimelineStep } from '../types';
import agricultureImg from '../assets/images/vaultra_campaign_agriculture_1796388709491.jpg';
import healthcareImg from '../assets/images/vaultra_campaign_healthcare_1796388710687.jpg';
import educationImg from '../assets/images/vaultra_campaign_education_1796388710317.jpg';

export const SAMPLE_CAMPAIGNS: Campaign[] = [
  {
    id: 'campaign-agriculture',
    sector: 'Agriculture',
    title: 'Certified Seeds & Soil Inputs',
    organizerName: 'Johnson Eje',
    organizerRole: 'Greenhouse Farmer · 2-Acre Plots',
    location: 'Abeokuta North, Ogun State',
    specificNeed: '25kg certified drought-tolerant Habanero Pepper seeds & 2 bags NPK fertilizer',
    summary:
      'Direct input procurement from a verified local agro-dealer.',
    story:
      'Ibrahim farms two acres and lost part of last season’s yield to late rains. Locking in certified early-maturing seeds and fertilizer now lets him plant at the start of the rainy window. Funds settle directly for the input bundle.',
    imageUrl: agricultureImg,
    imageAlt: 'Ibrahim Musa inspecting green maize rows on his two-acre farm in Kaduna State',
    goalAmount: 45000,
    raisedAmount: 31500,
    supportersCount: 9,
    costBreakdown: [
      {
        id: 'agri-1',
        item: 'Certified Drought-Tolerant Habanero Pepper Seed',
        quantity: '25 kg sack',
        amount: 18500,
      },
      {
        id: 'agri-2',
        item: 'NPK 15-15-15 Granular Fertilizer',
        quantity: '2 × 50 kg bags',
        amount: 21000,
      },
      {
        id: 'agri-3',
        item: 'Pre-emergence Soil Protection & Transport',
        quantity: '1 farm delivery',
        amount: 5500,
      },
    ],
    verifier: {
      name: 'Audu Bello',
      role: 'Field Verifier',
      organization: 'Kaduna Agricultural Extension Network',
      verifiedDate: 'Verified 3 days ago',
      quote:
        'I visited Ibrahim’s 2-acre plot in Giwa Ward, inspected his previous harvest store, and confirmed the itemized seed and fertilizer quote directly with Giwa Agro-Inputs.',
    },
    proofSummary:
      'Geo-tagged photo of sealed seed sacks and fertilizer bags handed over at the Giwa plot, signed off by Ibrahim Musa and verifier Audu Bello.',
  },
  {
    id: 'campaign-healthcare',
    sector: 'Healthcare',
    title: 'Maternal Care & Rapid Malaria Diagnostic Kits',
    organizerName: 'Oyi Primary Health Post',
    organizerRole: 'Community Clinic · Nurse Grace Nnadi',
    location: 'Oyi LGA, Anambra State',
    specificNeed: '25 sterile delivery packs & 50 rapid malaria diagnostic test strips',
    summary:
      'Equip a rural primary health post with essential diagnostic kits.',
    story:
      'Oyi Primary Health Post serves four neighboring villages and often runs short of sterile delivery consumables during peak months. Direct funding purchases sealed clinic packs straight from the licensed regional medical depot.',
    imageUrl: healthcareImg,
    imageAlt: 'Community nurse organizing sterile maternal care kits at Oyi Primary Health Post',
    goalAmount: 68000,
    raisedAmount: 44200,
    supportersCount: 14,
    costBreakdown: [
      {
        id: 'health-1',
        item: 'Sterile Maternal Delivery Packs',
        quantity: '25 sealed kits',
        amount: 37500,
      },
      {
        id: 'health-2',
        item: 'Rapid Malaria Diagnostic Test Strips (RDT)',
        quantity: '50 test cassettes',
        amount: 19500,
      },
      {
        id: 'health-3',
        item: 'Medical Cold-Box & Clinic Stock Delivery',
        quantity: '1 clinic drop-off',
        amount: 11000,
      },
    ],
    verifier: {
      name: 'Chidinma Okafor',
      role: 'Health Verifier',
      organization: 'Anambra Community Care Partners',
      verifiedDate: 'Verified 2 days ago',
      quote:
        'I audited the clinic’s current stock ledger with Matron Grace Nnadi and matched the pro-forma invoice from Anambra MedSupply Depot unit for unit.',
    },
    proofSummary:
      'Signed clinic receiving voucher and timestamped shelf photo confirming all 25 maternal kits and 50 RDT packs in Oyi Primary Health Post storage.',
  },
  {
    id: 'campaign-education',
    sector: 'Education',
    title: 'Core Mathematics & Science Textbooks',
    organizerName: 'Iseyin Community High School',
    organizerRole: 'Public Secondary School · Principal Adebayo',
    location: 'Iseyin LGA, Oyo State',
    specificNeed: '45 curriculum Mathematics & Basic Science textbook sets',
    summary:
      'Provide printed textbooks for JSS students.',
    story:
      'Three junior secondary classes at Iseyin Community High School are preparing for term assessments with fewer than ten shared science books. Vaultra settles the bookshop invoice directly and verifies classroom handover.',
    imageUrl: educationImg,
    imageAlt: 'Nigerian secondary school students reading new Mathematics and Science textbooks in class',
    goalAmount: 54000,
    raisedAmount: 37800,
    supportersCount: 11,
    costBreakdown: [
      {
        id: 'edu-1',
        item: 'New General Mathematics JSS Workbooks',
        quantity: '45 printed copies',
        amount: 27000,
      },
      {
        id: 'edu-2',
        item: 'Comprehensive Basic Science Textbooks',
        quantity: '45 printed copies',
        amount: 22500,
      },
      {
        id: 'edu-3',
        item: 'Protective Book Covers & School Delivery',
        quantity: '1 bulk crate',
        amount: 4500,
      },
    ],
    verifier: {
      name: 'Tunde Adeyemi',
      role: 'Education Verifier',
      organization: 'Oke-Ogun School Support Initiative',
      verifiedDate: 'Verified yesterday',
      quote:
        'I inspected the JSS 2 classroom enrollment roster with Principal Adebayo and confirmed inventory pricing with Oke-Ogun Educational Bookshop.',
    },
    proofSummary:
      'Classroom photo showing students receiving the stamped textbook sets alongside the school stamped delivery note verified by Tunde Adeyemi.',
  },
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    stepNumber: 1,
    key: 'funded',
    title: 'Funded',
    subtitle: 'Escrow locked',
    description:
      'Your contribution is recorded in a dedicated campaign ledger and reserved strictly for the listed items.',
  },
  {
    stepNumber: 2,
    key: 'disbursed',
    title: 'Disbursed',
    subtitle: 'Direct organizer payout',
    description:
      'Vaultra releases funds directly to the verified campaign organizer’s approved fulfillment order—no cash leakage.',
  },
  {
    stepNumber: 3,
    key: 'delivery_confirmed',
    title: 'Delivery Confirmed',
    subtitle: 'Local verifier sign-off',
    description:
      'The assigned local verifier inspects the delivered goods or completed need on site and confirms quantities match.',
  },
  {
    stepNumber: 4,
    key: 'proof_uploaded',
    title: 'Proof Uploaded',
    subtitle: 'Goal completion verified',
    description:
      'Location-verified photo evidence and confirmation notes are published so you see the exact outcome achieved.',
  },
];

export const VAULTRA_FEATURES: FeatureItem[] = [
  {
    id: 'feature-direct',
    title: 'Direct funding to organizers',
    description:
      'Donations flow directly toward the verified organizer’s need.',
    iconName: 'shield',
  },
  {
    id: 'feature-transparency',
    title: 'See exactly where it goes',
    description:
      'Every campaign clearly states its funding goal upfront, so you know exactly what your donation supports before you give.',
    iconName: 'receipt',
  },
  {
    id: 'feature-verifiers',
    title: 'Verified Organizers',
    description:
      'Every campaign organizer is vetted to confirm identities and real costs.',
    iconName: 'user-check',
  },
  {
    id: 'feature-proof',
    title: 'Verified proof of goal completion',
    description:
      'Organizers upload photo documentation once their goal is met, building a verified track record and a stronger profile.',
    iconName: 'camera',
  },
];
