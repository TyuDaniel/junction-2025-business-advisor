import helsinkiPhoto2 from '../../assets/PhotoOfHelsinki2.jpeg';
import { useLanguage } from '../../context/LanguageContext';

export default function ImageSection() {
  const { t } = useLanguage();
  
  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${helsinkiPhoto2})` }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-block bg-gray-900/80 backdrop-blur-sm rounded-lg px-8 py-6 border border-gray-700">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              {t('landing.imageSection.title')}
            </h2>
            <p className="text-gray-300">
              {t('landing.imageSection.subtitle')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

