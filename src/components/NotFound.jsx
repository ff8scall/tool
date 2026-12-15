import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';

const NotFound = () => {
  const { t, lang, getLocalizedPath } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
      <Helmet>
        <html lang={lang} />
        <title>{`${t('error.notFound')} | Tool Hive`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <h1 className="text-6xl font-black text-indigo-600 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{t('error.notFound')}</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
        {lang === 'en'
          ? "The page you are looking for might have been moved or doesn't exist anymore."
          : '요청하신 페이지가 사라졌거나 다른 주소로 옮겨졌을 수 있습니다.'}
      </p>
      <Link
        to={getLocalizedPath('/')}
        className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all"
      >
        {t('error.backToHome')}
      </Link>
    </div>
  );
};

export default NotFound;
