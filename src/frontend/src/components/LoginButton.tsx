import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useLanguage } from '../contexts/LanguageContext';
import { getTranslation } from '../translations/translations';
import { LogIn, LogOut, Loader2 } from 'lucide-react';

export default function LoginButton() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const { language } = useLanguage();

  if (loginStatus === 'logging-in') {
    return (
      <button
        disabled
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
      >
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="hidden sm:inline">{getTranslation('loggingIn', language)}</span>
      </button>
    );
  }

  if (identity) {
    return (
      <button
        onClick={clear}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600 transition-all"
      >
        <LogOut className="w-4 h-4" />
        <span className="hidden sm:inline">{getTranslation('logout', language)}</span>
      </button>
    );
  }

  return (
    <button
      onClick={login}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-sky-500 text-white hover:from-emerald-600 hover:to-sky-600 transition-all"
    >
      <LogIn className="w-4 h-4" />
      <span className="hidden sm:inline">{getTranslation('login', language)}</span>
    </button>
  );
}
