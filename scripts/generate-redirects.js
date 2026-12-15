// Writes vercel.json. Run `npm run redirects` after changing src/routes.js or
// the `translated` flag of a tool in src/data/tools.js.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pageRoutes, routeAliases } from '../src/routes.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'src/data/tools.js'), 'utf-8');
const blocks = source.slice(source.indexOf('export const tools = [')).split(/\n {4}\},?\r?\n/);
const translated = new Set(blocks.filter((b) => /translated:\s*true/.test(b)).map((b) => b.match(/path: '\/([^']+)'/)?.[1]));
for (const page of ['terms', 'privacy']) translated.add(page);

const permanent = (from, to) => ({ source: from, destination: to, permanent: true });
const temporary = (from, to) => ({ source: from, destination: to, permanent: false });

const redirects = [
    permanent('/ko', '/'),
    permanent('/ko/:path*', '/:path*'),
    permanent('/index.html', '/'),
    ...Object.entries(routeAliases).flatMap(([alias, target]) => [
        permanent(`/${alias}`, `/${target}`),
        permanent(`/en/${alias}`, translated.has(target) ? `/en/${target}` : `/${target}`),
    ]),
    // No English version yet: send people to the Korean page for now.
    ...Object.keys(pageRoutes).filter((p) => !translated.has(p)).map((p) => temporary(`/en/${p}`, `/${p}`)),
];

fs.writeFileSync(path.join(root, 'vercel.json'), `${JSON.stringify({
    buildCommand: 'npm run build',
    outputDirectory: 'dist',
    trailingSlash: false,
    redirects,
}, null, 2)}\n`);
console.log(`vercel.json: ${redirects.length} redirects, ${translated.size} English pages.`);
