import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUp,
  Check,
  CheckCircle2,
  Coins,
  CreditCard,
  Layers,
  Lock,
  MapPin,
  MicOff,
  Paperclip,
  RefreshCw,
  Send,
  SlidersHorizontal,
  Sparkles,
  Upload,
  Wand2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CITIES } from '../data/mockData';
import type { FinishTier, ProjectStage } from '../types/heybuddy';

const HOUSEHOLD_OPTIONS = [
  { id: 'adults', title: 'Adults', sub: 'You + partner / siblings', emoji: '🧑' },
  { id: 'toddlers', title: 'Kids under 5', sub: 'Toddler-safe materials', emoji: '👶' },
  { id: 'kids', title: 'Kids 6 – 12', sub: 'Study + play needs', emoji: '🧒' },
  { id: 'teens', title: 'Teens', sub: 'Private space matters', emoji: '🎓' },
  { id: 'elderly', title: 'Elderly', sub: 'Easy-access design', emoji: '👴' },
];

const STAGE_OPTIONS: { id: ProjectStage; title: string; sub: string; emoji: string }[] = [
  { id: 'keys_in_hand', title: 'I have the keys', sub: 'Empty flat, ready to start', emoji: '🔑' },
  { id: 'builder_handover', title: 'Fitting out unfinished', sub: 'Builder hand-over is rough', emoji: '🚧' },
  { id: 'renovation_occupied', title: 'Live-in renovation', sub: "I'll be living here through it", emoji: '🛋️' },
];

const STYLE_CARDS = [
  { id: '01', label: 'Modern Minimal', subtitle: 'Warm oak, lime-wash walls & linen upholstery' },
  { id: '02', label: 'Heritage Warm', subtitle: 'Teak joinery, cane weaves & brass accents' },
  { id: '03', label: 'Mid-Century', subtitle: 'Walnut credenzas, fluted glass & terrazzo' },
  { id: '04', label: 'Quiet Maximalist', subtitle: 'Deep teal walls, tan leather & curated art' },
];

const ROOM_SCOPE_OPTIONS = [
  { id: 'Living + Dining', detail: 'TV unit, false ceiling, lighting & dining' },
  { id: 'Master Bedroom', detail: 'Wardrobe, upholstered bed & side tables' },
  { id: 'Modular Kitchen', detail: 'Base + wall units, quartz & tall pantry' },
  { id: "Kids' Bedroom", detail: 'Wardrobe, study desk & storage bed' },
  { id: 'Guest / Study', detail: 'Workstation, bookshelves & sofa-cum-bed' },
  { id: 'Civil + Paint', detail: 'Putty, Royale finish & electrical points' },
];

const GENERATED_GALLERY = [
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80',
];

