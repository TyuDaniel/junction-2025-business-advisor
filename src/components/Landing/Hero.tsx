import { Link } from 'react-router-dom';
import helsinkiPhoto from '../../assets/PhotoOfHelsinki.jpeg';
import { useLanguage } from '../../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  
  const scrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative py-16 sm:py-24 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${helsinkiPhoto})` }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 drop-shadow-lg">
          {t('landing.hero.title')}
        </h1>
        <p className="text-xl text-white mb-8 max-w-2xl mx-auto drop-shadow-md">
          {t('landing.hero.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/intake/step/1" className="btn-primary text-lg px-8 py-4 shadow-lg">
            {t('landing.hero.cta.primary')}
          </Link>
          <button
            onClick={scrollToHowItWorks}
            className="bg-white text-gray-900 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent text-lg shadow-lg"
          >
            {t('landing.hero.cta.secondary')}
          </button>
        </div>
      </div>
    </section>
  );
};

