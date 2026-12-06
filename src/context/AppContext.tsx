import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_AI_ESTIMATE_ITEMS,
  INITIAL_MATERIAL_QC,
  INITIAL_MILESTONES,
  INITIAL_PROPERTY_SCANS,
  STUDIOS,
} from '../data/mockData';
import type {
  AudienceRole,
  CreditTransaction,
  EstimateLineItem,
  FinishTier,
  HomeVisitBooking,
  MasterBrief,
  MaterialQCEntry,
  ProjectMilestone,
  PropertyScanObservation,
  RenderVersion,
  StudioProfile,
} from '../types/heybuddy';

interface AppState {
  role: AudienceRole;
  selectedCitySlug: string;
  userPhone: string | null;
  userName: string | null;
  credits: number;
  creditLedger: CreditTransaction[];
  shortlistedStudioIds: string[];
  likedIdeaIds: string[];
  visitBookings: HomeVisitBooking[];
  briefs: MasterBrief[];
  renders: RenderVersion[];
  estimateItems: EstimateLineItem[];
  milestones: ProjectMilestone[];
  materialQC: MaterialQCEntry[];
  propertyScans: PropertyScanObservation[];
  customStudios: StudioProfile[];
  acceptedLeadIds: string[];
}

const DEFAULT_BRIEF: MasterBrief = {
  id: 'brief-demo-1',
  projectName: 'DLF Phase 4 — 3BHK Warm Modern',
  city: 'Gurgaon',
  locality: 'DLF Phase 4',
  homeType: '3BHK Apartment',
  areaSqFt: 1680,
  stage: 'keys_in_hand',
  budgetRangeLakhs: '₹12L – ₹18L',
  timelineMonths: '3 months',
  household: { adults: 2, children: 1, elderly: 1 },
  crossRoomNeeds: ['Elderly-friendly', 'Low-maintenance', 'Vastu-compliant'],
  rooms: [
    {
      id: 'rm-1',
      name: 'Living & Dining',
      type: 'Living',
      dimensionsFt: '22 × 14 ft',
      areaSqFt: 308,
      style: 'Warm Modern',
      notes: 'Need concealed TV wiring, 6-seater dining, and warm cove lighting.',
      conditionNotes: 'Builder gypsum wall slightly uneven near balcony door.',
    },
    {
      id: 'rm-2',
      name: 'Kitchen',
      type: 'Kitchen',
      dimensionsFt: '11 × 9 ft',
      areaSqFt: 99,
      style: 'Warm Modern',
      notes: 'L-shaped BWP 710 ply, tall pantry unit, quartz counter.',
    },
    {
      id: 'rm-3',
      name: 'Master Bedroom',
      type: 'Master Bedroom',
      dimensionsFt: '15 × 12 ft',
      areaSqFt: 180,
      style: 'Contemporary Indian',
      notes: 'Floor-to-ceiling wardrobe with loft, hydraulic queen bed.',
    },
  ],
  status: 'draft',
  version: 1,
  matchedStudioIds: ['st-1', 'st-2', 'st-6'],
};

const INITIAL_STATE: AppState = {
  role: 'homeowner',
  selectedCitySlug: 'gurgaon',
  userPhone: null,
  userName: null,
  credits: 30,
  creditLedger: [
    {
      id: 'tx-init',
      type: 'welcome_bonus',
      amount: 30,
      description: 'New account welcome credit (~7 AI room designs)',
      timestamp: '28 Nov 2026',
    },
  ],
  shortlistedStudioIds: ['st-1'],
  likedIdeaIds: [],
  visitBookings: [],
  briefs: [DEFAULT_BRIEF],
  renders: [
    {
      id: 'ren-demo-1',
      roomName: 'Living & Dining',
      prompt: 'Warm Modern Indian living room with teak TV unit, cane accent chair & sheer linen curtains',
      style: 'Warm Modern',
      imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
      beforeImageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80',
      createdAt: '28 Nov 2026, 20:45',
      costSpent: 0,
    },
  ],
  estimateItems: INITIAL_AI_ESTIMATE_ITEMS,
  milestones: INITIAL_MILESTONES,
  materialQC: INITIAL_MATERIAL_QC,
  propertyScans: INITIAL_PROPERTY_SCANS,
  customStudios: [],
  acceptedLeadIds: [],
};

const STORAGE_KEY = 'heybuddy_app_state_v1';

