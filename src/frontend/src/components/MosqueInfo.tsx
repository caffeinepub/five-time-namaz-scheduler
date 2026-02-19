import { MapPin, MessageSquare } from 'lucide-react';
import { useGetAnnouncements, useGetMosquesNearby } from '../hooks/useQueries';
import { useGeolocation } from '../hooks/useGeolocation';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import type { MosqueId } from '../backend';

interface MosqueInfoProps {
  mosqueId: MosqueId;
}

export default function MosqueInfo({ mosqueId }: MosqueInfoProps) {
  const { latitude, longitude } = useGeolocation();
  const { data: mosques } = useGetMosquesNearby(latitude, longitude);
  const { data: announcements, isLoading: announcementsLoading } = useGetAnnouncements(mosqueId);
  const { language } = useLanguage();

  const mosque = mosques?.find(m => m.id === mosqueId);

  if (!mosque) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50">
      <div className="flex items-center gap-3 mb-6">
        <MapPin className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
        <h2 className="text-3xl font-bold text-emerald-800 dark:text-emerald-300">
          {getTranslation('mosqueInformation', language)}
        </h2>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">{mosque.name}</h3>
          <p className="text-slate-600 dark:text-slate-400">{mosque.city}</p>
          <p className="text-sm text-slate-500 dark:text-slate-500">{mosque.address}</p>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">
              {getTranslation('announcements', language)}
            </h4>
          </div>
          
          {announcementsLoading ? (
            <div className="flex items-center justify-center py-4">
              <div className="w-6 h-6 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : announcements && announcements.length > 0 ? (
            <div className="space-y-3">
              {announcements.map((announcement, index) => (
                <div key={index} className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <p className="text-slate-700 dark:text-slate-300">{announcement.message}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
                    {new Date(Number(announcement.timestamp) / 1000000).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-slate-600 dark:text-slate-400 italic">
              {getTranslation('noAnnouncements', language)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
