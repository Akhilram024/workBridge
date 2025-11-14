import { Languages } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="cursor-pointer" onClick={() => onNavigate('home')}>
            <h1 className="text-2xl font-bold text-blue-600">{t('appName')}</h1>
            <p className="text-sm text-gray-600">{t('tagline')}</p>
          </div>

          <div className="flex items-center gap-2">
            <Languages className="w-5 h-5 text-gray-600" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'en' | 'te' | 'hi')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="en">English</option>
              <option value="te">తెలుగు</option>
              <option value="hi">हिन्दी</option>
            </select>
          </div>
        </div>

        <nav className="flex flex-wrap gap-2">
          <button
            onClick={() => onNavigate('home')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              currentPage === 'home'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('home')}
          </button>
          <button
            onClick={() => onNavigate('jobs')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              currentPage === 'jobs'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('findJobs')}
          </button>
          <button
            onClick={() => onNavigate('post')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              currentPage === 'post'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('postJob')}
          </button>
          <button
            onClick={() => onNavigate('about')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              currentPage === 'about'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('about')}
          </button>
        </nav>
      </div>
    </header>
  );
}