interface AppContextValue extends AppState {
  allStudios: StudioProfile[];
  setRole: (role: AudienceRole) => void;
  setSelectedCitySlug: (slug: string) => void;
  loginWithOtp: (phone: string, name?: string) => void;
  logout: () => void;
  spendCredits: (amount: number, type: CreditTransaction['type'], description: string) => boolean;
  topUpCredits: (amount: number) => void;
  toggleShortlistStudio: (studioId: string) => void;
  toggleLikeIdea: (ideaId: string) => void;
  resetIdeaPreferences: () => void;
  addVisitBooking: (booking: Omit<HomeVisitBooking, 'id' | 'status' | 'createdAt'>) => HomeVisitBooking;
  cancelVisitBooking: (id: string) => void;
  updateBrief: (brief: MasterBrief) => void;
  addBrief: (brief: MasterBrief) => void;
  deleteBrief: (briefId: string) => void;
  approveAndBroadcastBrief: (briefId: string) => void;
  addRenderVersion: (render: Omit<RenderVersion, 'id' | 'createdAt'>) => void;
  updateEstimateTier: (itemId: string, tier: FinishTier) => void;
  updateMilestoneStatus: (
    milestoneId: string,
    status: ProjectMilestone['status'],
    comment?: string
  ) => void;
  addMaterialQC: (entry: Omit<MaterialQCEntry, 'id' | 'checkedAt'>) => void;
  registerStudio: (studio: Omit<StudioProfile, 'id' | 'slug' | 'rating' | 'reviewCount' | 'isNewListing' | 'isVerified' | 'aiMatchScore' | 'completedProjects'>) => StudioProfile;
  acceptLead: (briefId: string) => void;
  isAuthModalOpen: boolean;
  authMode: 'login' | 'signup';
  openAuthModal: (reason?: string, mode?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  authReason: string | null;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isContactOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
  isFreeVisitOpen: boolean;
  openFreeVisit: () => void;
  closeFreeVisit: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...INITIAL_STATE, ...JSON.parse(raw) };
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_STATE;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [authReason, setAuthReason] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isFreeVisitOpen, setIsFreeVisitOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allStudios = [...state.customStudios, ...STUDIOS];

  const setRole = (role: AudienceRole) => setState((s) => ({ ...s, role }));
  const setSelectedCitySlug = (selectedCitySlug: string) =>
    setState((s) => ({ ...s, selectedCitySlug }));

  const loginWithOtp = (phone: string, name?: string) => {
    setState((s) => ({
      ...s,
      userPhone: phone,
      userName: name?.trim() || s.userName || 'Homeowner',
    }));
    setIsAuthModalOpen(false);
    setAuthReason(null);
  };

  const logout = () => {
    setState((s) => ({ ...s, userPhone: null }));
  };

  const spendCredits = (
    amount: number,
    type: CreditTransaction['type'],
    description: string
  ): boolean => {
    if (state.credits < amount) return false;
    setState((s) => ({
      ...s,
      credits: s.credits - amount,
      creditLedger: [
        {
          id: `tx-${Date.now()}`,
          type,
          amount: -amount,
          description,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        },
        ...s.creditLedger,
      ],
    }));
    return true;
  };

  const topUpCredits = (amount: number) => {
    setState((s) => ({
      ...s,
      credits: s.credits + amount,
      creditLedger: [
        {
          id: `tx-${Date.now()}`,
          type: 'topup',
          amount,
          description: `Razorpay credit top-up (₹${amount})`,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        },
        ...s.creditLedger,
      ],
    }));
  };

  const toggleShortlistStudio = (studioId: string) => {
    setState((s) => ({
      ...s,
      shortlistedStudioIds: s.shortlistedStudioIds.includes(studioId)
        ? s.shortlistedStudioIds.filter((id) => id !== studioId)
        : [...s.shortlistedStudioIds, studioId],
    }));
  };

  const toggleLikeIdea = (ideaId: string) => {
    setState((s) => ({
      ...s,
      likedIdeaIds: s.likedIdeaIds.includes(ideaId)
        ? s.likedIdeaIds.filter((id) => id !== ideaId)
        : [...s.likedIdeaIds, ideaId],
    }));
  };

  const resetIdeaPreferences = () => {
    setState((s) => ({ ...s, likedIdeaIds: [] }));
  };

  const addVisitBooking = (
    booking: Omit<HomeVisitBooking, 'id' | 'status' | 'createdAt'>
  ): HomeVisitBooking => {
    const newBooking: HomeVisitBooking = {
      ...booking,
      id: `vis-${Date.now().toString().slice(-5)}`,
      status: 'scheduled',
      createdAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    };
    setState((s) => ({
      ...s,
      visitBookings: [newBooking, ...s.visitBookings],
    }));
    return newBooking;
  };

