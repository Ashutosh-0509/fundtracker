export const ROUTE_PATHS = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  PROJECTS: '/projects',
  MAP: '/map',
  COMPLAINTS: '/complaints',
} as const;

export const PROJECT_STATUS = {
  ON_TIME: 'On Time',
  DELAYED: 'Delayed',
  HIGH_RISK: 'High Risk',
} as const;

export const DEPARTMENTS = [
  'Rural Development',
  'Urban Infrastructure',
  'Healthcare & Sanitation',
  'Education & Skill Dev',
  'Energy & Power',
  'Water Resources',
  'Transportation',
  'Digital Governance',
] as const;

export type ProjectStatus = typeof PROJECT_STATUS[keyof typeof PROJECT_STATUS];
export type Department = typeof DEPARTMENTS[number];

export interface Project {
  id: string;
  name: string;
  department: Department;
  budget: number;
  spent: number;
  status: ProjectStatus;
  location: {
    lat: number;
    lng: number;
    state: string;
    district: string;
  };
  progress: number;
  startDate: string;
  estimatedCompletion: string;
  description: string;
  contractor: string;
}

export interface DashboardMetrics {
  totalFunds: number;
  totalSpent: number;
  delayedProjects: number;
  highRiskProjects: number;
  activeProjects: number;
  completionRate: number;
}

export interface Complaint {
  id: string;
  category: 'Corruption' | 'Quality Issue' | 'Delay' | 'Safety' | 'Environmental' | 'Other';
  projectName: string;
  description: string;
  status: 'Submitted' | 'Under Review' | 'Investigating' | 'Resolved' | 'Rejected';
  date: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  attachments?: string[];
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const getStatusColor = (status: ProjectStatus): string => {
  switch (status) {
    case PROJECT_STATUS.ON_TIME:
      return 'var(--chart-2)';
    case PROJECT_STATUS.DELAYED:
      return 'var(--chart-1)';
    case PROJECT_STATUS.HIGH_RISK:
      return 'var(--destructive)';
    default:
      return 'var(--muted-foreground)';
  }
};