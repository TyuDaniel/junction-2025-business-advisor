import { Link } from 'react-router-dom';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '../../context/LanguageContext';

export default function Header() {
  const { t } = useLanguage();
  
  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <h1 className="text-xl font-semibold text-white">{t('app.title')}</h1>
          </Link>
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
};

