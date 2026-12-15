import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import NotFound from './components/NotFound';
import { Page } from './pageLoader';
import { pageRoutes, routeAliases } from './routes';
import { hasEnglish, stripLang } from './utils/localized';

const RedirectFromKo = () => {
  const { pathname, search } = useLocation();
  return <Navigate to={stripLang(pathname) + search} replace />;
};

// Rendered for both "/*" (Korean, default) and "/en/*".
const LocalizedRoutes = ({ lang }) => {
  const { pathname } = useLocation();
  const prefix = lang === 'en' ? '/en' : '';

  return (
    <Layout>
      <ErrorBoundary key={pathname} lang={lang}>
        <Routes>
          <Route index element={<Page name="Home" />} />
          <Route path="category/:categoryId" element={<Page name="CategoryPage" />} />
          {Object.entries(pageRoutes).map(([path, name]) => (
            <Route
              key={path}
              path={path}
              element={lang === 'en' && !hasEnglish(`/${path}`)
                ? <Navigate to={`/${path}`} replace />
                : <Page name={name} />}
            />
          ))}
          {Object.entries(routeAliases).map(([alias, path]) => (
            <Route key={alias} path={alias} element={<Navigate to={`${prefix}/${path}`} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Layout>
  );
};

// The router is supplied by the entry point (browser or prerender).
function App({ helmetContext }) {
  return (
    <HelmetProvider context={helmetContext}>
      <ThemeProvider>
        <LanguageProvider>
          <ScrollToTop />
          <Routes>
            <Route path="/ko/*" element={<RedirectFromKo />} />
            <Route path="/en/*" element={<LocalizedRoutes lang="en" />} />
            <Route path="/*" element={<LocalizedRoutes lang="ko" />} />
          </Routes>
        </LanguageProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
