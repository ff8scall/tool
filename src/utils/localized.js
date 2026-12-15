import { tools, toolCategories } from '../data/tools';

export const SITE_URL = 'https://tool.lego-sia.com';

const toolByPath = new Map(tools.map((tool) => [tool.path, tool]));
const BILINGUAL_PATHS = new Set(['/', '/terms', '/privacy']);

/** "/en/bmi/" -> "/bmi", "/en" -> "/". Does not touch "/encryption-tool". */
export const stripLang = (pathname) => {
    const clean = pathname.replace(/^\/(?:ko|en)(?=\/|$)/, '').replace(/\/+$/, '');
    return clean || '/';
};

export const langFromPath = (pathname) => (/^\/en(?:\/|$)/.test(pathname) ? 'en' : 'ko');

export const findTool = (cleanPath) => toolByPath.get(cleanPath);

/** Whether an English version of this (language-less) path really exists. */
export const hasEnglish = (cleanPath) => {
    if (BILINGUAL_PATHS.has(cleanPath)) return true;
    const category = cleanPath.match(/^\/category\/(\w+)$/);
    if (category) {
        return tools.some((tool) => tool.category === category[1] && tool.translated);
    }
    return Boolean(toolByPath.get(cleanPath)?.translated);
};

/** Absolute URL without trailing slash, except for the site root. */
export const absoluteUrl = (cleanPath, lang) => {
    if (lang === 'en') return `${SITE_URL}/en${cleanPath === '/' ? '' : cleanPath}`;
    return `${SITE_URL}${cleanPath}`;
};

export const categoryIds = Object.keys(toolCategories);