export const AiInteriorDesignPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    userPhone,
    credits,
    spendCredits,
    topUpCredits,
    openAuthModal,
    openContact,
    renders,
    addRenderVersion,
    estimateItems,
    updateEstimateTier,
    selectedCitySlug,
    setSelectedCitySlug,
    addBrief,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'Design' | 'Visualiser' | 'Inputs' | 'Estimate'>('Design');
  const [step, setStep] = useState(1);

  // Wizard State
  const [household, setHousehold] = useState<string[]>(['adults']);
  const [stage, setStage] = useState<ProjectStage>('keys_in_hand');
  const [homeSize, setHomeSize] = useState('3BHK');
  const [areaSqft, setAreaSqft] = useState(1350);
  const [selectedRooms, setSelectedRooms] = useState<string[]>([
    'Living + Dining',
    'Master Bedroom',
    'Modular Kitchen',
    'Civil + Paint',
  ]);
  const [style, setStyle] = useState('Modern Minimal');
  const [globalTier, setGlobalTier] = useState<FinishTier>('standard');
  const [savedNotice, setSavedNotice] = useState(false);

  // Chat Assistant State
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Let's design your home. Answer a few quick questions in the studio — everything saves as you go. Have a floor plan or room photo? Upload it in the Visualiser tab and I'll generate photoreal renders.",
    },
  ]);

  // Floor Plan & Render Visualiser State
  const [planFileName, setPlanFileName] = useState<string | null>(null);
  const [planError, setPlanError] = useState<string | null>(null);
  const [activeRoom, setActiveRoom] = useState('Living & Dining');
  const [customPrompt, setCustomPrompt] = useState(
    'Warm oak TV unit, cane accent chair, sheer linen curtains, concealed warm cove lighting'
  );
  const [activeRenderIdx, setActiveRenderIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(55);
  const [isGenerating, setIsGenerating] = useState(false);
  const [topUpOpen, setTopUpOpen] = useState(false);
  const [briefSentMsg, setBriefSentMsg] = useState(false);

  const activeCity =
    CITIES.find((c) => c.slug === selectedCitySlug) ||
    CITIES.find((c) => c.slug === 'delhi-ncr')!;
  const currentRender = renders[activeRenderIdx] || renders[0];

  const totalEstimate = useMemo(() => {
    return estimateItems.reduce((sum, item) => {
      const unitRate = item.rates[item.tier] * activeCity.rateMultiplier;
      return sum + Math.round(unitRate * item.quantity);
    }, 0);
  }, [estimateItems, activeCity.rateMultiplier]);

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  const toggleHousehold = (id: string) => {
    setHousehold((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleRoom = (id: string) => {
    setSelectedRooms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyGlobalTier = (tier: FinishTier) => {
    setGlobalTier(tier);
    estimateItems.forEach((item) => updateEstimateTier(item.id, tier));
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    const reply = `Noted "${trimmed}" in your ${homeSize} (${activeCity.name}) brief. Updated your ${style} suggestions and indicative estimate (${formatINR(totalEstimate)}).`;
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'ai', text: reply },
    ]);
    setChatInput('');
  };

  const handlePlanUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setPlanError('Unsupported format. Please upload a JPEG, PNG, or WebP floor plan.');
      return;
    }
    setPlanError(null);
    setPlanFileName(file.name);
    if (userPhone) {
      spendCredits(2, 'floor_plan_read', `Floor plan read: ${file.name}`);
    }
  };

  const handleGenerate = (overridePrompt?: string) => {
    if (!userPhone) {
      openAuthModal(
        'Verify your mobile via OTP to generate AI room renders and unlock your ₹30 welcome credit.',
        'signup'
      );
      return;
    }
    if (credits < 4) {
      setTopUpOpen(true);
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      const ok = spendCredits(4, 'ai_render', `AI render: ${activeRoom} (${style})`);
      if (ok) {
        const nextImg = GENERATED_GALLERY[(renders.length + 1) % GENERATED_GALLERY.length];
        addRenderVersion({
          roomName: activeRoom,
          prompt: overridePrompt || customPrompt,
          style,
          imageUrl: nextImg,
          beforeImageUrl:
            'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80',
          costSpent: 4,
        });
        setActiveRenderIdx(0);
      }
      setIsGenerating(false);
    }, 550);
  };

  const handleSaveBrief = () => {
    const budgetLakhs = `₹${(totalEstimate / 100000).toFixed(1)}L`;
    addBrief({
      id: `brief-${Date.now()}`,
      projectName: `${homeSize} · ${style}`,
      city: activeCity.name,
      locality: activeCity.localities[0] || activeCity.name,
      homeType: `${homeSize} Apartment`,
      areaSqFt: areaSqft,
      stage,
      budgetRangeLakhs: budgetLakhs,
      timelineMonths: '3 months',
      household: {
        adults: household.includes('adults') ? 2 : 1,
        children: household.some((h) => ['toddlers', 'kids', 'teens'].includes(h)) ? 1 : 0,
        elderly: household.includes('elderly') ? 1 : 0,
      },
      crossRoomNeeds: [style, `${globalTier} tier`],
      rooms: selectedRooms.map((r, i) => ({
        id: `rm-${Date.now()}-${i}`,
        name: r,
        type: r,
        dimensionsFt: 'Standard',
        areaSqFt: Math.round(areaSqft / Math.max(selectedRooms.length, 1)),
        style,
        notes: `${globalTier} specification`,
      })),
      status: 'draft',
      version: 1,
      matchedStudioIds: ['st-1', 'st-2'],
    });
    setSavedNotice(true);
    setActiveTab('Estimate');
  };

  const canContinue = step !== 1 || household.length > 0;

  return (
    <div className="min-h-[calc(100vh-62px)] flex flex-col lg:flex-row bg-white">
      {/* Left Column: HeyBuddy AI Chat */}
      <div className="w-full lg:w-[360px] xl:w-[390px] border-b lg:border-b-0 lg:border-r border-[#EAE8E3] flex flex-col bg-[#FDFCFB] shrink-0">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#EAE8E3] bg-white">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E2DC] text-[12.5px] font-medium text-[#161616] hover:bg-[#FAF9F7] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTopUpOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E2DC] bg-[#FAF9F7] text-[12px] font-mono-label font-semibold text-[#161616] hover:border-[#C8543A] cursor-pointer"
            >
              <Coins className="w-3.5 h-3.5 text-[#C8543A]" />
              <span>₹{credits}</span>
            </button>
            <button
              type="button"
              onClick={openContact}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E2DC] text-[12px] font-medium text-[#3D3A36] hover:bg-[#FAF9F7] cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C8543A]" />
              <span>Contact</span>
            </button>
          </div>
        </div>

        <div className="flex-1 p-4 sm:p-5 space-y-3 overflow-y-auto max-h-[280px] lg:max-h-none">
          <div className="flex items-center gap-1.5 font-mono-label text-[10.5px] uppercase tracking-[0.14em] text-[#C8543A]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>RED SOIL AI</span>
          </div>

          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`rounded-2xl px-4 py-3.5 text-[13.5px] leading-relaxed ${
                m.sender === 'ai'
                  ? 'bg-white border border-[#EAE8E3] text-[#161616] shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
                  : 'bg-[#161616] text-white ml-6'
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        <div className="p-3.5 border-t border-[#EAE8E3] bg-white">
          <div className="flex justify-end mb-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] text-[#78716C]">
              <MicOff className="w-3 h-3 text-[#C8543A]" />
              Voice
            </span>
          </div>
          <form
            onSubmit={handleSendChat}
            className="flex items-center gap-2 rounded-full border border-[#DFDBD4] focus-within:border-[#161616] px-3 py-1.5 bg-white"
          >
            <button
              type="button"
              title="Open Visualiser / Floor plan upload"
              onClick={() => setActiveTab('Visualiser')}
              className="p-1 text-[#78716C] hover:text-[#161616] cursor-pointer"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Tell Red Soil AI about your home..."
              className="flex-1 text-[13px] text-[#161616] placeholder:text-[#9A948C] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-7 h-7 rounded-full bg-[#EFEFED] hover:bg-[#161616] hover:text-white text-[#57534E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Right Column: Tabs & Workspace */}
      <div className="flex-1 flex flex-col bg-white min-w-0">
        {/* Tabs Header */}
        <div className="px-5 sm:px-8 pt-4 border-b border-[#EAE8E3] flex items-center gap-5 overflow-x-auto scrollbar-none">
          {(['Design', 'Visualiser', 'Inputs', 'Estimate'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-[13.5px] font-medium border-b-2 transition-colors cursor-pointer shrink-0 ${
                activeTab === tab
                  ? 'border-[#C8543A] text-[#161616]'
                  : 'border-transparent text-[#78716C] hover:text-[#161616]'
              }`}
            >
              {tab === 'Visualiser' ? 'AI Visualiser (₹4)' : tab}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="flex-1 p-5 sm:p-8 lg:p-10 overflow-y-auto">
          {activeTab === 'Design' && (
            <div className="max-w-[720px]">
              {/* 5-segment progress bar */}
              <div className="flex items-center gap-2 mb-6">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    className={`h-[3px] flex-1 rounded-full transition-colors ${
                      n <= step ? 'bg-[#C8543A]' : 'bg-[#EAE8E3]'
                    }`}
                  />
                ))}
                <span className="font-mono-label text-[11px] text-[#78716C] ml-2">
                  {step} / 5
                </span>
              </div>

              <div className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#C8543A] font-medium">
                STEP {step} OF 5
              </div>

              {step === 1 && (
                <div>
                  <h1 className="font-display text-[26px] sm:text-[30px] font-bold text-[#161616] mt-1">
                    Who lives here?
                  </h1>
                  <p className="text-[14px] text-[#6E6A64] mt-1">
                    We&apos;ll plan bedrooms, safety and storage around this.
                  </p>

                  <div className="mt-6 flex items-center gap-2">
                    <span className="text-[13.5px] font-semibold text-[#161616]">
                      People in the home
                    </span>
                    <span className="font-mono-label text-[10px] px-1.5 py-0.5 rounded bg-[#FDF2EF] text-[#C8543A] font-medium">
                      REQUIRED
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#78716C] mt-0.5">
                    Tap everything that applies — pick more than one.
                  </p>

                  <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {HOUSEHOLD_OPTIONS.map((opt) => {
                      const active = household.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleHousehold(opt.id)}
                          className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#C8543A] bg-[#FDF7F5] shadow-xs'
                              : 'border-[#EAE8E3] bg-white hover:border-[#D6D1C9]'
                          }`}
                        >
                          <div className="text-xl mb-2">{opt.emoji}</div>
                          <div className="text-[13.5px] font-semibold text-[#161616]">
                            {opt.title}
                          </div>
                          <div className="text-[11.5px] text-[#78716C] mt-0.5">{opt.sub}</div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-7 text-[13.5px] font-semibold text-[#161616]">
                    Where are you in the project?
                  </div>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {STAGE_OPTIONS.map((opt) => {
                      const active = stage === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setStage(opt.id)}
                          className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#C8543A] bg-[#FDF7F5] shadow-xs'
                              : 'border-[#EAE8E3] bg-white hover:border-[#D6D1C9]'
                          }`}
                        >
                          <div className="text-xl mb-2">{opt.emoji}</div>
                          <div className="text-[13.5px] font-semibold text-[#161616]">
                            {opt.title}
                          </div>
                          <div className="text-[11.5px] text-[#78716C] mt-0.5">{opt.sub}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h1 className="font-display text-[26px] sm:text-[30px] font-bold text-[#161616] mt-1">
                    Tell us about your flat
                  </h1>
                  <p className="text-[14px] text-[#6E6A64] mt-1">
                    Used to benchmark local material and labour rates across 26 Indian cities.
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label className="block text-[13px] font-semibold text-[#161616] mb-2">
                        City ({activeCity.rateMultiplier}× rate card)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {CITIES.slice(0, 8).map((c) => (
                          <button
                            key={c.slug}
                            type="button"
                            onClick={() => setSelectedCitySlug(c.slug)}
                            className={`px-3.5 py-2 rounded-full text-[13px] border transition-colors cursor-pointer ${
                              selectedCitySlug === c.slug
                                ? 'bg-[#161616] text-white border-[#161616]'
                                : 'bg-white text-[#3D3A36] border-[#E5E2DC] hover:bg-[#FAF9F7]'
                            }`}
                          >
                            {c.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#161616] mb-2">
                        Configuration
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {['2BHK', '3BHK', '4BHK / Villa', '1BHK'].map((cfg) => (
                          <button
                            key={cfg}
                            type="button"
                            onClick={() => setHomeSize(cfg)}
                            className={`py-3 rounded-xl border text-[13.5px] font-semibold cursor-pointer ${
                              homeSize === cfg
                                ? 'border-[#C8543A] bg-[#FDF7F5] text-[#161616]'
                                : 'border-[#EAE8E3] text-[#57534E]'
                            }`}
                          >
                            {cfg}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-[#161616] mb-2">
                        Carpet area:{' '}
                        <span className="font-mono-label text-[#C8543A]">{areaSqft} sq.ft</span>
                      </label>
                      <input
                        type="range"
                        min={600}
                        max={3500}
                        step={50}
                        value={areaSqft}
                        onChange={(e) => setAreaSqft(Number(e.target.value))}
                        className="w-full accent-[#C8543A]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h1 className="font-display text-[26px] sm:text-[30px] font-bold text-[#161616] mt-1">
                    Which rooms are in scope?
                  </h1>
                  <p className="text-[14px] text-[#6E6A64] mt-1">
                    Select the spaces every shortlisted designer should quote on.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ROOM_SCOPE_OPTIONS.map((rm) => {
                      const active = selectedRooms.includes(rm.id);
                      return (
                        <button
                          key={rm.id}
                          type="button"
                          onClick={() => toggleRoom(rm.id)}
                          className={`rounded-2xl border p-4 text-left flex items-start justify-between gap-3 transition-all cursor-pointer ${
                            active
                              ? 'border-[#C8543A] bg-[#FDF7F5]'
                              : 'border-[#EAE8E3] bg-white hover:border-[#D6D1C9]'
                          }`}
                        >
                          <div>
                            <div className="text-[14px] font-semibold text-[#161616]">{rm.id}</div>
                            <div className="text-[12px] text-[#78716C] mt-0.5">{rm.detail}</div>
                          </div>
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              active ? 'bg-[#C8543A] text-white' : 'border border-[#D6D1C9]'
                            }`}
                          >
                            {active && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h1 className="font-display text-[26px] sm:text-[30px] font-bold text-[#161616] mt-1">
                    Pick your aesthetic &amp; finish tier
                  </h1>
                  <p className="text-[14px] text-[#6E6A64] mt-1">
                    Matched studios will attach relevant completed Indian projects.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {STYLE_CARDS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setStyle(s.label)}
                        className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          style === s.label
                            ? 'border-[#C8543A] bg-[#FDF7F5]'
                            : 'border-[#EAE8E3] bg-white hover:border-[#D6D1C9]'
                        }`}
                      >
                        <div className="font-mono-label text-[10px] text-[#C8543A]">
                          STYLE {s.id}
                        </div>
                        <div className="text-[14.5px] font-semibold text-[#161616] mt-0.5">
                          {s.label}
                        </div>
                        <div className="text-[12px] text-[#78716C] mt-0.5">{s.subtitle}</div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-6">
                    <div className="text-[13px] font-semibold text-[#161616] mb-2.5">
                      Material finish tier
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {(['economy', 'standard', 'premium'] as FinishTier[]).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => applyGlobalTier(t)}
                          className={`rounded-xl border py-3 px-3 text-center text-[13.5px] font-semibold capitalize cursor-pointer ${
                            globalTier === t
                              ? 'bg-[#161616] text-white border-[#161616]'
                              : 'bg-white text-[#3D3A36] border-[#EAE8E3]'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <h1 className="font-display text-[26px] sm:text-[30px] font-bold text-[#161616] mt-1">
                    Your standardized brief is ready
                  </h1>
                  <p className="text-[14px] text-[#6E6A64] mt-1">
                    Save this project to your left sidebar and inspect the line-by-line cost breakdown or generate AI room visuals.
                  </p>

                  <div className="mt-6 rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7] p-5 space-y-3 text-[13.5px]">
                    <div className="flex justify-between">
                      <span className="text-[#78716C]">Home</span>
                      <span className="font-semibold text-[#161616]">
                        {homeSize} · {areaSqft} sq.ft · {activeCity.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#78716C]">Style &amp; Finish</span>
                      <span className="font-semibold text-[#161616] capitalize">
                        {style} ({globalTier})
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#78716C]">Rooms included</span>
                      <span className="font-semibold text-[#161616]">
                        {selectedRooms.length} areas
                      </span>
                    </div>
                    <div className="pt-3 border-t border-[#EAE8E3] flex justify-between items-center">
                      <span className="font-semibold text-[#161616]">Indicative Budget Band</span>
                      <span className="font-mono-label text-[18px] font-bold text-[#C8543A]">
                        {formatINR(totalEstimate)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: AI Room Visualiser (Floor Plan + Before/After Slider + ₹4 Render) */}
          {activeTab === 'Visualiser' && (
            <div className="max-w-[780px] space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono-label text-[10.5px] uppercase tracking-[0.14em] text-[#C8543A]">
                    AI CONCEPT STUDIO · {activeRoom.toUpperCase()}
                  </span>
                  <h2 className="font-display text-[24px] font-bold text-[#161616] mt-0.5">
                    Floor plan &amp; photoreal room renders
                  </h2>
                </div>
                <span className="rounded-full bg-[#FAF9F7] border border-[#EAE8E3] px-3 py-1 text-[11px] font-medium text-[#6E6A64]">
                  ₹4 / render · ₹2 / floor plan read
                </span>
              </div>

              {/* Floor plan upload */}
              <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#DFDBD4] bg-[#FAF9F7] p-5 text-center cursor-pointer hover:border-[#C8543A]">
                <Upload className="h-5 w-5 text-[#C8543A]" />
                <span className="mt-1.5 text-[13px] font-semibold text-[#161616]">
                  {planFileName
                    ? `Uploaded: ${planFileName}`
                    : 'Upload Floor Plan or Room Photo (JPEG, PNG, WebP)'}
                </span>
                <span className="text-[11.5px] text-[#6E6A64]">
                  Auto-reads room dimensions before generating
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePlanUpload}
                  className="hidden"
                />
              </label>
              {planError && <p className="text-xs text-[#C8543A]">{planError}</p>}

              {/* Room selector pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {['Living & Dining', 'Kitchen', 'Master Bedroom', "Kids' Bedroom"].map((rm) => (
                  <button
                    key={rm}
                    type="button"
                    onClick={() => setActiveRoom(rm)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer shrink-0 ${
                      activeRoom === rm
                        ? 'bg-[#161616] text-white'
                        : 'border border-[#EAE8E3] bg-[#FAF9F7] text-[#6E6A64]'
                    }`}
                  >
                    {rm}
                  </button>
                ))}
              </div>

              {/* Before / After Slider */}
              {currentRender && (
                <div className="space-y-2">
                  <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl border border-[#EAE8E3] select-none">
                    <img
                      src={currentRender.imageUrl}
                      alt={`AI generated ${currentRender.roomName}`}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ width: `${sliderPos}%` }}
                    >
                      <img
                        src={currentRender.beforeImageUrl}
                        alt="Bare room before design"
                        className="h-full w-full max-w-none object-cover"
                        style={{ width: '100%' }}
                      />
                    </div>
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-white shadow-md"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-1.5 shadow-md text-[#161616]">
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                      </div>
                    </div>
                    <span className="absolute left-3 top-3 rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white">
                      Before (Site)
                    </span>
                    <span className="absolute right-3 top-3 rounded-md bg-[#C8543A]/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                      AI Render · {currentRender.style}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    aria-label="Before and after comparison slider"
                    className="w-full accent-[#C8543A] cursor-pointer"
                  />
                </div>
              )}

              {/* Quick Edits & Prompt */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {['Warmer teak wood', 'Lighter ivory walls', 'Add cove lighting'].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleGenerate(`${customPrompt}, ${chip}`)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-1 text-[11.5px] font-medium text-[#161616] hover:border-[#C8543A] cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3 text-[#C8543A]" />
                      {chip} (₹4)
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Describe custom edits..."
                    className="flex-1 rounded-full border border-[#DFDBD4] bg-white px-4 py-2.5 text-[13.5px]"
                  />
                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={() => handleGenerate()}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#161616] px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#2C2A27] disabled:opacity-60 cursor-pointer"
                  >
                    <Wand2 className="h-4 w-4" />
                    {isGenerating ? 'Generating...' : 'Generate (₹4)'}
                  </button>
                </div>
              </div>

              {/* Saved Versions */}
              <div className="border-t border-[#EAE8E3] pt-3">
                <p className="text-[12px] font-semibold text-[#6E6A64] mb-2 flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" /> Saved Render Versions ({renders.length})
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {renders.map((r, idx) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveRenderIdx(idx)}
                      className={`shrink-0 rounded-xl border p-2 text-left text-[11px] w-40 cursor-pointer ${
                        idx === activeRenderIdx
                          ? 'border-[#C8543A] bg-[#FDF7F5]'
                          : 'border-[#EAE8E3] bg-[#FAF9F7]'
                      }`}
                    >
                      <p className="font-bold text-[#161616] truncate">{r.roomName}</p>
                      <p className="text-[#6E6A64] truncate">
                        {r.style} · {r.createdAt}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Captured Brief Inputs */}
          {activeTab === 'Inputs' && (
            <div className="max-w-[660px] space-y-4">
              <h2 className="font-display text-[24px] font-bold text-[#161616]">
                Captured Brief Inputs
              </h2>
              <div className="rounded-2xl border border-[#EAE8E3] divide-y divide-[#EAE8E3] text-[13.5px]">
                <div className="p-4 flex justify-between gap-4">
                  <span className="text-[#78716C]">Household</span>
                  <span className="font-medium text-[#161616] capitalize">
                    {household.join(', ') || 'Not set'}
                  </span>
                </div>
                <div className="p-4 flex justify-between gap-4">
                  <span className="text-[#78716C]">Property &amp; City</span>
                  <span className="font-medium text-[#161616]">
                    {homeSize} ({areaSqft} sq.ft) · {activeCity.name}
                  </span>
                </div>
                <div className="p-4 flex justify-between gap-4">
                  <span className="text-[#78716C]">Style &amp; Tier</span>
                  <span className="font-medium text-[#161616] capitalize">
                    {style} · {globalTier}
                  </span>
                </div>
                <div className="p-4 flex justify-between gap-4">
                  <span className="text-[#78716C]">Scope</span>
                  <span className="font-medium text-[#161616] text-right">
                    {selectedRooms.join(', ')}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Free Itemized Estimate */}
          {activeTab === 'Estimate' && (
            <div className="max-w-[780px] space-y-5">
              {savedNotice && (
                <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#15803D]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Saved to <strong>Your projects</strong> in the left sidebar!
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="font-mono-label text-[10.5px] uppercase tracking-[0.14em] text-[#C8543A]">
                    INDICATIVE COST BREAKDOWN · {activeCity.name.toUpperCase()} ({activeCity.rateMultiplier}×)
                  </div>
                  <h2 className="font-display text-[26px] font-bold text-[#161616] mt-1">
                    {homeSize} · Itemized Estimate (Free)
                  </h2>
                </div>
                <div className="sm:text-right">
                  <div className="text-[11px] text-[#78716C]">Estimated total</div>
                  <div className="font-mono-label text-[24px] font-bold text-[#C8543A]">
                    {formatINR(totalEstimate)}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-[12px] text-amber-950 flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Indicative Range (~20% variance):</strong> Not a binding studio quotation.
                  Actual quotes depend on site condition, finish brands, and customization.
                </span>
              </div>

              {/* Mobile Cards for Estimate */}
              <div className="space-y-3 md:hidden">
                {estimateItems.map((item) => {
                  const lineVal = Math.round(
                    item.rates[item.tier] * activeCity.rateMultiplier * item.quantity
                  );
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#EAE8E3] bg-white p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[12.5px] font-semibold text-[#161616]">
                            {item.category} · {item.room}
                          </div>
                          <div className="text-[12px] text-[#3D3A36] mt-0.5">{item.item}</div>
                          <div className="font-mono-label text-[11px] text-[#8A847D] mt-0.5">
                            {item.quantity} {item.unit} · {item.confidence} confidence
                          </div>
                        </div>
                        <div className="font-mono-label text-[14px] font-bold text-[#161616] shrink-0">
                          {formatINR(lineVal)}
                        </div>
                      </div>
                      <div className="inline-flex rounded-full border border-[#EAE8E3] bg-[#FAF9F7] p-0.5">
                        {(['economy', 'standard', 'premium'] as FinishTier[]).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => updateEstimateTier(item.id, t)}
                            className={`rounded-full px-3 py-1 text-[11px] font-medium capitalize cursor-pointer ${
                              item.tier === t
                                ? 'bg-[#161616] text-white'
                                : 'text-[#6E6A64] hover:text-[#161616]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Compact Table for Estimate */}
              <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#EAE8E3]">
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-[#FAF9F7] border-b border-[#EAE8E3] text-[#6E6A64]">
                    <tr>
                      <th className="py-2.5 px-3 font-semibold">Item &amp; Room</th>
                      <th className="py-2.5 px-3 font-semibold">Finish Tier</th>
                      <th className="py-2.5 px-3 text-right font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE8E3]">
                    {estimateItems.map((item) => {
                      const lineVal = Math.round(
                        item.rates[item.tier] * activeCity.rateMultiplier * item.quantity
                      );
                      return (
                        <tr key={item.id}>
                          <td className="py-3 px-3 text-[#3D3A36]">
                            <div className="font-semibold text-[#161616]">
                              {item.category} · {item.room}
                            </div>
                            <div className="text-[11.5px] text-[#3D3A36] mt-0.5">{item.item}</div>
                            <div className="font-mono-label text-[10.5px] text-[#8A847D] mt-0.5">
                              {item.quantity} {item.unit} · {item.confidence} confidence
                            </div>
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <div className="inline-flex rounded-full border border-[#EAE8E3] bg-[#FAF9F7] p-0.5">
                              {(['economy', 'standard', 'premium'] as FinishTier[]).map((t) => (
                                <button
                                  key={t}
                                  type="button"
                                  onClick={() => updateEstimateTier(item.id, t)}
                                  className={`rounded-full px-2 py-1 text-[10.5px] font-medium capitalize cursor-pointer ${
                                    item.tier === t
                                      ? 'bg-[#161616] text-white'
                                      : 'text-[#6E6A64] hover:text-[#161616]'
                                  }`}
                                >
                                  {t}
                                </button>
                              ))}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right font-mono-label font-bold text-[#161616] whitespace-nowrap">
                            {formatINR(lineVal)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-[12px] text-[#6E6A64]">
                  <Lock className="h-4 w-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>
                    Send this brief &amp; estimate anonymously to matched {activeCity.name} studios.
                    Your phone number stays hidden until you accept a quote.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!userPhone) {
                      openAuthModal(
                        'Verify your mobile via OTP to send this brief anonymously to matched studios.'
                      );
                      return;
                    }
                    setBriefSentMsg(true);
                  }}
                  className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#161616] px-5 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#2C2A27] cursor-pointer"
                >
                  {briefSentMsg ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#4ADE80]" /> Sent to 4 Studios
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Brief for Quotes
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Wizard Footer */}
        {activeTab === 'Design' && (
          <div className="px-6 sm:px-8 py-4 border-t border-[#EAE8E3] bg-white flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => (step > 1 ? setStep(step - 1) : navigate('/'))}
              className="text-[13.5px] font-medium text-[#57534E] hover:text-[#161616] cursor-pointer"
            >
              {step > 1 ? 'Previous' : 'Cancel'}
            </button>

            <span className="text-[12px] text-[#8A847D] hidden sm:inline font-mono-label">
              {household.length === 0
                ? 'Still needed: who lives here'
                : `Indicative total: ${formatINR(totalEstimate)}`}
            </span>

            {step < 5 ? (
              <button
                type="button"
                disabled={!canContinue}
                onClick={() => setStep(step + 1)}
                className={`px-6 py-2.5 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  canContinue
                    ? 'bg-[#161616] hover:bg-[#2C2A27] text-white'
                    : 'bg-[#E5E2DC] text-[#8A847D] cursor-not-allowed'
                }`}
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSaveBrief}
                className="px-6 py-2.5 rounded-full bg-[#C8543A] hover:bg-[#B2452D] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                Save project &amp; view estimate
              </button>
            )}
          </div>
        )}
      </div>

      {/* Razorpay-style Credit Top-up Modal */}
      {topUpOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          onClick={() => setTopUpOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-[22px] border border-[#EAE8E3] bg-white p-6 shadow-2xl hbv-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#C8543A]" />
              <h2 className="font-display text-[20px] font-bold text-[#161616]">
                Top up AI Credits
              </h2>
            </div>
            <p className="mt-1 text-[13px] text-[#6E6A64]">
              Pay-as-you-go via Razorpay. No subscription required. Estimates &amp; quote comparison stay free.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[100, 200, 500].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    topUpCredits(amt);
                    setTopUpOpen(false);
                  }}
                  className="rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7] p-3 text-center hover:border-[#C8543A] cursor-pointer"
                >
                  <p className="font-mono-label text-[18px] font-bold text-[#161616]">₹{amt}</p>
                  <p className="text-[11px] text-[#6E6A64]">~{Math.floor(amt / 4)} renders</p>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setTopUpOpen(false)}
              className="mt-4 w-full rounded-full border border-[#EAE8E3] py-2.5 text-[13px] font-medium text-[#6E6A64] hover:bg-[#FAF9F7] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
