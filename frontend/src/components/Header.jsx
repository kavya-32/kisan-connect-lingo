import React from 'react';
import { useTranslation } from 'react-i18next';

const Header = ({ onLanguageChange, currentLang }) => {
  const { t, i18n } = useTranslation();

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  ];

  const handleLanguageChange = (lng) => {
    i18n.changeLanguage(lng);
    onLanguageChange(lng);
  };

  return (
    <header className="fixed top-0 w-full bg-white shadow-lg z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">क</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">{t('title')}</h1>
            <p className="text-sm text-gray-600">{t('subtitle')}</p>
          </div>
        </div>

        <nav className="hidden md:flex space-x-6">
          <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors">{t('navFeatures')}</a>
          <a href="#translation-demo" className="text-gray-700 hover:text-green-600 transition-colors">Demo</a>
          <a href="#about" className="text-gray-700 hover:text-green-600 transition-colors">{t('about')}</a>
          <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors">{t('contact')}</a>
        </nav>

        <div className="flex items-center space-x-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                currentLang === lang.code
                  ? 'bg-green-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{lang.flag}</span>
              {lang.name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;