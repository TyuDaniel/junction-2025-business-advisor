import { useLanguage } from '../../context/LanguageContext';

export default function HowItWorks() {
  const { t } = useLanguage();
  
  const steps = [
    {
      number: '1',
      titleKey: 'landing.howItWorks.step1.title',
      descKey: 'landing.howItWorks.step1.desc',
    },
    {
      number: '2',
      titleKey: 'landing.howItWorks.step2.title',
      descKey: 'landing.howItWorks.step2.desc',
    },
    {
      number: '3',
      titleKey: 'landing.howItWorks.step3.title',
      descKey: 'landing.howItWorks.step3.desc',
    },
  ];

  return (
    <section id="how-it-works" className="bg-gray-800 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          {t('landing.howItWorks.title')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="bg-gray-700 rounded-lg shadow-sm border border-gray-600 p-6 text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">{step.number}</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{t(step.titleKey)}</h3>
              <p className="text-gray-300">{t(step.descKey)}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-gray-300 italic">
            {t('landing.howItWorks.note')}
          </p>
        </div>
      </div>
    </section>
  );
};

