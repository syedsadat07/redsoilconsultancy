import React, { useMemo, useState } from 'react';
import { AlertTriangle, BarChart3, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CITIES, COST_INDEX_ROWS } from '../data/mockData';
import type { FinishTier } from '../types/heybuddy';

export const CostIndexPage: React.FC = () => {
  const [citySlug, setCitySlug] = useState('gurgaon');
  const [areaSqFt, setAreaSqFt] = useState(1500);
  const [bhk, setBhk] = useState<'2BHK' | '3BHK' | '4BHK'>('3BHK');
  const [tier, setTier] = useState<FinishTier>('standard');

  const city = CITIES.find((c) => c.slug === citySlug) || CITIES[0];

  const calcEstimate = useMemo(() => {
    const basePerSqFt: Record<FinishTier, number> = {
      economy: 680,
      standard: 980,
      premium: 1450,
    };
    const raw = areaSqFt * basePerSqFt[tier] * city.rateMultiplier;
    const low = Math.round(raw * 0.88);
    const high = Math.round(raw * 1.12);
    const fmt = (n: number) =>
      new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
    return `${fmt(low)} – ${fmt(high)}`;
  }, [areaSqFt, tier, city.rateMultiplier]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F7] px-3 py-1 text-xs font-semibold text-[#161616]">
          <BarChart3 className="h-3.5 w-3.5 text-[#C8543A]" /> Updated Nov 2026 · Sample-Based Benchmarks
        </span>
        <h1 className="mt-2 headline-lg text-[#161616] sm:text-4xl">
          India Interior Cost Index &amp; Calculator
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#6E6A64]">
          Directional full-home interior cost benchmarks based on historical sample estimates across Indian metro cities. These are planning ranges—not studio quotations.
        </p>
      </div>

      {/* Interactive Calculator */}
      <div className="rounded-2xl border border-[#EAE8E3] bg-white p-6 shadow-2xs">
        <div className="flex items-center gap-2 mb-5">
          <Calculator className="h-5 w-5 text-[#C8543A]" />
          <h2 className="headline-md text-[26px] text-[#161616]">
            Quick Home Cost Calculator
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label htmlFor="ci-city" className="block font-semibold text-[#6E6A64] mb-1">
                City (26-city rate card)
              </label>
              <select
                id="ci-city"
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2.5 font-semibold"
              >
                {CITIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} ({c.rateMultiplier}×)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ci-bhk" className="block font-semibold text-[#6E6A64] mb-1">
                Configuration
              </label>
              <select
                id="ci-bhk"
                value={bhk}
                onChange={(e) => setBhk(e.target.value as '2BHK' | '3BHK' | '4BHK')}
                className="w-full rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] px-3 py-2.5 font-semibold"
              >
                <option value="2BHK">2BHK Apartment</option>
                <option value="3BHK">3BHK Apartment</option>
                <option value="4BHK">4BHK / Villa</option>
              </select>
            </div>

            <div>
              <label htmlFor="ci-area" className="block font-semibold text-[#6E6A64] mb-1">
                Carpet / Super Area ({areaSqFt} sq.ft)
              </label>
              <input
                id="ci-area"
                type="range"
                min={650}
                max={3500}
                step={50}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="w-full accent-[#C8543A]"
              />
            </div>

            <div>
              <span className="block font-semibold text-[#6E6A64] mb-1">Finish Tier</span>
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#EAE8E3] bg-[#FAF9F7] p-1">
                {(['economy', 'standard', 'premium'] as FinishTier[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`rounded-lg py-1.5 font-semibold capitalize cursor-pointer ${
                      tier === t ? 'bg-[#161616] text-white' : 'text-[#6E6A64]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#FAF9F7] border border-[#EAE8E3] p-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6A64]">
              Indicative {bhk} Range · {city.name}
            </p>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#C8543A]">
              {calcEstimate}
            </p>
            <p className="mt-2 text-[11px] text-[#6E6A64]">
              Includes modular kitchen, wardrobes, false ceiling, painting &amp; basic electrical. Excludes civil demolition &amp; appliances.
            </p>
            <Link
              to="/ai-interior-design"
              className="mt-4 inline-block rounded-full bg-[#161616] px-4 py-2 text-xs font-semibold text-white hover:bg-[#332E2A]"
            >
              Get Room-by-Room AI Breakdown
            </Link>
          </div>
        </div>
      </div>

      {/* Published Sample Index Table */}
      <div className="rounded-2xl border border-[#EAE8E3] bg-white p-6 shadow-2xs overflow-x-auto">
        <div className="mb-4">
          <h2 className="headline-md text-[26px] text-[#161616]">
            3BHK Turnkey Cost Index by City (Sample-Based)
          </h2>
          <p className="mt-1 text-xs text-[#6E6A64]">
            Methodology: Aggregated from standardized 1,450–1,750 sq.ft 3BHK brief estimates. Distinct from binding contractor quotes.
          </p>
        </div>

        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#EAE8E3] text-[#6E6A64]">
              <th className="py-2.5 pr-4">City</th>
              <th className="py-2.5 pr-4">Sample Size (n)</th>
              <th className="py-2.5 pr-4">Economy Tier</th>
              <th className="py-2.5 pr-4">Standard Tier</th>
              <th className="py-2.5 pr-4">Premium Tier</th>
              <th className="py-2.5">Data Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE8E3]">
            {COST_INDEX_ROWS.map((row) => (
              <tr key={row.city}>
                <td className="py-3 pr-4 font-bold text-[#161616]">{row.city}</td>
                <td className="py-3 pr-4 font-mono text-[#6E6A64]">{row.sampleSize} homes</td>
                <td className="py-3 pr-4 font-mono">{row.economy}</td>
                <td className="py-3 pr-4 font-mono font-semibold text-[#C8543A]">{row.standard}</td>
                <td className="py-3 pr-4 font-mono">{row.premium}</td>
                <td className="py-3 text-[#6E6A64]">{row.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 flex items-center gap-2 text-[11px] text-[#6E6A64]">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-700 shrink-0" />
          <span>Historical/sample estimates are directional benchmarks; request itemized studio quotes for fixed pricing.</span>
        </div>
      </div>
    </div>
  );
};
