export type AudienceRole = 'homeowner' | 'designer';

export type ProjectStage =
  | 'keys_in_hand'
  | 'builder_handover'
  | 'renovation_occupied';

export type FinishTier = 'economy' | 'standard' | 'premium';

export interface CityInfo {
  slug: string;
  name: string;
  state: string;
  rateMultiplier: number; // relative to Delhi NCR = 1.0
  avg3BhkRange: string;
  studioCount: number;
  homeVisitSupported: boolean;
  localities: string[];
}

export interface StudioProfile {
  id: string;
  slug: string;
  name: string;
  leadDesigner: string;
  city: string;
  citySlug: string;
  localities: string[];
  servicePincodes: string[];
  rating: number | null;
  reviewCount: number;
  isNewListing: boolean;
  isVerified: boolean;
  minProjectValueLakhs: number | null;
  soonestAvailabilityDays: number;
  aiMatchScore: number;
  styles: string[];
  services: string[];
  summary: string;
  portfolioImages: string[];
  completedProjects: number;
  phoneMasked: string;
  phonePermitted: boolean;
}

export interface RoomRequirement {
  id: string;
  name: string;
  type: string;
  dimensionsFt: string;
  areaSqFt: number;
  style: string;
  notes: string;
  conditionNotes?: string;
}

export interface MasterBrief {
  id: string;
  projectName: string;
  city: string;
  locality: string;
  homeType: string;
  areaSqFt: number;
  stage: ProjectStage;
  budgetRangeLakhs: string;
  timelineMonths: string;
  household: {
    adults: number;
    children: number;
    elderly: number;
  };
  crossRoomNeeds: string[];
  rooms: RoomRequirement[];
  status: 'draft' | 'approved' | 'broadcasted';
  version: number;
  approvedAt?: string;
  matchedStudioIds: string[];
}

export interface HomeVisitBooking {
  id: string;
  name: string;
  phone: string;
  city: string;
  locality: string;
  homeType: string;
  stage: ProjectStage;
  preferredDate: string;
  preferredSlot: string;
  notes: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface EstimateLineItem {
  id: string;
  category: 'Civil & Finishes' | 'Modular Work' | 'Furniture' | 'Finishing & Lighting';
  room: string;
  item: string;
  unit: string;
  quantity: number;
  tier: FinishTier;
  rates: Record<FinishTier, number>; // INR per unit at Delhi NCR base
  confidence: 'High' | 'Medium' | 'Directional';
}

export interface RenderVersion {
  id: string;
  roomName: string;
  prompt: string;
  style: string;
  imageUrl: string;
  beforeImageUrl: string;
  createdAt: string;
  costSpent: number;
}

export interface QuoteDocumentSummary {
  id: string;
  studioLabel: string;
  fileName: string;
  fileSizeMb: number;
  isScopeOnly: boolean;
  declaredTotal: number | null;
  gstIncluded: boolean;
  timelineWeeks: number | null;
  exclusions: string[];
}

export interface NormalizedComparisonRow {
  id: string;
  category: string;
  item: string;
  unit: string;
  values: Record<
    string,
    {
      qty: string;
      spec: string;
      rate: number | null;
      total: number | null;
      status: 'matched' | 'lower_spec' | 'higher_spec' | 'missing' | 'scope_only';
    }
  >;
  discrepancyReason: 'Scope' | 'Area/Qty' | 'Rate' | 'Specification' | 'Aligned';
  neutralNote: string;
}

export interface DesignIdea {
  id: string;
  title: string;
  room: string;
  style: string;
  colour: string;
  city: string;
  isAiGenerated: boolean;
  estimatedCostLakhs: string;
  imageUrl: string;
  tags: string[];
}

export interface ProjectMilestone {
  id: string;
  projectTitle: string;
  stageName: string;
  deliverable: string;
  targetDate: string;
  status: 'pending' | 'in_progress' | 'awaiting_approval' | 'approved' | 'issue_raised';
  photoUrl?: string;
  homeownerComment?: string;
  updatedAt: string;
}

export interface MaterialQCEntry {
  id: string;
  category: string;
  brand: string;
  agreedSpec: string;
  deliveredSpec: string;
  status: 'verified' | 'mismatch' | 'pending';
  checkedAt: string;
  notes: string;
}

export interface PropertyScanObservation {
  id: string;
  area: 'Walls' | 'Floors' | 'Ceilings' | 'Electrical' | 'Plumbing';
  initialFinding: string;
  finalStatus: 'Resolved' | 'Snag Open' | 'Verified OK';
  severity: 'Low' | 'Medium' | 'High';
}

export interface CreditTransaction {
  id: string;
  type: 'welcome_bonus' | 'floor_plan_read' | 'ai_render' | 'topup';
  amount: number; // positive for credit, negative for debit
  description: string;
  timestamp: string;
}
