import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  Bot,
  Calendar,
  MapPin,
  Phone,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { CITIES } from '../data/mockData';
import type { StudioProfile } from '../types/heybuddy';

type SortKey = 'ai_match' | 'rating' | 'price_asc' | 'availability';

export const DirectoryPage: React.FC = () => {
  const { citySlug = 'gurgaon' } = useParams();
  const navigate = useNavigate();
  const {
    allStudios,
    setSelectedCitySlug,
    shortlistedStudioIds,
    toggleShortlistStudio,
  } = useApp();

  const city = CITIES.find((c) => c.slug === citySlug) || CITIES[0];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocality, setSelectedLocality] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortKey>('ai_match');
  const [activeStudio, setActiveStudio] = useState<StudioProfile | null>(null);
  const [consultSentFor, setConsultSentFor] = useState<Record<string, boolean>>({});
  const [buddyOpen, setBuddyOpen] = useState(false);
  const [buddyInput, setBuddyInput] = useState('3BHK in Gurgaon, ₹14L budget, warm modern, handover in 3 months');
  const [buddySubmitted, setBuddySubmitted] = useState(false);

  const filteredStudios = useMemo(() => {
    const cityStudios = allStudios.filter((s) => s.citySlug === city.slug);
    const base = cityStudios.length > 0 ? cityStudios : allStudios;

    return base
      .filter((s) => {
        const matchesLocality =
          selectedLocality === 'All' || s.localities.includes(selectedLocality);
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.leadDesigner.toLowerCase().includes(q) ||
          s.localities.some((l) => l.toLowerCase().includes(q)) ||
          s.styles.some((st) => st.toLowerCase().includes(q));
        return matchesLocality && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'ai_match') return b.aiMatchScore - a.aiMatchScore;
        if (sortBy === 'rating') return (b.rating ?? 0) - (a.rating ?? 0);
        if (sortBy === 'price_asc')
          return (a.minProjectValueLakhs ?? 999) - (b.minProjectValueLakhs ?? 999);
        return a.soonestAvailabilityDays - b.soonestAvailabilityDays;
      });
  }, [allStudios, city.slug, searchQuery, selectedLocality, sortBy]);

  const hasExactCityMatches = allStudios.some((s) => s.citySlug === city.slug);

  const handleCityChange = (nextSlug: string) => {
    setSelectedCitySlug(nextSlug);
    setSelectedLocality('All');
    navigate(`/designers/${nextSlug}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow-label text-[#C8543A]">
            Verified Studio Directory · {city.state}
          </p>
          <h1 className="mt-1 headline-lg text-[#161616]">
            Interior Designers in {city.name}
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-[#6E6A64]">
            Indicative 3BHK range in {city.name}:{' '}
            <strong className="font-mono text-[#161616]">{city.avg3BhkRange}</strong> ·{' '}
            {city.homeVisitSupported
              ? 'Free Red Soil Consultancy home visits available'
              : 'Self-serve AI brief & matching available'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setBuddyOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#161616] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#332E2A] cursor-pointer"
          >
            <Bot className="h-4 w-4 text-[#F4A261]" />
            Buddy AI Match
          </button>
          <Link
            to="/book-visit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#161616] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#6E6A64]"
          >
            <Calendar className="h-4 w-4" />
            Book Free Home Visit
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 rounded-2xl border border-[#EAE8E3] bg-white p-3.5 sm:p-4 shadow-2xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          <div className="sm:col-span-1 lg:col-span-3 flex items-center rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2">
            <MapPin className="h-4 w-4 text-[#C8543A] mr-2 shrink-0" />
            <label htmlFor="dir-city" className="sr-only">City</label>
            <select
              id="dir-city"
              value={city.slug}
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-[#161616] outline-none cursor-pointer"
            >
              {CITIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.studioCount})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-1 lg:col-span-6 flex items-center rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2">
            <Search className="h-4 w-4 text-[#6E6A64] mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search studio, locality, or style in ${city.name}...`}
              className="w-full bg-transparent text-sm text-[#161616] outline-none"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3 flex items-center rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2">
            <label htmlFor="dir-sort" className="text-xs text-[#6E6A64] mr-2 shrink-0">
              Sort:
            </label>
            <select
              id="dir-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="w-full bg-transparent text-sm font-semibold text-[#161616] outline-none cursor-pointer"
            >
              <option value="ai_match">AI Match (Indicative)</option>
              <option value="rating">Highest Rated</option>
              <option value="price_asc">Lowest Min. Project Value</option>
              <option value="availability">Soonest Availability</option>
            </select>
          </div>
        </div>

        {/* Locality Pills (Scrollable on Mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none sm:flex-wrap">
          <span className="text-xs font-semibold text-[#6E6A64] shrink-0">Locality:</span>
          {['All', ...city.localities].map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => setSelectedLocality(loc)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                selectedLocality === loc
                  ? 'bg-[#161616] text-white shadow-xs'
                  : 'border border-[#EAE8E3] bg-[#FAF9F7] text-[#6E6A64] hover:text-[#161616]'
              }`}
            >
              {loc}
            </button>
          ))}
        </div>
      </div>

      {!hasExactCityMatches && (
        <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          Showing nearby / pan-India studios while we onboard more local studios in <strong>{city.name}</strong>. You can still submit a brief or use AI Design &amp; Quote Comparison from anywhere in India.
        </div>
      )}

      {/* Studio Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredStudios.map((studio) => {
          const isShortlisted = shortlistedStudioIds.includes(studio.id);
          const isConsultSent = consultSentFor[studio.id];

          return (
            <article
              key={studio.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#EAE8E3] bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all"
            >
              <div>
                <div className="relative">
                  <SafeImage
                    src={studio.portfolioImages[0]}
                    alt={`${studio.name} portfolio`}
                    className="h-52 w-full"
                    badge={
                      studio.isNewListing
                        ? 'New Listing'
                        : studio.isVerified
                        ? 'Verified Studio'
                        : undefined
                    }
                  />
                  <button
                    type="button"
                    onClick={() => toggleShortlistStudio(studio.id)}
                    aria-label={isShortlisted ? 'Remove from shortlist' : 'Shortlist studio'}
                    className={`absolute right-3 top-3 rounded-full p-2 backdrop-blur-xs transition-colors cursor-pointer ${
                      isShortlisted
                        ? 'bg-[#C8543A] text-white'
                        : 'bg-black/50 text-white hover:bg-black/70'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="headline-sm text-[20px] text-[#161616] flex items-center gap-1.5">
                        {studio.name}
                        {studio.isVerified && (
                          <BadgeCheck className="h-4 w-4 text-[#15803D] shrink-0" />
                        )}
                      </h2>
                      <p className="text-xs text-[#6E6A64]">
                        Lead: {studio.leadDesigner} · {studio.city}
                      </p>
                    </div>

                    {studio.rating !== null ? (
                      <div className="flex items-center gap-1 rounded-lg bg-[#F0FDF4] px-2 py-1 text-xs font-bold text-[#15803D]">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        <span>{studio.rating}</span>
                        <span className="font-normal text-[#6E6A64]">({studio.reviewCount})</span>
                      </div>
                    ) : (
                      <span className="rounded-lg bg-[#FAF9F7] px-2 py-1 text-[11px] font-semibold text-[#6E6A64]">
                        No reviews yet
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#6E6A64] line-clamp-3">
                    {studio.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {studio.localities.slice(0, 3).map((loc) => (
                      <span
                        key={loc}
                        className="rounded-md bg-[#FAF9F7] border border-[#EAE8E3] px-2 py-0.5 text-[11px] text-[#6E6A64]"
                      >
                        {loc}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#EAE8E3] pt-3 text-xs">
                    <div>
                      <span className="text-[#6E6A64]">Min. project</span>
                      <p className="font-mono font-semibold text-[#161616]">
                        {studio.minProjectValueLakhs !== null
                          ? `₹${studio.minProjectValueLakhs}L+`
                          : 'On request'}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6E6A64]">Slot available</span>
                      <p className="font-semibold text-[#15803D]">
                        In {studio.soonestAvailabilityDays} day{studio.soonestAvailabilityDays > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#EAE8E3] bg-[#FAF9F7] px-5 py-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStudio(studio)}
                  className="text-xs font-semibold text-[#161616] hover:text-[#C8543A] cursor-pointer"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setConsultSentFor((prev) => ({ ...prev, [studio.id]: true }))
                  }
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isConsultSent
                      ? 'bg-[#15803D] text-white'
                      : 'bg-[#C8543A] text-white hover:bg-[#6E6A64]'
                  }`}
                >
                  {isConsultSent ? 'Slot Requested ✓' : 'Request Consultation'}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Studio Detail Drawer/Modal */}
      {activeStudio && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setActiveStudio(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="headline-md text-[26px] text-[#161616]">
                    {activeStudio.name}
                  </h2>
                  {activeStudio.isVerified && (
                    <span className="rounded-full bg-[#F0FDF4] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                      Verified
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#6E6A64]">
                  Lead Designer: {activeStudio.leadDesigner} · {activeStudio.city} ({activeStudio.completedProjects} projects)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveStudio(null)}
                className="rounded-lg p-1 text-[#6E6A64] hover:bg-[#FAF9F7] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeStudio.portfolioImages.map((img, i) => (
                <SafeImage
                  key={i}
                  src={img}
                  alt={`${activeStudio.name} project ${i + 1}`}
                  className="h-44 w-full rounded-xl"
                />
              ))}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#6E6A64]">
              {activeStudio.summary}
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-[#EAE8E3] bg-white p-3">
                <p className="font-semibold text-[#161616]">Service Coverage</p>
                <p className="mt-1 text-[#6E6A64]">{activeStudio.localities.join(', ')}</p>
                <p className="mt-1 font-mono text-[11px] text-[#6E6A64]">
                  Pincodes: {activeStudio.servicePincodes.join(', ')}
                </p>
              </div>
              <div className="rounded-xl border border-[#EAE8E3] bg-white p-3">
                <p className="font-semibold text-[#161616]">Contact &amp; Privacy</p>
                <p className="mt-1 flex items-center gap-1.5 text-[#6E6A64]">
                  <Phone className="h-3.5 w-3.5 text-[#15803D]" />
                  <span>{activeStudio.phonePermitted ? activeStudio.phoneMasked : 'Protected until you shortlist'}</span>
                </p>
                <p className="mt-1 text-[11px] text-[#6E6A64]">
                  Specialties: {activeStudio.styles.join(', ')}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
              <button
                type="button"
                onClick={() => toggleShortlistStudio(activeStudio.id)}
                className="rounded-full border border-[#EAE8E3] bg-white px-4 py-2.5 text-xs font-semibold text-[#161616] cursor-pointer text-center"
              >
                {shortlistedStudioIds.includes(activeStudio.id) ? 'Shortlisted ✓' : 'Add to Shortlist'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConsultSentFor((prev) => ({ ...prev, [activeStudio.id]: true }));
                  setActiveStudio(null);
                }}
                className="rounded-full bg-[#161616] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#6E6A64] cursor-pointer text-center"
              >
                Request Consultation Slot
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Buddy AI Match Modal */}
      {buddyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4 backdrop-blur-xs"
          onClick={() => setBuddyOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#EAE8E3] bg-[#FAF9F7] p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#C8543A]" />
                <h2 className="headline-md text-[26px] text-[#161616]">Buddy AI Match</h2>
              </div>
              <button
                type="button"
                onClick={() => setBuddyOpen(false)}
                className="rounded-lg p-1 text-[#6E6A64] hover:bg-[#FAF9F7] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 text-xs text-[#6E6A64]">
              Describe your home, budget, style, and timeline. Buddy AI explains matching factors—never a paid ad or guaranteed ranking.
            </p>
            <textarea
              rows={3}
              value={buddyInput}
              onChange={(e) => setBuddyInput(e.target.value)}
              className="mt-3 w-full rounded-xl border border-[#EAE8E3] bg-white p-3 text-sm text-[#161616]"
            />
            <button
              type="button"
              onClick={() => setBuddySubmitted(true)}
              className="mt-3 w-full rounded-full bg-[#161616] py-2.5 text-sm font-semibold text-white hover:bg-[#332E2A] cursor-pointer"
            >
              Find Explainable Matches
            </button>

            {buddySubmitted && (
              <div className="mt-4 space-y-2 border-t border-[#EAE8E3] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                  Top 2 Explainable Matches for {city.name}
                </p>
                {filteredStudios.slice(0, 2).map((s) => (
                  <div key={s.id} className="rounded-xl border border-[#EAE8E3] bg-white p-3 text-xs">
                    <div className="flex justify-between font-bold text-[#161616]">
                      <span>{s.name}</span>
                      <span className="text-[#15803D]">{s.aiMatchScore}% fit</span>
                    </div>
                    <p className="mt-1 text-[#6E6A64]">
                      Why matched: Covers {s.localities[0]}, aligns with {s.styles[0]}, available in {s.soonestAvailabilityDays} days.
                    </p>
                  </div>
                ))}
                <Link
                  to="/book-visit"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#C8543A] hover:underline"
                >
                  Send one approved brief to these studios via free home visit <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
