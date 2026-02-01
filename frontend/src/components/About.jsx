import React from 'react';
import { useTranslation } from 'react-i18next';

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-20 bg-gradient-to-r from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('aboutSection.title')}</h2>
            <p className="text-xl text-gray-600">
              {t('aboutSection.subtitle')}
            </p>
          </div>

          {/* Problems Section */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-gray-800 mb-12 text-center">{t('aboutSection.problemTitle')}</h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Farming Challenges */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h4 className="text-2xl font-bold text-green-600 mb-6">{t('aboutSection.problems.farming.title')}</h4>
                <ul className="space-y-4">
                  {t('aboutSection.problems.farming.items', { returnObjects: true }).map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Healthcare Challenges */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h4 className="text-2xl font-bold text-blue-600 mb-6">{t('aboutSection.problems.healthcare.title')}</h4>
                <ul className="space-y-4">
                  {t('aboutSection.problems.healthcare.items', { returnObjects: true }).map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Economic Challenges */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h4 className="text-2xl font-bold text-purple-600 mb-6">{t('aboutSection.problems.economic.title')}</h4>
                <ul className="space-y-4">
                  {t('aboutSection.problems.economic.items', { returnObjects: true }).map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Solutions Section */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-gray-800 mb-12 text-center">{t('aboutSection.solutionTitle')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {Object.entries(t('aboutSection.solutions', { returnObjects: true })).map(([key, solution]) => (
                <div key={key} className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <h4 className="text-xl font-bold text-gray-800 mb-3">{solution.title}</h4>
                  <p className="text-gray-600 text-sm">{solution.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Impact Stories */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-gray-800 mb-12 text-center">{t('aboutSection.impact.title')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t('aboutSection.impact.stories', { returnObjects: true }).map((story, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
                  <h4 className="text-xl font-bold text-gray-800 mb-4">{story.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{story.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Platform Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">6</div>
                <div className="text-gray-600">Languages Supported</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">10K+</div>
                <div className="text-gray-600">Words/Month Free</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">AI</div>
                <div className="text-gray-600">Powered Translation</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                <div className="text-gray-600">Available Service</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;