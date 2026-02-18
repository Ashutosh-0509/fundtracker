import { 
  Project, 
  DashboardMetrics, 
  PROJECT_STATUS, 
  DEPARTMENTS 
} from '../lib/index';

export const mockProjects: Project[] = [
  {
    id: 'PRJ-2026-001',
    name: 'Smart City Mission - Urban Sewage Treatment Plant',
    department: 'Urban Infrastructure',
    budget: 4500000000, // 450 Cr
    spent: 3200000000,
    status: PROJECT_STATUS.ON_TIME,
    location: {
      lat: 28.6139,
      lng: 77.2090,
      state: 'Delhi',
      district: 'New Delhi'
    },
    progress: 72,
    startDate: '2025-01-15',
    estimatedCompletion: '2026-08-30',
    description: 'Establishment of a high-capacity sewage treatment plant with IoT-enabled monitoring for real-time flow and purity tracking.',
    contractor: 'Larsen & Toubro Construction'
  },
  {
    id: 'PRJ-2026-002',
    name: 'Pradhan Mantri Gram Sadak Yojana - Cluster B',
    department: 'Rural Development',
    budget: 1200000000, // 120 Cr
    spent: 950000000,
    status: PROJECT_STATUS.DELAYED,
    location: {
      lat: 25.3176,
      lng: 82.9739,
      state: 'Uttar Pradesh',
      district: 'Varanasi'
    },
    progress: 45,
    startDate: '2024-11-10',
    estimatedCompletion: '2026-03-15',
    description: 'Construction of all-weather roads connecting 15 remote villages in the Varanasi cluster to the main highway network.',
    contractor: 'NHAI Regional Division'
  },
  {
    id: 'PRJ-2026-003',
    name: 'Integrated Health & Wellness Centers Phase II',
    department: 'Healthcare & Sanitation',
    budget: 2800000000, // 280 Cr
    spent: 1100000000,
    status: PROJECT_STATUS.HIGH_RISK,
    location: {
      lat: 19.0760,
      lng: 72.8777,
      state: 'Maharashtra',
      district: 'Mumbai Suburban'
    },
    progress: 20,
    startDate: '2025-06-01',
    estimatedCompletion: '2026-12-20',
    description: 'Renovation and digitalization of 45 primary healthcare centers to provide advanced diagnostic services and tele-medicine.',
    contractor: 'Reliance Infrastructure Ltd'
  },
  {
    id: 'PRJ-2026-004',
    name: 'Jal Jeevan Mission - Desert Region Pipeline',
    department: 'Water Resources',
    budget: 5500000000, // 550 Cr
    spent: 5100000000,
    status: PROJECT_STATUS.ON_TIME,
    location: {
      lat: 26.9124,
      lng: 75.7873,
      state: 'Rajasthan',
      district: 'Jaipur'
    },
    progress: 92,
    startDate: '2024-05-20',
    estimatedCompletion: '2026-04-10',
    description: 'Large-scale drinking water pipeline project aimed at providing functional household tap connections (FHTC) in arid regions.',
    contractor: 'Tata Projects'
  },
  {
    id: 'PRJ-2026-005',
    name: 'Digital India - Rural Connectivity Grid',
    department: 'Digital Governance',
    budget: 3100000000, // 310 Cr
    spent: 1500000000,
    status: PROJECT_STATUS.DELAYED,
    location: {
      lat: 12.9716,
      lng: 77.5946,
      state: 'Karnataka',
      district: 'Bengaluru'
    },
    progress: 48,
    startDate: '2025-02-15',
    estimatedCompletion: '2026-10-30',
    description: 'Expansion of the national optical fiber network (NOFN) to provide high-speed internet access to 250 gram panchayats.',
    contractor: 'BSNL Public-Private Partnership'
  },
  {
    id: 'PRJ-2026-006',
    name: 'National Solar Mission - West Coast Solar Park',
    department: 'Energy & Power',
    budget: 7200000000, // 720 Cr
    spent: 4200000000,
    status: PROJECT_STATUS.ON_TIME,
    location: {
      lat: 23.0225,
      lng: 72.5714,
      state: 'Gujarat',
      district: 'Ahmedabad'
    },
    progress: 65,
    startDate: '2025-01-10',
    estimatedCompletion: '2027-02-15',
    description: 'Development of a 500MW utility-scale solar power plant to boost renewable energy share in the state grid.',
    contractor: 'Adani Green Energy'
  },
  {
    id: 'PRJ-2026-007',
    name: 'District Skill Development Center - Northeast Hub',
    department: 'Education & Skill Dev',
    budget: 850000000, // 85 Cr
    spent: 800000000,
    status: PROJECT_STATUS.HIGH_RISK,
    location: {
      lat: 26.1445,
      lng: 91.7362,
      state: 'Assam',
      district: 'Guwahati'
    },
    progress: 88,
    startDate: '2024-03-01',
    estimatedCompletion: '2026-03-20',
    description: 'Setting up a multi-disciplinary skill development hub focused on digital literacy and vocational training for local youth.',
    contractor: 'Skill India Foundation'
  },
  {
    id: 'PRJ-2026-008',
    name: 'State Expressway Expansion - Phase 3',
    department: 'Transportation',
    budget: 12500000000, // 1250 Cr
    spent: 6000000000,
    status: PROJECT_STATUS.ON_TIME,
    location: {
      lat: 13.0827,
      lng: 80.2707,
      state: 'Tamil Nadu',
      district: 'Chennai'
    },
    progress: 55,
    startDate: '2025-04-15',
    estimatedCompletion: '2027-08-30',
    description: 'Widening of the main state highway to 6 lanes with smart traffic management systems and electronic tolling.',
    contractor: 'GMR Infrastructure'
  }
];

export const mockDashboardMetrics: DashboardMetrics = {
  totalFunds: 40750000000, // 4075 Cr
  totalSpent: 22100000000, // 2210 Cr
  delayedProjects: 45,
  highRiskProjects: 12,
  activeProjects: 156,
  completionRate: 64.5
};

export const mockDepartmentSpending = [
  { name: DEPARTMENTS[0], budget: 4500, spent: 3800 },
  { name: DEPARTMENTS[1], budget: 8200, spent: 5400 },
  { name: DEPARTMENTS[2], budget: 5100, spent: 2900 },
  { name: DEPARTMENTS[3], budget: 3400, spent: 2100 },
  { name: DEPARTMENTS[4], budget: 9500, spent: 7200 },
  { name: DEPARTMENTS[5], budget: 6700, spent: 4500 },
  { name: DEPARTMENTS[6], budget: 12000, spent: 6800 },
  { name: DEPARTMENTS[7], budget: 2800, spent: 1500 },
];

export const mockMonthlyTrends = [
  { month: 'Sep 2025', spent: 1200000000 },
  { month: 'Oct 2025', spent: 1450000000 },
  { month: 'Nov 2025', spent: 1300000000 },
  { month: 'Dec 2025', spent: 1850000000 },
  { month: 'Jan 2026', spent: 2100000000 },
  { month: 'Feb 2026', spent: 2450000000 },
];

export const mockBudgetUtilization = [
  { name: 'Used Funds', value: 22100000000, color: 'var(--chart-3)' },
  { name: 'Remaining Funds', value: 18650000000, color: 'var(--muted)' },
];