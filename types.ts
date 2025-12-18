export interface Job {
  id: string;
  title: string;
  country: string;
  employer: string;
  type: 'Fruit Picking' | 'Dairy Farming' | 'Warehouse' | 'Machinery Operator';
  visaType: string;
  salary: number; // Monthly in USD
  email: string;
  isVerified: boolean;
  postedDate: string;
}

export interface CropRecommendation {
  cropName: string;
  suitability: number; // 0-100
  duration: string;
  expectedYield: string;
  notes: string;
}

export interface VisaInput {
  age: number;
  hasDegree: boolean;
  yearsExperience: number;
  ieltsScore: number;
  healthCheck: boolean;
}

// DFA Types
export enum DFAState {
  START = 'START',
  AGE_CHECK = 'AGE_CHECK',
  EDU_CHECK = 'EDU_CHECK',
  EXP_CHECK = 'EXP_CHECK',
  LANG_CHECK = 'LANG_CHECK',
  ELIGIBLE_SKILLED = 'ELIGIBLE_SKILLED', // Final State
  ELIGIBLE_SEASONAL = 'ELIGIBLE_SEASONAL', // Final State
  REJECTED = 'REJECTED', // Trap State
}

export interface DFATransitionLog {
  fromState: DFAState;
  input: string;
  toState: DFAState;
  reason: string;
}

export interface DFAResult {
  isEligible: boolean;
  visaType: string | null;
  trace: DFATransitionLog[];
  finalState: DFAState;
}

export enum NavigationItem {
  DASHBOARD = 'dashboard',
  SMART_FARMING = 'smart-farming',
  JOBS = 'jobs',
  VISA_ENGINE = 'visa-engine',
  ADMIN = 'admin',
  SCAM_ALERT = 'scam-alert',
  VIVA = 'viva-prep'
}