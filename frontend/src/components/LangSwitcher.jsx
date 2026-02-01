import React from 'react';
import { useTranslation } from 'react-i18next';

const LangSwitcher = ({ selectedLang, onLangChange }) => {
  const { t } = useTranslation();

  const languages = [
    { code: 'hi', name: t('languages.hi'), flag: '🇮🇳' },
    { code: 'bn', name: t('languages.bn'), flag: '🇧🇩' },
    { code: 'te', name: t('languages.te'), flag: '🇮🇳' },
    { code: 'mr', name: t('languages.mr'), flag: '🇮🇳' },
    { code: 'ta', name: t('languages.ta'), flag: '🇮🇳' },
    { code: 'gu', name: t('languages.gu'), flag: '🇮🇳' },
  ];

  return (
    <div className="mb-6">
      <label className="block text-sm font-semibold mb-3 text-gray-700">{t('selectLanguage')}</label>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onLangChange(lang.code)}
            className={`p-3 rounded-lg border-2 transition-all duration-200 ${
              selectedLang === lang.code
                ? 'border-green-500 bg-green-50 text-green-700 shadow-md'
                : 'border-gray-200 bg-white text-gray-700 hover:border-green-300 hover:bg-green-25'
            }`}
          >
            <div className="text-center">
              <div className="text-2xl mb-1">{lang.flag}</div>
              <div className="text-sm font-medium">{lang.name}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LangSwitcher;