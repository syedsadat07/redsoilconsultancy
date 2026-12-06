import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Building2, FolderKanban, Search, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CITIES, DESIGN_IDEAS } from '../data/mockData';

export const CommandSearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch, allStudios, briefs } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) setQuery('');
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedStudios = allStudios
      .filter(
        (s) =>
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.city.toLowerCase().includes(q) ||
          s.styles.some((st) => st.toLowerCase().includes(q))
      )
      .slice(0, 4);

    const matchedRooms = DESIGN_IDEAS.filter(
      (r) => !q || r.room.toLowerCase().includes(q) || r.title.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchedCities = CITIES.filter(
      (c) => !q || c.name.toLowerCase().includes(q)
    ).slice(0, 6);

    const matchedBriefs = briefs.filter(
      (b) => !q || b.projectName.toLowerCase().includes(q) || b.city.toLowerCase().includes(q)
    );

    return { matchedStudios, matchedRooms, matchedCities, matchedBriefs };
  }, [query, allStudios, briefs]);

  if (!isSearchOpen) return null;

  const go = (to: string) => {
    closeSearch();
    setQuery('');
    navigate(to);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Red Soil Consultancy"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 p-4 bg-black/40 backdrop-blur-[2px]"
      onClick={closeSearch}
    >
      <div
        className="w-full max-w-[540px] rounded-2xl bg-white shadow-2xl border border-[#EAE8E3] overflow-hidden hbv-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#EAE8E3]">
          <Search className="w-4 h-4 text-[#78716C]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rooms, interior studios, cities, or tools..."
            className="w-full text-[14px] text-[#161616] placeholder:text-[#9A948C] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            className="text-[11px] font-mono-label px-2 py-0.5 rounded bg-[#F4F4F2] text-[#6E6A64] cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-3 space-y-4">
          <div>
            <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#8A847D] px-2 mb-1.5">
              Quick actions
            </div>
            <button
              type="button"
              onClick={() => go('/ai-interior-design')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#FAF9F7] text-left cursor-pointer"
            >
              <span className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#161616]">
                <Sparkles className="w-4 h-4 text-[#C8543A]" />
                Start AI brief &amp; room visualiser (Free)
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8A847D]" />
            </button>
            <button
              type="button"
              onClick={() => go('/form/compare-quotes')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#FAF9F7] text-left cursor-pointer"
            >
              <span className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#161616]">
                <Building2 className="w-4 h-4 text-[#C8543A]" />
                Compare designer quotations (1–4 docs)
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8A847D]" />
            </button>
          </div>

          {results.matchedBriefs.length > 0 && (
            <div>
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#8A847D] px-2 mb-1.5">
                Saved Projects
              </div>
              {results.matchedBriefs.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => go('/projects')}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#FAF9F7] text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 text-[13px] font-medium text-[#161616]">
                    <FolderKanban className="w-4 h-4 text-[#C8543A]" />
                    {b.projectName}
                  </span>
                  <span className="font-mono-label text-[11px] text-[#6E6A64]">{b.city}</span>
                </button>
              ))}
            </div>
          )}

          {results.matchedStudios.length > 0 && (
            <div>
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#8A847D] px-2 mb-1.5">
                Verified Studios
              </div>
              {results.matchedStudios.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => go(`/designers/${d.citySlug}`)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#FAF9F7] text-left cursor-pointer"
                >
                  <div>
                    <div className="text-[13.5px] font-medium text-[#161616]">{d.name}</div>
                    <div className="text-[11.5px] text-[#78716C]">
                      {d.city} · {d.styles.slice(0, 2).join(', ')}
                    </div>
                  </div>
                  <span className="font-mono-label text-[11px] text-[#6E6A64]">
                    {d.minProjectValueLakhs ? `₹${d.minProjectValueLakhs}L+` : 'New'}
                  </span>
                </button>
              ))}
            </div>
          )}

          {results.matchedRooms.length > 0 && (
            <div>
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#8A847D] px-2 mb-1.5">
                Room Ideas
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {results.matchedRooms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => go(`/design-ideas?room=${encodeURIComponent(r.room)}`)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#FAF9F7] text-left cursor-pointer"
                  >
                    <span className="text-[13px] text-[#161616] truncate">{r.room}</span>
                    <ArrowRight className="w-3 h-3 text-[#C8543A] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.matchedCities.length > 0 && (
            <div>
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#8A847D] px-2 mb-1.5">
                Cities
              </div>
              <div className="flex flex-wrap gap-1.5 px-2">
                {results.matchedCities.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => go(`/designers/${c.slug}`)}
                    className="px-2.5 py-1 rounded-full bg-[#F4F4F2] hover:bg-[#EAE8E3] text-[12px] text-[#161616] cursor-pointer"
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
