import React, { lazy, Suspense } from 'react';
import { pageRoutes, routeAliases } from './routes';
import { stripLang } from './utils/localized';

// One chunk per page. `loaded` lets the entry points render the first page
// synchronously, so prerendered HTML is never replaced by a loading screen.
const modules = import.meta.glob('./pages/*.jsx');
const loaded = {};
const lazyPages = {};

const load = async (name) => {
    if (!loaded[name]) loaded[name] = (await modules[`./pages/${name}.jsx`]()).default;
    return loaded[name];
};

export const pageNameFor = (pathname) => {
    const path = stripLang(pathname);
    if (path === '/') return 'Home';
    if (/^\/category\/[^/]+$/.test(path)) return 'CategoryPage';
    const slug = path.slice(1);
    return pageRoutes[routeAliases[slug] || slug] || null;
};

export const preloadPage = async (pathname) => {
    const name = pageNameFor(pathname);
    if (name) await load(name);
};

export const Page = ({ name }) => {
    const Ready = loaded[name];
    if (Ready) return <Ready />;
    if (!lazyPages[name]) {
        lazyPages[name] = lazy(() => load(name).then((component) => ({ default: component })));
    }
    const Lazy = lazyPages[name];
    return (
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
            <Lazy />
        </Suspense>
    );
};
