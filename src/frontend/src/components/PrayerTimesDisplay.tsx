import { useState, useEffect } from 'react';
import { Sunrise, Sun, Sunset, Moon, Clock } from 'lucide-react';
import { useGetAllPrayerTimes } from '../hooks/useQueries';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation, getPrayerName } from '../translations/translations';
import { formatTime } from '../utils/formatTime';
import type { MosqueId } from '../backend';

const prayerIcons = {
  Fajr: Sunrise,
  Dhuhr: Sun,
  Asr: Sun,
  Maghrib: Sunset,
  Isha: Moon,
};

interface PrayerTimesDisplayProps {
  mosqueId: MosqueId;
}

export default function PrayerTimesDisplay({ mosqueId }: PrayerTimesDisplayProps) {
  const { data: prayerTimes, isLoading } = useGetAllPrayerTimes(mosqueId);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeFormat, setTimeFormat] = useState<'12' | '24'>('12');
  const { language } = useLanguage();

  useEffect(() => {
    const savedFormat = localStorage.getItem('timeFormat');
    if (savedFormat) {
      setTimeFormat(savedFormat as '12' | '24');
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50">
        <div className="flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!prayerTimes || prayerTimes.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50">
        <p className="text-center text-slate-600 dark:text-slate-400">
          {getTranslation('noPrayerTimes', language)}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-emerald-800 dark:text-emerald-300">
          {getTranslation('prayerTimes', language)}
        </h2>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <Clock className="w-5 h-5" />
          <span className="text-lg font-semibold">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {prayerTimes.map((prayer) => {
          const Icon = prayerIcons[prayer.name as keyof typeof prayerIcons] || Clock;
          return (
            <div
              key={prayer.name}
              className="p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-sky-50 dark:from-emerald-900/20 dark:to-sky-900/20 border border-emerald-200/50 dark:border-emerald-800/50 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                  {getPrayerName(prayer.name, language)}
                </h3>
              </div>
              <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                {formatTime(prayer.time, timeFormat)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
