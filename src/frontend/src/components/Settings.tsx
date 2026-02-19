import { useState, useEffect } from 'react';
import { Bell, Clock, Info } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function Settings() {
  const [timeFormat, setTimeFormat] = useState<'12' | '24'>('12');
  const { language } = useLanguage();

  useEffect(() => {
    const savedTimeFormat = localStorage.getItem('timeFormat');
    
    if (savedTimeFormat) {
      setTimeFormat(savedTimeFormat as '12' | '24');
    }

    // Request notification permission automatically
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const handleTimeFormatChange = (format: '12' | '24') => {
    setTimeFormat(format);
    localStorage.setItem('timeFormat', format);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50">
        <h2 className="text-3xl font-bold text-emerald-800 dark:text-emerald-300 mb-6">
          {getTranslation('settingsTitle', language)}
        </h2>

        <div className="space-y-6">
          {/* Mandatory Notifications Info */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                {getTranslation('notificationsMandatory', language)}
              </h3>
            </div>
            <Alert className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800">
              <Info className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <AlertDescription className="text-slate-700 dark:text-slate-300">
                {getTranslation('notificationsMandatoryMessage', language)}
              </AlertDescription>
            </Alert>
          </div>

          {/* Time Format */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                {getTranslation('timeFormat', language)}
              </h3>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => handleTimeFormatChange('12')}
                className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                  timeFormat === '12'
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-emerald-300 dark:hover:border-emerald-700'
                }`}
              >
                {getTranslation('hour12', language)}
              </button>
              <button
                onClick={() => handleTimeFormatChange('24')}
                className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                  timeFormat === '24'
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-emerald-300 dark:hover:border-emerald-700'
                }`}
              >
                {getTranslation('hour24', language)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
