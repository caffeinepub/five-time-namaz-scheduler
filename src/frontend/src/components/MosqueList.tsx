import { MapPin, Star, Navigation } from 'lucide-react';
import { useGeolocation } from '../hooks/useGeolocation';
import { useGetMosquesNearby } from '../hooks/useQueries';
import { useFavoriteMosques } from '../hooks/useFavoriteMosques';
import { useSelectedMosque } from '../contexts/SelectedMosqueContext';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { toast } from 'sonner';
import { useEffect } from 'react';
import type { ImmutableMosque } from '../backend';

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function MosqueList() {
  const { latitude, longitude, loading: geoLoading, error: geoError, permissionStatus } = useGeolocation();
  const { data: mosques, isLoading: mosquesLoading } = useGetMosquesNearby(latitude, longitude);
  const { favorites, addFavorite, removeFavorite, isFavorite, maxFavorites } = useFavoriteMosques();
  const { selectedMosqueId, setSelectedMosqueId } = useSelectedMosque();
  const { language } = useLanguage();

  // Auto-select nearest mosque on load
  useEffect(() => {
    if (mosques && mosques.length > 0 && !selectedMosqueId) {
      setSelectedMosqueId(mosques[0].id);
    }
  }, [mosques, selectedMosqueId, setSelectedMosqueId]);

  const handleToggleFavorite = (mosqueId: bigint, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (isFavorite(mosqueId)) {
      removeFavorite(mosqueId);
      toast.success(getTranslation('removedFromFavorites', language));
    } else {
      const result = addFavorite(mosqueId);
      if (result.success) {
        toast.success(getTranslation('addedToFavorites', language));
      } else {
        toast.error(result.error || 'Failed to add to favorites');
      }
    }
  };

  const handleGetDirections = (mosque: ImmutableMosque, e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `https://www.google.com/maps/dir/?api=1&destination=${mosque.coordinates.latitude},${mosque.coordinates.longitude}`;
    window.open(url, '_blank');
  };

  const sortedMosques = mosques ? [...mosques].sort((a, b) => {
    const aIsFav = isFavorite(a.id);
    const bIsFav = isFavorite(b.id);
    
    if (aIsFav && !bIsFav) return -1;
    if (!aIsFav && bIsFav) return 1;
    
    // If both are favorites or both are not, maintain original order (by distance)
    return 0;
  }) : [];

  if (geoLoading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50">
        <div className="flex items-center justify-center gap-3">
          <Navigation className="w-6 h-6 text-emerald-600 dark:text-emerald-400 animate-pulse" />
          <p className="text-slate-600 dark:text-slate-400">{getTranslation('detectingLocation', language)}</p>
        </div>
      </div>
    );
  }

  if (geoError || permissionStatus === 'denied') {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-red-200/50 dark:border-red-800/50">
        <div className="text-center">
          <MapPin className="w-12 h-12 mx-auto mb-4 text-red-600 dark:text-red-400" />
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
            {getTranslation('locationAccessRequired', language)}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            {getTranslation('locationAccessMessage', language)}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-sky-500 text-white rounded-lg font-semibold hover:from-emerald-600 hover:to-sky-600 transition-all"
          >
            {getTranslation('retry', language)}
          </button>
        </div>
      </div>
    );
  }

  if (mosquesLoading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50">
        <div className="flex items-center justify-center gap-3">
          <div className="w-6 h-6 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600 dark:text-slate-400">{getTranslation('loadingMosques', language)}</p>
        </div>
      </div>
    );
  }

  if (!mosques || mosques.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50">
        <div className="text-center">
          <MapPin className="w-12 h-12 mx-auto mb-4 text-slate-400" />
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
            {getTranslation('noMosquesFound', language)}
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            {getTranslation('noMosquesMessage', language)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-emerald-200/50 dark:border-emerald-800/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <MapPin className="w-6 h-6" />
          {getTranslation('nearbyMosques', language)}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {mosques.length} {mosques.length === 1 ? getTranslation('mosqueFound', language) : getTranslation('mosquesFound', language)}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sortedMosques.map((mosque) => {
          const distance = latitude && longitude 
            ? calculateDistance(latitude, longitude, mosque.coordinates.latitude, mosque.coordinates.longitude)
            : 0;
          const isSelected = selectedMosqueId === mosque.id;
          const isFav = isFavorite(mosque.id);

          return (
            <div
              key={mosque.id.toString()}
              onClick={() => setSelectedMosqueId(mosque.id)}
              className={`cursor-pointer text-left p-4 rounded-xl border-2 transition-all ${
                isSelected
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                  : 'border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-slate-800 dark:text-slate-200 flex-1">
                  {mosque.name}
                </h3>
                <button
                  onClick={(e) => handleToggleFavorite(mosque.id, e)}
                  className="ml-2 p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
                  title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Star
                    className={`w-5 h-5 ${
                      isFav
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-slate-400'
                    }`}
                  />
                </button>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                {mosque.city}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500 mb-2">
                {mosque.address}
              </p>
              <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 mb-3">
                <Navigation className="w-3 h-3" />
                <span>{distance.toFixed(1)} {getTranslation('kmAway', language)}</span>
              </div>
              <button
                onClick={(e) => handleGetDirections(mosque, e)}
                className="w-full px-3 py-2 bg-gradient-to-r from-emerald-500 to-sky-500 text-white rounded-lg text-sm font-semibold hover:from-emerald-600 hover:to-sky-600 transition-all flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" />
                {getTranslation('getDirections', language)}
              </button>
              {isFav && (
                <div className="mt-2 inline-block px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs rounded-full">
                  {getTranslation('favorite', language)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-500 mt-4 text-center">
        {getTranslation('maxFavoritesReached', language)}
      </p>
    </div>
  );
}
