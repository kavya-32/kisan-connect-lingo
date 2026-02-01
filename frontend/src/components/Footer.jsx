import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">क</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">{t('title')}</h3>
                <p className="text-gray-400">{t('subtitle')}</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Bridging the language gap in agriculture and healthcare through AI-powered
              localization technology. Empowering rural India with accessible knowledge.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="text-xl">📘</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="text-xl">🐦</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="text-xl">💼</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">{t('navFeatures')}</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">{t('about')}</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">{t('contact')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Supported Languages</h4>
            <ul className="space-y-2 text-gray-400">
              <li>🇮🇳 {t('languages.hi')}</li>
              <li>🇧🇩 {t('languages.bn')}</li>
              <li>🇮🇳 {t('languages.te')}</li>
              <li>🇮🇳 {t('languages.mr')}</li>
              <li>🇮🇳 {t('languages.ta')}</li>
              <li>🇮🇳 {t('languages.gu')}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">{t('footer')}</p>
          <p className="text-sm text-gray-500 mt-2">
            Powered by Lingo.dev AI | Built with React & Django
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;