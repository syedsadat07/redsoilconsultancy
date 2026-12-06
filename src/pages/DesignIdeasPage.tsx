import React, { useMemo, useState } from 'react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { DESIGN_IDEAS } from '../data/mockData';

export const DesignIdeasPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { likedIdeaIds, toggleLikeIdea, resetIdeaPreferences } = useApp();

  const [selectedRoom, setSelectedRoom] = useState(searchParams.get('room') || 'All');
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [selectedColour, setSelectedColour] = useState('All');

  const rooms = ['All', 'Living', 'Kitchen', 'Master Bedroom', 'Dining', 'Pooja Room', 'Study', 'Balcony', 'Bathroom'];
  const styles = ['All', 'Warm Modern', 'Contemporary Indian', 'Japandi', 'Scandinavian', 'Tropical Modern', 'Minimalist'];
  const colours = ['All', 'Warm Neutrals', 'Sage Green', 'Earthy Wood', 'Ivory & Brass', 'Terracotta', 'Charcoal & Stone'];

  const likedStyles = useMemo(() => {
    const liked = DESIGN_IDEAS.filter((i) => likedIdeaIds.includes(i.id));
    return new Set(liked.map((i) => i.style));
  }, [likedIdeaIds]);

  const filtered = useMemo(() => {
    return DESIGN_IDEAS.filter((idea) => {
      const r = selectedRoom === 'All' || idea.room === selectedRoom;
      const s = selectedStyle === 'All' || idea.style === selectedStyle;
      const c = selectedColour === 'All' || idea.colour === selectedColour;
      return r && s && c;
    }).sort((a, b) => {
      // Preference-learning feed boost
      const aBoost = likedStyles.has(a.style) ? 1 : 0;
      const bBoost = likedStyles.has(b.style) ? 1 : 0;
      return bBoost - aBoost;
    });
  }, [selectedRoom, selectedStyle, selectedColour, likedStyles]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C8543A]">
            No Sign-In Required · Taste-Learning Feed
          </span>
          <h1 className="mt-1 headline-lg text-[#161616] sm:text-4xl">
            Indian Home Design Ideas
          </h1>
          <p className="mt-1 text-sm text-[#6E6A64]">
            Browse by room, style, and colour. Tap the heart on rooms you like to prioritize matching aesthetics.
          </p>
        </div>

        {likedIdeaIds.length > 0 && (
          <div className="flex items-center gap-2 rounded-xl border border-[#C8543A]/30 bg-[#C8543A]/5 px-3.5 py-2 text-xs">
            <Sparkles className="h-4 w-4 text-[#C8543A]" />
            <span>
              Feed personalized from <strong>{likedIdeaIds.length}</strong> liked room{likedIdeaIds.length > 1 ? 's' : ''}
            </span>
            <button
              type="button"
              onClick={resetIdeaPreferences}
              className="ml-2 inline-flex items-center gap-1 font-semibold text-[#C8543A] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="mt-6 rounded-2xl border border-[#EAE8E3] bg-white p-3.5 sm:p-4 space-y-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none sm:flex-wrap">
          {rooms.map((rm) => (
            <button
              key={rm}
              type="button"
              onClick={() => setSelectedRoom(rm)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                selectedRoom === rm
                  ? 'bg-[#161616] text-white shadow-xs'
                  : 'border border-[#EAE8E3] bg-[#FAF9F7] text-[#6E6A64]'
              }`}
            >
              {rm}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#EAE8E3] text-xs">
          <div className="flex items-center gap-2">
            <label htmlFor="di-style" className="font-semibold text-[#6E6A64] shrink-0">
              Style:
            </label>
            <select
              id="di-style"
              value={selectedStyle}
              onChange={(e) => setSelectedStyle(e.target.value)}
              className="w-full rounded-lg border border-[#EAE8E3] bg-[#FAF9F7] px-2.5 py-1.5 font-semibold"
            >
              {styles.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="di-colour" className="font-semibold text-[#6E6A64] shrink-0">
              Colour Palette:
            </label>
            <select
              id="di-colour"
              value={selectedColour}
              onChange={(e) => setSelectedColour(e.target.value)}
              className="w-full rounded-lg border border-[#EAE8E3] bg-[#FAF9F7] px-2.5 py-1.5 font-semibold"
            >
              {colours.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((idea) => {
          const liked = likedIdeaIds.includes(idea.id);
          return (
            <article
              key={idea.id}
              className="group rounded-2xl border border-[#EAE8E3] bg-white overflow-hidden shadow-2xs"
            >
              <div className="relative">
                <SafeImage
                  src={idea.imageUrl}
                  alt={idea.title}
                  className="h-52 w-full"
                  badge={idea.isAiGenerated ? 'AI Concept' : 'Real Home'}
                />
                <button
                  type="button"
                  onClick={() => toggleLikeIdea(idea.id)}
                  aria-label={liked ? 'Unlike design idea' : 'Like design idea'}
                  className={`absolute right-3 top-3 rounded-full p-2 backdrop-blur-xs transition-colors cursor-pointer ${
                    liked ? 'bg-[#C8543A] text-white' : 'bg-black/50 text-white hover:bg-black/70'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
                </button>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8543A]">
                  {idea.room} · {idea.style}
                </p>
                <h2 className="mt-1 text-sm font-bold text-[#161616]">{idea.title}</h2>
                <p className="mt-1 text-xs text-[#6E6A64]">
                  {idea.city} · Indicative: <span className="font-mono font-semibold text-[#161616]">{idea.estimatedCostLakhs}</span>
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {idea.tags.map((t) => (
                    <span key={t} className="rounded bg-[#FAF9F7] border border-[#EAE8E3] px-2 py-0.5 text-[10px] text-[#6E6A64]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
