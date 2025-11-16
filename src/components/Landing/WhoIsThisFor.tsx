import { useLanguage } from '../../context/LanguageContext';

export default function WhoIsThisFor() {
  const { t } = useLanguage();
  
  const audiences = [
    {
      titleKey: 'landing.whoIsThisFor.audience1.title',
      descKey: 'landing.whoIsThisFor.audience1.desc',
    },
    {
      titleKey: 'landing.whoIsThisFor.audience2.title',
      descKey: 'landing.whoIsThisFor.audience2.desc',
    },
    {
      titleKey: 'landing.whoIsThisFor.audience3.title',
      descKey: 'landing.whoIsThisFor.audience3.desc',
    },
  ];

  return (
    <section className="bg-gray-900 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          {t('landing.whoIsThisFor.title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {audiences.map((audience, index) => (
            <div key={index} className="bg-gray-800 rounded-lg shadow-sm border border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-white mb-2">{t(audience.titleKey)}</h3>
              <p className="text-gray-300">{t(audience.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

