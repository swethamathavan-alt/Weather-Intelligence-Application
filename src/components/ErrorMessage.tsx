import React from 'react';
import { AlertCircle, SearchX, RefreshCw, MapPinOff } from 'lucide-react';

interface ErrorMessageProps {
  type: 'city_not_found' | 'api_error' | 'location_denied';
  searchedName?: string;
  onRetry?: () => void;
  onPopularClick?: (city: string) => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  type,
  searchedName,
  onRetry,
  onPopularClick,
}) => {
  if (type === 'city_not_found') {
    return (
      <div id="error-city-not-found" className="w-full bg-slate-900 border border-slate-800 rounded-[2rem] p-8 text-center space-y-4 shadow-2xl my-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 mx-auto flex items-center justify-center">
          <SearchX className="w-8 h-8" />
        </div>

        <div className="max-w-md mx-auto space-y-2">
          <h3 className="text-xl font-bold text-white tracking-tight">
            City Not Found
          </h3>
          <p className="text-sm text-slate-300">
            We couldn’t locate matching weather records for{' '}
            <strong className="text-amber-400">{searchedName || 'that location'}</strong>. Please verify spelling or select a popular city.
          </p>
        </div>

        {onPopularClick && (
          <div className="pt-2">
            <p className="text-xs font-semibold text-slate-400 mb-2">
              Try one of these popular cities instead:
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Tokyo', 'London', 'New York', 'Paris', 'Sydney'].map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => onPopularClick(city)}
                  className="px-3.5 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-200 rounded-full text-xs font-semibold border border-slate-800 transition-colors"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (type === 'location_denied') {
    return (
      <div id="error-location-denied" className="w-full bg-slate-900 border border-slate-800 rounded-[2rem] p-8 text-center space-y-3 my-6 shadow-2xl">
        <div className="w-12 h-12 rounded-2xl bg-slate-800 text-blue-400 mx-auto flex items-center justify-center border border-slate-700">
          <MapPinOff className="w-6 h-6" />
        </div>
        <h4 className="text-base font-bold text-white">
          Location Access Unavailable
        </h4>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Geolocation permission was denied or is not supported. Please use the search bar above to type any city name.
        </p>
      </div>
    );
  }

  return (
    <div id="error-api-failure" className="w-full bg-slate-900 border border-slate-800 rounded-[2rem] p-8 text-center space-y-4 shadow-2xl my-6">
      <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20 mx-auto flex items-center justify-center">
        <AlertCircle className="w-8 h-8" />
      </div>

      <div className="max-w-md mx-auto space-y-2">
        <h3 className="text-xl font-bold text-white tracking-tight">
          Weather Data Unavailable
        </h3>
        <p className="text-sm text-slate-300">
          Unable to retrieve forecast details from Open-Meteo. Please check your network connection and try again.
        </p>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-full text-xs transition-colors shadow-lg shadow-rose-500/20 inline-flex items-center space-x-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};