  const cancelVisitBooking = (id: string) => {
    setState((s) => ({
      ...s,
      visitBookings: s.visitBookings.map((b) =>
        b.id === id ? { ...b, status: 'cancelled' } : b
      ),
    }));
  };

  const updateBrief = (brief: MasterBrief) => {
    setState((s) => ({
      ...s,
      briefs: s.briefs.map((b) => (b.id === brief.id ? { ...brief, version: b.version + 1 } : b)),
    }));
  };

  const approveAndBroadcastBrief = (briefId: string) => {
    setState((s) => ({
      ...s,
      briefs: s.briefs.map((b) =>
        b.id === briefId
          ? {
              ...b,
              status: 'broadcasted',
              approvedAt: new Date().toLocaleString('en-IN', {
                day: '2-digit',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              }),
            }
          : b
      ),
    }));
  };

  const addRenderVersion = (render: Omit<RenderVersion, 'id' | 'createdAt'>) => {
    setState((s) => ({
      ...s,
      renders: [
        {
          ...render,
          id: `ren-${Date.now()}`,
          createdAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        },
        ...s.renders,
      ],
    }));
  };

  const updateEstimateTier = (itemId: string, tier: FinishTier) => {
    setState((s) => ({
      ...s,
      estimateItems: s.estimateItems.map((it) =>
        it.id === itemId ? { ...it, tier } : it
      ),
    }));
  };

  const updateMilestoneStatus = (
    milestoneId: string,
    status: ProjectMilestone['status'],
    comment?: string
  ) => {
    setState((s) => ({
      ...s,
      milestones: s.milestones.map((m) =>
        m.id === milestoneId
          ? {
              ...m,
              status,
              homeownerComment: comment ?? m.homeownerComment,
              updatedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
            }
          : m
      ),
    }));
  };

  const addMaterialQC = (entry: Omit<MaterialQCEntry, 'id' | 'checkedAt'>) => {
    setState((s) => ({
      ...s,
      materialQC: [
        {
          ...entry,
          id: `qc-${Date.now()}`,
          checkedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        },
        ...s.materialQC,
      ],
    }));
  };

  const registerStudio = (
    studio: Omit<StudioProfile, 'id' | 'slug' | 'rating' | 'reviewCount' | 'isNewListing' | 'isVerified' | 'aiMatchScore' | 'completedProjects'>
  ): StudioProfile => {
    const newStudio: StudioProfile = {
      ...studio,
      id: `st-custom-${Date.now()}`,
      slug: studio.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      rating: null,
      reviewCount: 0,
      isNewListing: true,
      isVerified: false,
      aiMatchScore: 85,
      completedProjects: 0,
    };
    setState((s) => ({
      ...s,
      customStudios: [newStudio, ...s.customStudios],
    }));
    return newStudio;
  };

  const acceptLead = (briefId: string) => {
    setState((s) => ({
      ...s,
      acceptedLeadIds: s.acceptedLeadIds.includes(briefId)
        ? s.acceptedLeadIds
        : [...s.acceptedLeadIds, briefId],
    }));
  };

  const addBrief = (brief: MasterBrief) => {
    setState((s) => ({
      ...s,
      briefs: [brief, ...s.briefs],
    }));
  };

  const deleteBrief = (briefId: string) => {
    setState((s) => ({
      ...s,
      briefs: s.briefs.filter((b) => b.id !== briefId),
    }));
  };

  const openAuthModal = (reason?: string, mode: 'login' | 'signup' = 'login') => {
    setAuthReason(reason ?? null);
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthReason(null);
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        allStudios,
        setRole,
        setSelectedCitySlug,
        loginWithOtp,
        logout,
        spendCredits,
        topUpCredits,
        toggleShortlistStudio,
        toggleLikeIdea,
        resetIdeaPreferences,
        addVisitBooking,
        cancelVisitBooking,
        updateBrief,
        addBrief,
        deleteBrief,
        approveAndBroadcastBrief,
        addRenderVersion,
        updateEstimateTier,
        updateMilestoneStatus,
        addMaterialQC,
        registerStudio,
        acceptLead,
        isAuthModalOpen,
        authMode,
        openAuthModal,
        closeAuthModal,
        authReason,
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        isContactOpen,
        openContact: () => setIsContactOpen(true),
        closeContact: () => setIsContactOpen(false),
        isFreeVisitOpen,
        openFreeVisit: () => setIsFreeVisitOpen(true),
        closeFreeVisit: () => setIsFreeVisitOpen(false),
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
