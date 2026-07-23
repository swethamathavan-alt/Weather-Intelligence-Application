import React from 'react';
import { Star, MapPin, Trash2 } from 'lucide-react';
import { GeocodingResult } from '../types/weather';

interface FavoriteCitiesProps {
  favorites: GeocodingResult[];
  onSelectCity: (city: GeocodingResult) => void;
  onRemoveFavorite: (id: number) => void;
  currentCityId?: number;
}

export const FavoriteCities: React.FC<FavoriteCitiesProps> = ({
  favorites,
  onSelectCity,
  onRemoveFavorite,
  currentCityId,
}) => {
  if (!favorites || favorites.length === 0) return null;

  return (
    <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none text-xs">
      <span className="text-slate-500 font-semibold tracking-wider uppercase text-[10px] shrink-0 flex items-center space-x-1">
        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        <span>Saved Places:</span>
      </span>

      {favorites.map((city) => {
        const isCurrent = currentCityId === city.id;

        return (
          <div
            key={city.id}
            className={`flex items-center space-x-1 pl-3 pr-1 py-1 rounded-full border text-xs font-semibold transition-all shrink-0 ${
              isCurrent
                ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/20'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectCity(city)}
              className="flex items-center space-x-1.5 focus:outline-none"
            >
              <MapPin className="w-3 h-3 opacity-70" />
              <span>{city.name}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRemoveFavorite(city.id);
              }}
              className="p-1 rounded-full hover:bg-white/10 transition-colors"
              title="Remove from favorites"
            >
              <Trash2 className="w-3 h-3 opacity-60 hover:opacity-100" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
