// Renders every route to static HTML after `vite build`, then writes the 404 page,
// sitemap.xml and rss.xml from the same list. Any page that fails fails the build.
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const lastmodFile = path.join(root, 'scripts/lastmod.json');

// Components read saved preferences while rendering; there are none at build time.
Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: () => null, setItem() {}, removeItem() {} },
});

const app = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const { render, pageRoutes, routeAliases, categoryIds, hasEnglish, absoluteUrl, SITE_URL, pageNameFor } = app;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf-8'));
const locales = Object.fromEntries(['ko', 'en'].map((lang) => [
    lang, JSON.parse(fs.readFileSync(path.join(root, `src/locales/${lang}.json`), 'utf-8')),
]));
const toolsSource = fs.readFileSync(path.join(root, 'src/data/tools.js'), 'utf-8');

const problems = [];
const check = (ok, message) => { if (!ok) problems.push(message); };
const stopOnProblems = () => {
    if (!problems.length) return;
    console.error(`\nPrerender found ${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
    process.exit(1);
};

// ---------- HTML ----------
const buildHtml = ({ html, helmet }, pageName) => {
    const entry = manifest[`src/pages/${pageName}.jsx`];
    const preload = entry ? `<link rel="modulepreload" href="/${entry.file}" />` : '';
    const head = [helmet.title, helmet.meta, helmet.link, helmet.script]
        .map((tag) => tag.toString()).concat(preload).filter(Boolean).join('\n  ');
    return template
        .replace(/<html[^>]*>/, () => `<html ${helmet.htmlAttributes.toString()}>`)
        .replace('<!--app-head-->', () => head)
        .replace('<!--app-html-->', () => html);
};

const textLength = (html) => {
    const main = html.match(/<main[\s\S]*<\/main>/)?.[0] || '';
    return main.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
};

const cleanPaths = ['/', ...categoryIds.map((id) => `/category/${id}`), ...Object.keys(pageRoutes).map((p) => `/${p}`)];
const pages = cleanPaths.flatMap((cleanPath) => [
    { cleanPath, lang: 'ko', url: cleanPath },
    ...(hasEnglish(cleanPath) ? [{ cleanPath, lang: 'en', url: cleanPath === '/' ? '/en' : `/en${cleanPath}` }] : []),
]);

const titles = new Map();
for (const page of pages) {
    let result;
    try {
        result = await render(page.url);
    } catch (error) {
        problems.push(`${page.url}: ${error.message}`);
        continue;
    }
    const html = buildHtml(result, pageNameFor(page.url));
    const canonicals = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/g)].map((m) => m[1]);
    const title = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1] || '';
    page.title = title;
    page.description = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] || '';

    check(title && title !== 'undefined', `${page.url}: missing title`);
    check(page.description && page.description !== 'undefined', `${page.url}: missing description`);
    check(canonicals.length === 1 && canonicals[0] === absoluteUrl(page.cleanPath, page.lang), `${page.url}: canonical is ${canonicals}`);
    check((html.match(/<h1[\s>]/g) || []).length >= 1, `${page.url}: no h1`);
    check(textLength(result.html) > 200, `${page.url}: only ${textLength(result.html)} characters of content`);
    check(!titles.has(title), `${page.url}: same title as ${titles.get(title)}`);
    titles.set(title, page.url);

    const file = page.url === '/' ? path.join(dist, 'index.html') : path.join(dist, page.url, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
}

stopOnProblems();

fs.writeFileSync(path.join(dist, '404.html'), buildHtml(await render('/page-not-found'), 'NotFound'));

// ---------- lastmod: changes only when a page's own source or text changes ----------
const today = new Date().toISOString().slice(0, 10);
const lastmod = fs.existsSync(lastmodFile) ? JSON.parse(fs.readFileSync(lastmodFile, 'utf-8')) : {};
const toolIdByPath = new Map([...toolsSource.matchAll(/id: '([^']+)'[\s\S]*?path: '([^']+)'/g)].map((m) => [m[2], m[1]]));

const contentHash = ({ cleanPath, lang }) => {
    const hash = crypto.createHash('sha1');
    const source = fs.readFileSync(path.join(root, `src/pages/${pageNameFor(cleanPath)}.jsx`), 'utf-8');
    hash.update(source.replace(/\r\n/g, '\n'));
    const id = toolIdByPath.get(cleanPath);
    hash.update(JSON.stringify(id ? locales[lang].tools[id] : locales[lang].categoryData));
    return hash.digest('hex').slice(0, 12);
};
const nextLastmod = {};
for (const page of pages) {
    const hash = contentHash(page);
    const previous = lastmod[page.url];
    nextLastmod[page.url] = previous?.hash === hash ? previous : { hash, date: today };
    page.lastmod = nextLastmod[page.url].date;
}
fs.writeFileSync(lastmodFile, `${JSON.stringify(nextLastmod, null, 2)}\n`);

// ---------- sitemap + RSS ----------
const listed = pages.filter(({ cleanPath }) => !['/terms', '/privacy'].includes(cleanPath));
const alternates = (cleanPath) => (hasEnglish(cleanPath) ? [['ko', 'ko'], ['en', 'en'], ['x-default', 'ko']] : [])
    .map(([hreflang, lang]) => `\n    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${absoluteUrl(cleanPath, lang)}" />`).join('');

fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${listed.map((p) => `  <url>
    <loc>${absoluteUrl(p.cleanPath, p.lang)}</loc>${alternates(p.cleanPath)}
    <lastmod>${p.lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>
`);

const xmlSafe = (text) => text.replace(/&#x27;/g, '&apos;');
fs.writeFileSync(path.join(dist, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Tool Hive</title>
    <link>${SITE_URL}/</link>
    <description>가입 없이 바로 쓰는 무료 온라인 도구 모음</description>
    <language>ko-kr</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${listed.filter((p) => p.lang === 'ko').sort((a, b) => b.lastmod.localeCompare(a.lastmod)).map((p) => `    <item>
      <title>${xmlSafe(p.title)}</title>
      <link>${absoluteUrl(p.cleanPath, 'ko')}</link>
      <guid>${absoluteUrl(p.cleanPath, 'ko')}</guid>
      <description>${xmlSafe(p.description)}</description>
      <pubDate>${new Date(`${p.lastmod}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`).join('\n')}
  </channel>
</rss>
`);

// ---------- vercel.json must redirect every alias ----------
const { redirects = [] } = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf-8'));
for (const alias of Object.keys(routeAliases)) {
    check(redirects.some((r) => r.source === `/${alias}`), `vercel.json has no redirect for /${alias} (run: npm run redirects)`);
}
stopOnProblems();

fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true });
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });

console.log(`Prerendered ${pages.length} pages, ${listed.length} in sitemap.`);
