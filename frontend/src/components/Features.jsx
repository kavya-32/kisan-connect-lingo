import React from 'react';
import { useTranslation } from 'react-i18next';

const Features = () => {
  const { t } = useTranslation();

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('features.title')}</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Agricultural Applications */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-green-600 mb-8 text-center">{t('features.categories.agricultural.title')}</h3>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            {t('features.categories.agricultural.description')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t('features.categories.agricultural.items', { returnObjects: true }).map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg border border-green-100">
                <h4 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h4>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="bg-green-100 p-4 rounded-lg">
                  <p className="text-sm text-green-800 italic">"{item.example}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Healthcare Applications */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-blue-600 mb-8 text-center">{t('features.categories.healthcare.title')}</h3>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            {t('features.categories.healthcare.description')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t('features.categories.healthcare.items', { returnObjects: true }).map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
                <h4 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h4>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="bg-blue-100 p-4 rounded-lg">
                  <p className="text-sm text-blue-800 italic">"{item.example}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Educational Applications */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-purple-600 mb-8 text-center">{t('features.categories.educational.title')}</h3>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            {t('features.categories.educational.description')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t('features.categories.educational.items', { returnObjects: true }).map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl shadow-lg border border-purple-100">
                <h4 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h4>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="bg-purple-100 p-4 rounded-lg">
                  <p className="text-sm text-purple-800 italic">"{item.example}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Benefits */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-12 rounded-3xl">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Why Choose Kisan-Connect?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-6xl mb-4">🤖</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">AI-Powered Accuracy</h4>
              <p className="text-gray-600">Advanced AI understands agricultural and medical terminology for precise translations</p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🌐</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">6 Languages</h4>
              <p className="text-gray-600">Comprehensive coverage of major Indian languages spoken by millions</p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">⚡</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Instant Results</h4>
              <p className="text-gray-600">Real-time translation with fast processing for immediate use</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;