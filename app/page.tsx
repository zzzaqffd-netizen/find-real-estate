'use client';

import { useMemo, useState } from 'react';
import { PORTALS, PortalCategory, Region } from './data/portals';

const ALL_CATEGORIES: PortalCategory[] = [
  'Buy',
  'Rent',
  'New Launches',
  'Commercial',
  'Expat-Friendly',
  'Rural / Villas',
];

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<'All' | Region>('All');
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PortalCategory>('All');
  const [englishOnly, setEnglishOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const availableCountries = useMemo(() => {
    const filtered =
      selectedRegion === 'All'
        ? PORTALS
        : PORTALS.filter((p) => p.region === selectedRegion);
    const unique = Array.from(new Set(filtered.map((p) => p.country)));
    return ['All', ...unique];
  }, [selectedRegion]);

  const filteredPortals = useMemo(() => {
    return PORTALS.filter((portal) => {
      if (selectedRegion !== 'All' && portal.region !== selectedRegion) return false;
      if (selectedCountry !== 'All' && portal.country !== selectedCountry) return false;
      if (selectedCategory !== 'All' && !portal.categories.includes(selectedCategory)) {
        return false;
      }
      if (englishOnly && !portal.englishSupport) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matches =
          portal.name.toLowerCase().includes(q) ||
          portal.country.toLowerCase().includes(q) ||
          portal.description.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [selectedRegion, selectedCountry, selectedCategory, englishOnly, searchQuery]);

  const handleRegionChange = (region: 'All' | Region) => {
    setSelectedRegion(region);
    setSelectedCountry('All');
  };

  const resetFilters = () => {
    setSelectedRegion('All');
    setSelectedCountry('All');
    setSelectedCategory('All');
    setEnglishOnly(false);
    setSearchQuery('');
  };

  const asiaCount = PORTALS.filter((p) => p.region === 'Asia').length;
  const euCount = PORTALS.filter((p) => p.region === 'EU').length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header / Hero */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                Asia &amp; EU Property Portals
              </span>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Real Estate Portal Directory
              </h1>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                Discover the top national and cross-border real estate websites across Asia and
                the European Union. Filter by country, property type, or English support.
              </p>
            </div>

            <div className="flex gap-4 text-sm">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
                <div className="text-xl font-bold text-slate-900">{asiaCount}</div>
                <div className="text-xs font-medium text-slate-500">Asia Portals</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
                <div className="text-xl font-bold text-slate-900">{euCount}</div>
                <div className="text-xs font-medium text-slate-500">EU Portals</div>
              </div>
            </div>
          </div>

          {/* Search & Region Tabs */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              {(['All', 'Asia', 'EU'] as const).map((region) => (
                <button
                  key={region}
                  onClick={() => handleRegionChange(region)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    selectedRegion === region
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {region === 'All' ? 'All Regions' : region === 'EU' ? 'European Union' : 'Asia'}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:max-w-xs">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search portal, country, or keyword..."
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {/* Country & Category Filters */}
          <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Country:
              </span>
              {availableCountries.map((country) => (
                <button
                  key={country}
                  onClick={() => setSelectedCountry(country)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    selectedCountry === country
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {country}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Type:
                </span>
                {(['All', ...ALL_CATEGORIES] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      selectedCategory === cat
                        ? 'bg-indigo-600 text-white'
                        : 'bg-indigo-50/70 text-indigo-700 hover:bg-indigo-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={englishOnly}
                  onChange={(e) => setEnglishOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                English interface available
              </label>
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between text-sm text-slate-500">
          <span>
            Showing <strong className="text-slate-900">{filteredPortals.length}</strong>{' '}
            {filteredPortals.length === 1 ? 'portal' : 'portals'}
          </span>
          {(selectedRegion !== 'All' ||
            selectedCountry !== 'All' ||
            selectedCategory !== 'All' ||
            englishOnly ||
            searchQuery !== '') && (
            <button
              onClick={resetFilters}
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredPortals.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-base font-medium text-slate-900">No portals match your filters</p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search or selecting a different country or category.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPortals.map((portal) => (
              <article
                key={portal.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl" aria-hidden="true">
                        {portal.flag}
                      </span>
                      <div>
                        <h2 className="text-lg font-semibold text-slate-900">{portal.name}</h2>
                        <p className="text-xs font-medium text-slate-500">
                          {portal.country} · {portal.region}
                        </p>
                      </div>
                    </div>
                    {portal.highlight && (
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                        {portal.highlight}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {portal.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {portal.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">
                    {portal.englishSupport ? '🇬🇧 English UI' : portal.languages.join(', ')}
                  </span>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
                  >
                    Visit Portal
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
