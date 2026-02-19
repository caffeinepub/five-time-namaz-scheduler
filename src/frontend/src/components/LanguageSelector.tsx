import { useLanguage } from '../contexts/LanguageContext';
import { Languages } from 'lucide-react';

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <Languages className="w-4 h-4 text-slate-600 dark:text-slate-400" />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as 'en' | 'ur' | 'te')}
        className="px-3 py-1.5 rounded-lg border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
      >
        <option value="en">English</option>
        <option value="ur">اردو</option>
        <option value="te">తెలుగు</option>
      </select>
    </div>
  );
}
