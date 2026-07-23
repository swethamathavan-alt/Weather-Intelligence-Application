import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2, Navigation, X } from 'lucide-react';
import { GeocodingResult } from '../types/weather';
import { searchCities } from '../services/weatherApi';

interface SearchBarProps {
  onSelectCity: (city: GeocodingResult) => void;
  onUseLocation: () => void;
  isLoadingLocation: boolean;
  popularCities?: string[];
}

const DEFAULT_POPULAR = ['Tokyo', 'London', 'New York', 'Paris', 'Sydney', 'Dubai', 'San Francisco'];

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectCity,
  onUseLocation,
  isLoadingLocation,
  popularCities = DEFAULT_POPULAR,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced search for suggestions
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const results = await searchCities(trimmed);
        setSuggestions(results);
        setShowDropdown(results.length > 0);
      } catch {
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (suggestions.length > 0) {
      handleSelect(suggestions[0]);
    } else {
      // Direct search trigger
      setIsSearching(true);
      searchCities(query.trim())
        .then((res) => {
          if (res.length > 0) {
            handleSelect(res[0]);
          } else {
            // Trigger with manual query name for error handling
            onSelectCity({
              id: -1,
              name: query.trim(),
              latitude: 0,
              longitude: 0,
            });
          }
        })
        .finally(() => setIsSearching(false));
    }
  };

  const handleSelect = (city: GeocodingResult) => {
    setQuery(`${city.name}${city.country ? `, ${city.country}` : ''}`);
    setShowDropdown(false);
    onSelectCity(city);
  };

  const handleQuickCity = async (cityName: string) => {
    setQuery(cityName);
    setIsSearching(true);
    try {
      const results = await searchCities(cityName);
      if (results.length > 0) {
        handleSelect(results[0]);
      }
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div id="search-section" className="w-full space-y-3">
      <div className="relative" ref={dropdownRef}>
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <div className="relative flex-1 flex items-center">
            <div className="absolute left-4 text-slate-400 dark:text-slate-500 pointer-events-none">
              <Search className="w-5 h-5" />
            </div>

            <input
              id="city-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
              placeholder="Search city (e.g. San Francisco, Tokyo, London)..."
              className="w-full pl-12 pr-10 py-3.5 text-white bg-slate-900 rounded-full border border-slate-800 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-sm sm:text-base transition-all placeholder:text-slate-500"
            />

            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSuggestions([]);
                  setShowDropdown(false);
                }}
                className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center ml-2 space-x-2">
            <button
              id="search-submit-btn"
              type="submit"
              disabled={isSearching}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold rounded-full text-sm transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50 flex items-center space-x-1.5"
            >
              {isSearching ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <span>Search</span>
              )}
            </button>

            <button
              id="use-location-btn"
              type="button"
              onClick={onUseLocation}
              disabled={isLoadingLocation}
              title="Use Current Location"
              className="p-3.5 bg-slate-900 hover:bg-slate-800 text-blue-400 font-medium rounded-full border border-slate-800 transition-colors shadow-sm flex items-center justify-center shrink-0"
            >
              {isLoadingLocation ? (
                <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
              ) : (
                <Navigation className="w-5 h-5 text-blue-500" />
              )}
            </button>
          </div>
        </form>

        {/* Auto-suggest dropdown */}
        {showDropdown && suggestions.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl z-50 overflow-hidden divide-y divide-slate-800/60 max-h-72 overflow-y-auto">
            {suggestions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className="w-full text-left px-5 py-3 hover:bg-slate-800/80 flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0" />
                  <div>
                    <span className="text-sm font-semibold text-slate-100">
                      {item.name}
                    </span>
                    <span className="text-xs text-slate-400 ml-2">
                      {[item.admin1, item.country].filter(Boolean).join(', ')}
                    </span>
                  </div>
                </div>

                {item.country_code && (
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/50">
                    {item.country_code}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Popular Quick City Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none text-xs">
        <span className="text-slate-500 font-semibold tracking-wider uppercase text-[10px] shrink-0">
          Popular:
        </span>
        {popularCities.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => handleQuickCity(city)}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 hover:border-blue-500/50 hover:text-blue-400 text-slate-300 rounded-full border border-slate-800 transition-all shrink-0 font-medium"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};
