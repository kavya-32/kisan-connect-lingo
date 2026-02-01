import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import TranslationDemo from './components/TranslationDemo';
import About from './components/About';
import Footer from './components/Footer';
import './App.css';

function App() {
  const { i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState(i18n.language || 'en');

  useEffect(() => {
    const handleLanguageChange = (lng) => {
      setCurrentLang(lng);
    };

    i18n.on('languageChanged', handleLanguageChange);

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setCurrentLang(lng);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onLanguageChange={changeLanguage} currentLang={currentLang} />
      <main>
        <Hero />
        <Features />
        <TranslationDemo />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;