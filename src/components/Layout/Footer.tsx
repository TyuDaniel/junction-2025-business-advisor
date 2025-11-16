import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t('footer.about')}</h3>
            <a href="#" className="text-sm text-gray-300 hover:text-white block mb-2">
              {t('footer.aboutBusinessEspoo')}
            </a>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t('footer.legal')}</h3>
            <a href="#" className="text-sm text-gray-300 hover:text-white block mb-2">
              {t('footer.privacy')}
            </a>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">{t('footer.contact')}</h3>
            <a href="#" className="text-sm text-gray-300 hover:text-white block mb-2">
              {t('footer.contactLink')}
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

