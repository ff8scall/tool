import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { findAbility, HUB_ID } from '../data/abilities';
import { absoluteUrl, findTool, hasEnglish, SITE_URL, stripLang } from '../utils/localized';

const SITE_NAME = 'Tool Hive';

// Pages used to append their own brand ("| Tool Hive", "- Utility Hub"); keep exactly one.
const withoutBrand = (title) => title.replace(/\s*[|-]\s*(?:Tool Hive|Utility Hub|유틸리티 허브)\s*$/i, '').trim();

/**
 * Head tags for one page. For registered tools the title and description come from
 * src/locales/*.json, so search results, category lists and the page always agree;
 * the props are the fallback for pages that are not in the tool registry.
 */
const SEO = ({ title, description, image, schema, faqs }) => {
    const location = useLocation();
    const { lang, t } = useLanguage();
    const isEn = lang === 'en';

    const path = stripLang(location.pathname);
    const tool = findTool(path);
    const pageTitle = withoutBrand(tool ? t(`tools.${tool.id}.title`, { defaultValue: title }) : title || SITE_NAME);
    const pageDescription = tool ? t(`tools.${tool.id}.description`, { defaultValue: description }) : description;
    const fullTitle = pageTitle.startsWith(SITE_NAME) ? pageTitle : `${pageTitle} | ${SITE_NAME}`;

    const currentUrl = absoluteUrl(path, lang);
    const koUrl = absoluteUrl(path, 'ko');
    // Made by scripts/generate-og-images.js
    const ownImage = tool && (tool.id === HUB_ID || findAbility(tool.id)) ? `${SITE_URL}/og/${tool.id}.png` : null;
    const ogImage = image || ownImage || `${SITE_URL}/og-image.png`;

    const schemas = [];
    if (path === '/') {
        schemas.push({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_NAME,
            url: currentUrl,
            inLanguage: lang,
        });
    } else {
        const crumbs = [{ name: isEn ? 'Home' : '홈', item: absoluteUrl('/', lang) }];
        if (tool) {
            crumbs.push({
                name: t(`common.categories.${tool.category}`),
                item: absoluteUrl(`/category/${tool.category}`, lang),
            });
        }
        crumbs.push({ name: pageTitle.split('|')[0].trim(), item: currentUrl });
        schemas.push({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
        });
    }
    if (tool) {
        schemas.push({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: pageTitle.split('|')[0].trim(),
            url: currentUrl,
            description: pageDescription,
            inLanguage: lang,
            operatingSystem: 'Any',
            browserRequirements: 'Requires JavaScript',
            applicationCategory: tool.category === 'games' ? 'GameApplication' : 'UtilitiesApplication',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
        });
    }
    if (faqs?.length) {
        schemas.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
        });
    }
    if (schema) schemas.push(schema);

    return (
        <Helmet>
            <html lang={lang} />
            <title>{fullTitle}</title>
            <meta name="description" content={pageDescription} />
            <link rel="canonical" href={currentUrl} />
            {hasEnglish(path) && <link rel="alternate" hreflang="ko" href={koUrl} />}
            {hasEnglish(path) && <link rel="alternate" hreflang="en" href={absoluteUrl(path, 'en')} />}
            {hasEnglish(path) && <link rel="alternate" hreflang="x-default" href={koUrl} />}

            <meta property="og:type" content="website" />
            <meta property="og:url" content={currentUrl} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={pageDescription} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:locale" content={isEn ? 'en_US' : 'ko_KR'} />
            <meta name="twitter:card" content="summary_large_image" />

            {schemas.map((s, i) => (
                <script key={i} type="application/ld+json">
                    {JSON.stringify(s).replace(/</g, '\\u003c')}
                </script>
            ))}
        </Helmet>
    );
};

export default SEO;
