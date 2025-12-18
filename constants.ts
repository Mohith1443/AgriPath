import { Job } from './types';

export const MOCK_JOBS: Job[] = [
  {
    id: 'J001',
    title: 'Senior Fruit Picker',
    country: 'Australia',
    employer: 'GreenValley Farms Ltd.',
    type: 'Fruit Picking',
    visaType: 'Subclass 417',
    salary: 3200,
    email: 'hr@greenvalley.com.au',
    isVerified: true,
    postedDate: '2023-10-15'
  },
  {
    id: 'J002',
    title: 'Dairy Farm Manager',
    country: 'New Zealand',
    employer: 'Fonterra Co-op Group',
    type: 'Dairy Farming',
    visaType: 'Skilled Migrant',
    salary: 4500,
    email: 'recruitment@fonterra.co.nz',
    isVerified: true,
    postedDate: '2023-10-18'
  },
  {
    id: 'J003',
    title: 'Warehouse Supervisor',
    country: 'Germany',
    employer: 'AgriLogistics GmbH',
    type: 'Warehouse',
    visaType: 'EU Blue Card',
    salary: 3800,
    email: 'jobs@agrilogistics.de',
    isVerified: true,
    postedDate: '2023-10-20'
  },
  {
    id: 'J004',
    title: 'Urgent Farm Helper',
    country: 'Canada',
    employer: 'Fast Jobs Inc.',
    type: 'Fruit Picking',
    visaType: 'Visitor',
    salary: 8000, // Suspiciously high
    email: 'fastjobs123@gmail.com', // Suspicious email
    isVerified: false,
    postedDate: '2023-10-22'
  }
];

export const SOIL_TYPES = ['Alluvial', 'Black', 'Red', 'Laterite', 'Desert'];
export const SEASONS = ['Kharif (Monsoon)', 'Rabi (Winter)', 'Zaid (Summer)'];

export const SCAM_RED_FLAGS = [
  "Use of free email providers (gmail.com, yahoo.com) instead of corporate domains.",
  "Salary offers significantly higher than market average (> $6000 for unskilled labor).",
  "Request for payment/fees before interview or visa processing.",
  "Employer not listed in official government business registries.",
  "Poor grammar and spelling in job description."
];