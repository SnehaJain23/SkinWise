/* ==========================================================================
   SKINWISE — CORE TYPESCRIPT DOMAIN TYPES
   ========================================================================== */

export type SkinType = 'Combination' | 'Dry' | 'Oily' | 'Normal';
export type SensitivityLevel = 'Low' | 'Moderate' | 'High / Rosacea';
export type BudgetTier = 'Drugstore ($)' | 'Mid ($$)' | 'Luxury ($$$)';
export type ProductCategory = 'Cleanser' | 'Serum' | 'Moisturizer' | 'SPF' | 'Exfoliant';

export interface UserProfile {
  skinType: SkinType;
  texture: string;
  barrier: string;
  concerns: string[];
  sensitivity: SensitivityLevel;
  allergies: string[];
  uv: string;
  climate: string;
  stress: string;
  sleep: string;
  budget: BudgetTier;
  ethos: string[];
  completedAt?: string;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  category: ProductCategory;
  budget: BudgetTier;
  price: string;
  priceNumeric: number;
  actives: string;
  keyIngredients: string[];
  texture: string;
  skinTypes: SkinType[];
  concerns: string[];
  ethos: string[];
  hasFragrance: boolean;
  hasEssentialOils: boolean;
  hasDirectAcid: boolean;
  hasRetinoid: boolean;
  hasVitaminC: boolean;
  comedogenicRating: number; // 0 - 5
  paoMonths: number;
  desc: string;
  usageTip: string;
  routineSlot: 'am-cleanser' | 'am-treatment' | 'am-moisturizer' | 'am-spf' | 'pm-cleanser' | 'pm-treatment' | 'pm-moisturizer' | 'both-cleanser' | 'both-moisturizer';
}

export interface RoutineStep {
  id: string;
  order: string;
  category: string;
  productId?: string;
  prod: string;
  brand?: string;
  actives: string;
  freq: string;
  why: string;
  price?: string;
  isPrescription?: boolean;
}

export interface ActiveRoutine {
  am: RoutineStep[];
  pm: RoutineStep[];
  isPrescriptionActive: boolean;
  prescribedBy?: string;
  generatedAt: string;
}

export interface PantryItem {
  id: string;
  name: string;
  brand?: string;
  category: string;
  openedDate: string; // ISO YYYY-MM-DD
  paoMonths: number;
}

export interface PAOStatus {
  expiryDate: string;
  daysRemaining: number;
  totalDays: number;
  percentRemaining: number;
  status: 'ok' | 'warn' | 'expired';
  label: string;
}

export interface JournalLog {
  id: string;
  week: string;
  date: string; // ISO YYYY-MM-DD
  acneScore: number;      // 0 - 10
  rednessScore: number;   // 0 - 10
  hydrationScore: number; // 0 - 10
  notes: string;
}

export interface PrescriptionItem {
  order: string;
  category: string;
  name: string;
  actives: string;
  timing: 'AM' | 'PM' | 'AM / PM';
  isRxActive?: boolean;
  instructions: string;
}

export interface DigitalPrescription {
  id: string;
  issuedAt: string;
  doctorId: string;
  doctorName: string;
  doctorLicense: string;
  diagnosis: string;
  directives: string;
  items: PrescriptionItem[];
  syncedToRoutine: boolean;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  timeSlot: string;
  chiefComplaint: string;
  status: 'scheduled' | 'in-progress' | 'completed';
  durationSeconds?: number;
  createdAt: string;
  prescription?: DigitalPrescription;
}

export type ConflictSeverity = 'conflict' | 'caution' | 'synergy' | 'safe';

export interface ConflictResult {
  ingredientA: string;
  ingredientB: string;
  severity: ConflictSeverity;
  badgeLabel: string;
  scoreLabel: string;
  score: number;
  description: string;
  timingProtocol: string;
}

export interface RoutineConflictAudit {
  period: 'AM' | 'PM';
  stepA: string;
  stepB: string;
  result: ConflictResult;
}

export interface ParsedIngredient {
  raw: string;
  category: 'comedogenic' | 'active' | 'barrier' | 'humectant' | 'allergen' | 'base';
  comedogenicRating: number; // 0 - 5
  note: string;
  isFlagged: boolean;
}

export interface INCIAnalysisResult {
  totalCount: number;
  safetyScore: number; // 0 - 100
  verdict: string;
  barrierLipids: ParsedIngredient[];
  beneficialActives: ParsedIngredient[];
  humectants: ParsedIngredient[];
  comedogenicFlags: ParsedIngredient[]; // Rating 3-5
  allergenFlags: ParsedIngredient[];
  neutralIngredients: ParsedIngredient[];
}

export interface DashboardMetrics {
  hydrationIndex: number;
  sensitivityScore: number;
  sensitivityLabel: SensitivityLevel;
  uvRiskScore: number;
  uvRiskLabel: string;
  barrierResilience: number;
  summaryHeadline: string;
  summaryBody: string;
  directives: Array<{ title: string; detail: string }>;
}

export interface SkinWisePersistedState {
  userProfile: UserProfile;
  activeRoutine: ActiveRoutine;
  pantryShelf: PantryItem[];
  journalLogs: JournalLog[];
  appointments: Appointment[];
}
