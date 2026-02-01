import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { API_BASE_URL } from '../config/lingoConfig';

const TranslationDemo = () => {
  const { t } = useTranslation();
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [selectedLang, setSelectedLang] = useState('hi');
  const [loading, setLoading] = useState(false);

  const languages = [
    { code: 'hi', name: t('languages.hi'), flag: '🇮🇳' },
    { code: 'bn', name: t('languages.bn'), flag: '🇧🇩' },
    { code: 'te', name: t('languages.te'), flag: '🇮🇳' },
    { code: 'mr', name: t('languages.mr'), flag: '🇮🇳' },
    { code: 'ta', name: t('languages.ta'), flag: '🇮🇳' },
    { code: 'gu', name: t('languages.gu'), flag: '🇮🇳' },
  ];

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/translate/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: inputText,
          target_locale: selectedLang,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setTranslatedText(data.translated_text);
      } else {
        setTranslatedText('Translation service temporarily unavailable. Please try again later.');
      }
    } catch (error) {
      setTranslatedText('Unable to connect to translation service. Please check your connection.');
    }
    setLoading(false);
  };

  return (
    <section id="translation-demo" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('demo.title')}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('demo.description')}
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Input Section */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('demo.inputTitle')}</h3>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all resize-none mb-6"
                rows="6"
              />

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-gray-700">
                  {t('selectLanguage')}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setSelectedLang(lang.code)}
                      className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                        selectedLang === lang.code
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-green-300'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-lg mb-1">{lang.flag}</div>
                        <div className="text-sm font-medium">{lang.name}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleTranslate}
                disabled={loading || !inputText.trim()}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold py-4 px-6 rounded-xl hover:from-green-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Translating...
                  </div>
                ) : (
                  t('translate')
                )}
              </button>
            </div>

            {/* Output Section */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('demo.outputTitle')}</h3>

              {translatedText ? (
                <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-xl border border-blue-200">
                  <div className="flex items-center mb-4">
                    <span className="text-2xl mr-3">
                      {languages.find(lang => lang.code === selectedLang)?.flag}
                    </span>
                    <span className="font-semibold text-gray-700">
                      {languages.find(lang => lang.code === selectedLang)?.name}
                    </span>
                  </div>
                  <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                    {translatedText}
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 p-8 rounded-xl border-2 border-dashed border-gray-300 text-center">
                  <div className="text-4xl mb-4">🌾</div>
                  <p className="text-gray-500">
                    {t('demo.outputPlaceholder')}
                  </p>
                </div>
              )}

              {translatedText && (
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start">
                    <span className="text-yellow-600 mr-2">💡</span>
                    <div>
                      <p className="text-sm text-yellow-800 font-medium">{t('demo.proTipTitle')}</p>
                      <p className="text-sm text-yellow-700 mt-1">
                        {t('demo.proTipText')}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TranslationDemo;