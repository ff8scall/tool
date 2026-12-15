import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { preloadPage, pageNameFor } from './pageLoader';
import { pageRoutes, routeAliases } from './routes';
import { absoluteUrl, categoryIds, hasEnglish, SITE_URL } from './utils/localized';

export { pageRoutes, routeAliases, categoryIds, hasEnglish, absoluteUrl, SITE_URL, pageNameFor };

export const render = async (url) => {
  await preloadPage(url);
  const helmetContext = {};
  const html = renderToString(
    <StaticRouter location={url}>
      <App helmetContext={helmetContext} />
    </StaticRouter>,
  );
  return { html, helmet: helmetContext.helmet };
};
