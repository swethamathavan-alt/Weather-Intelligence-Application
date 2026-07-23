import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ForecastRow } from './components/ForecastRow';
import { TemperatureChart } from './components/TemperatureChart';
import { Recommendations } from './components/Recommendations';
import { FavoriteCities } from './components/FavoriteCities';
import { ErrorMessage } from './components/ErrorMessage';
import { GeocodingResult, OpenMeteoForecastResponse, TemperatureUnit } from './types/weather';
import {
  fetchForecast,
  getCityNameByCoords,
  processDailyForecast,
  processHourlyForecast,
  searchCities,
} from './services/weatherApi';
import { generateRecommendations } from './utils/recommendations';
import { Star, Loader2, Sparkles } from 'lucide-react';

const DEFAULT_CITY: GeocodingResult = {
  id: 1850147,
  name: 'Tokyo',
  latitude: 35.6762,
  longitude: 139.6503,
  country: 'Japan',
  country_code: 'JP',
  admin1: 'Tokyo',
};

export default function App() {
  const [unit, setUnit] = useState<TemperatureUnit>('celsius');
  const [selectedCity, setSelectedCity] = useState<GeocodingResult | null>(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState<OpenMeteoForecastResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(false);
  const [errorType, setErrorType] = useState<'city_not_found' | 'api_error' | 'location_denied' | null>(null);
  const [searchedName, setSearchedName] = useState<string>('');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  // Favorites state in localStorage
  const [favorites, setFavorites] = useState<GeocodingResult[]>(() => {
    try {
      const saved = localStorage.getItem('weather_favorites');
      return saved ? JSON.parse(saved) : [DEFAULT_CITY];
    } catch {
      return [DEFAULT_CITY];
    }
  });

  // Save favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('weather_favorites', JSON.stringify(favorites));
    } catch {
      // storage unavailable
    }
  }, [favorites]);

  // Load weather for location
  const loadWeather = useCallback(async (location: GeocodingResult) => {
    setIsLoading(true);
    setErrorType(null);

    // Check for invalid location coordinates
    if (location.latitude === 0 && location.longitude === 0) {
      setIsLoading(false);
      setErrorType('city_not_found');
      setSearchedName(location.name);
      setWeatherData(null);
      return;
    }

    try {
      const forecast = await fetchForecast(location.latitude, location.longitude);
      setWeatherData(forecast);
      setSelectedCity(location);
      setSelectedDayIndex(0);
    } catch (err) {
      console.error('Error fetching weather:', err);
      setErrorType('api_error');
      setWeatherData(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadWeather(DEFAULT_CITY);
  }, [loadWeather]);

  // Handle City Select from search or quick chips
  const handleSelectCity = async (city: GeocodingResult) => {
    if (city.id === -1 || (city.latitude === 0 && city.longitude === 0)) {
      // Search city name directly if not from geocoding object
      setIsLoading(true);
      setErrorType(null);
      setSearchedName(city.name);
      try {
        const results = await searchCities(city.name);
        if (results.length > 0) {
          loadWeather(results[0]);
        } else {
          setIsLoading(false);
          setErrorType('city_not_found');
          setWeatherData(null);
        }
      } catch {
        setIsLoading(false);
        setErrorType('api_error');
        setWeatherData(null);
      }
    } else {
      loadWeather(city);
    }
  };

  // Handle Geolocation
  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setErrorType('location_denied');
      return;
    }

    setIsLoadingLocation(true);
    setErrorType(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const locInfo = await getCityNameByCoords(latitude, longitude);
          loadWeather(locInfo);
        } catch {
          loadWeather({
            id: Date.now(),
            name: 'Your Location',
            latitude,
            longitude,
          });
        } finally {
          setIsLoadingLocation(false);
        }
      },
      (error) => {
        console.warn('Geolocation error:', error);
        setIsLoadingLocation(false);
        setErrorType('location_denied');
      },
      { timeout: 10000 }
    );
  };

  // Toggle favorite bookmark
  const isFavorite = selectedCity ? favorites.some((f) => f.id === selectedCity.id || f.name === selectedCity.name) : false;

  const toggleFavorite = () => {
    if (!selectedCity) return;
    if (isFavorite) {
      setFavorites(favorites.filter((f) => f.id !== selectedCity.id && f.name !== selectedCity.name));
    } else {
      setFavorites([...favorites, selectedCity]);
    }
  };

  const handleRemoveFavorite = (id: number) => {
    setFavorites(favorites.filter((f) => f.id !== id));
  };

  // Processed Forecast items & Recommendations
  const dailyForecast = weatherData ? processDailyForecast(weatherData.daily) : [];
  const hourlyForecast = weatherData ? processHourlyForecast(weatherData.hourly) : [];
  const recommendations = weatherData ? generateRecommendations(weatherData) : [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-blue-500 selection:text-white transition-colors duration-200">
      
      {/* Top Navbar */}
      <Header
        unit={unit}
        onUnitChange={setUnit}
        cityName={selectedCity?.name}
        countryName={selectedCity?.country}
      />

      {/* Main Body Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Search & Favorites Bar */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <SearchBar
                onSelectCity={handleSelectCity}
                onUseLocation={handleUseLocation}
                isLoadingLocation={isLoadingLocation}
              />
            </div>

            {selectedCity && !errorType && (
              <button
                type="button"
                onClick={toggleFavorite}
                className={`self-start md:self-auto px-5 py-3.5 rounded-full border text-xs font-bold flex items-center space-x-2 transition-all shadow-md ${
                  isFavorite
                    ? 'bg-amber-500 text-white border-amber-500 shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-200 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <Star className={`w-4 h-4 ${isFavorite ? 'fill-white' : 'text-amber-400'}`} />
                <span>{isFavorite ? 'Saved to Favorites' : 'Bookmark City'}</span>
              </button>
            )}
          </div>

          {/* Bookmarked Cities Row */}
          <FavoriteCities
            favorites={favorites}
            onSelectCity={handleSelectCity}
            onRemoveFavorite={handleRemoveFavorite}
            currentCityId={selectedCity?.id}
          />
        </section>

        {/* Loading Spinner State */}
        {isLoading && (
          <div className="w-full py-20 flex flex-col items-center justify-center space-y-4 text-slate-400">
            <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
            <p className="text-sm font-semibold tracking-wide animate-pulse">
              Fetching live weather forecast from Open-Meteo...
            </p>
          </div>
        )}

        {/* Error States */}
        {!isLoading && errorType && (
          <ErrorMessage
            type={errorType}
            searchedName={searchedName}
            onRetry={() => selectedCity && loadWeather(selectedCity)}
            onPopularClick={(cityName) => handleSelectCity({ id: -1, name: cityName, latitude: 0, longitude: 0 })}
          />
        )}

        {/* Weather Dashboard Content */}
        {!isLoading && weatherData && !errorType && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* 1. Current Weather Card */}
            <CurrentWeatherCard
              weatherData={weatherData}
              locationInfo={selectedCity}
              unit={unit}
            />

            {/* 2. 7-Day Forecast Row */}
            <ForecastRow
              dailyForecast={dailyForecast}
              unit={unit}
              selectedIndex={selectedDayIndex}
              onSelectDay={setSelectedDayIndex}
            />

            {/* 3. Interactive Temperature Trend Chart */}
            <TemperatureChart
              dailyForecast={dailyForecast}
              hourlyForecast={hourlyForecast}
              unit={unit}
              selectedIndex={selectedDayIndex}
            />

            {/* 4. Smart Planning Recommendations */}
            <Recommendations recommendations={recommendations} />

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800 mt-16 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2 font-medium">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span>Weather Intelligence Platform • Free & Public Open-Meteo APIs</span>
          </div>
          <p>© {new Date().getFullYear()} Real-time meteorology and 7-day weather analytics.</p>
        </div>
      </footer>

    </div>
  );
}
