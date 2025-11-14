import { MapPin, DollarSign, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const jobKeys = ['electrician', 'typist', 'teacher', 'driver', 'plumber'];

export function JobsPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">{t('jobListings')}</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {jobKeys.map((jobKey) => (
            <div
              key={jobKey}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {t(`jobs.${jobKey}.title`)}
              </h3>

              <p className="text-gray-600 mb-4">
                {t(`jobs.${jobKey}.description`)}
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-700">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">{t('location')}:</span>
                  <span>{t(`jobs.${jobKey}.location`)}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-700">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="font-medium">{t('salary')}:</span>
                  <span className="text-green-600 font-semibold">
                    {t(`jobs.${jobKey}.salary`)} {t('perMonth')}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-gray-700">
                  <Phone className="w-5 h-5 text-orange-600" />
                  <span className="font-medium">{t('contact')}:</span>
                  <a
                    href={`tel:${t(`jobs.${jobKey}.contact`)}`}
                    className="text-blue-600 hover:underline"
                  >
                    {t(`jobs.${jobKey}.contact`)}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
