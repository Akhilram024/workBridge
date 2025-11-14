import { Briefcase, PlusCircle, Info } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">{t('appName')}</h1>
          <p className="text-xl text-gray-600">{t('tagline')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <button
            onClick={() => onNavigate('jobs')}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-center group"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-4 rounded-full group-hover:bg-blue-600 transition-colors">
                <Briefcase className="w-8 h-8 text-blue-600 group-hover:text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{t('findJobs')}</h3>
            <p className="text-gray-600 text-sm">Browse available opportunities in your area</p>
          </button>

          <button
            onClick={() => onNavigate('post')}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-center group"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-4 rounded-full group-hover:bg-green-600 transition-colors">
                <PlusCircle className="w-8 h-8 text-green-600 group-hover:text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{t('postJob')}</h3>
            <p className="text-gray-600 text-sm">Share job opportunities with the community</p>
          </button>

          <button
            onClick={() => onNavigate('about')}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-center group"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-orange-100 p-4 rounded-full group-hover:bg-orange-600 transition-colors">
                <Info className="w-8 h-8 text-orange-600 group-hover:text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{t('about')}</h3>
            <p className="text-gray-600 text-sm">Learn more about WorkBridge</p>
          </button>
        </div>
      </div>
    </div>
  );
}
