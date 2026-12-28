import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { content, githubHandle, name, professionalProfiles, siteUrl } from '../src/lib/site.ts';

const root = 'dist';
const site = siteUrl;
const pairs = [
  ['/', '/es/'], ['/about/', '/es/sobre-mi/'], ['/projects/', '/es/proyectos/'],
  ['/writing/', '/es/articulos/'], ['/contact/', '/es/contacto/'],
  ['/projects/infinite/', '/es/proyectos/infinite/'],
  ['/projects/pawns-passage/', '/es/proyectos/pawns-passage/'],
  ['/projects/agentic-wallet/', '/es/proyectos/agentic-wallet/'],
  ['/writing/the-future-of-commerce/', '/es/articulos/el-futuro-del-comercio/'],
  ['/writing/ai-wasnt-the-dumb-one/', '/es/articulos/la-ia-no-era-la-tonta/'],
];

function read(path) {
  const file = join(root, path);
  assert.ok(existsSync(file), `Missing build artifact: ${file}`);
  return readFileSync(file, 'utf8');
}

const sitemap = read('sitemap.xml');
const published = new Map();
for (const file of globSync('**/index.html', { cwd: root })) {
  const url = site + '/' + file.replaceAll('\\', '/').slice(0, -'index.html'.length);
  const html = read(file);
  assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
  assert.doesNotMatch(html, /<meta\b[^>]*\bnoindex\b/i, url);
  published.set(url, html);
}

const xmlUrls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
const textUrls = read('sitemap.txt').replace(/\r?\n$/, '').split(/\r?\n/);
for (const urls of [xmlUrls, textUrls]) {
  assert.deepEqual(urls.sort(), [...published.keys()].sort(), 'Sitemap must list each published URL exactly once');
}
assert.ok(read('robots.txt').split(/\r?\n/).includes(`Sitemap: ${site}/sitemap.txt`));

// Check that a crawler starting at the homepage can reach even new, unlisted slugs.
const reachable = new Set([site + '/']);
for (const url of reachable) {
  for (const [, href] of published.get(url).matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    const target = new URL(href, url);
    target.hash = '';
    if (published.has(target.href)) reachable.add(target.href);
  }
}
assert.deepEqual(reachable, new Set(published.keys()), 'Unreachable page in the published site');

const titles = new Set();
for (const pair of pairs) {
  for (const [index, path] of pair.entries()) {
    const lang = index === 0 ? 'en' : 'es';
    const html = read(`${path}index.html`);
    assert.match(html, new RegExp(`<html[^>]* lang="${lang}"`));
    assert.ok(html.includes(`rel="canonical" href="${site}${path}"`), path);
    assert.ok(html.includes(`hreflang="en" href="${site}${pair[0]}"`), path);
    assert.ok(html.includes(`hreflang="es" href="${site}${pair[1]}"`), path);
    assert.ok(html.includes('<main id="main"'), path);
    assert.ok(html.includes('property="og:description"'), path);
    assert.ok(sitemap.includes(`<loc>${site}${path}</loc>`), path);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), `Missing or duplicate page title: ${path}`);
    titles.add(title);
  }
}

const profiles = Object.values(professionalProfiles);
const urls = profiles.map(({ url }) => url);
assert.equal(new Set(urls).size, 3, 'Professional profile URLs must be distinct');

function structuredData(html) {
  const match = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(match, 'Missing JSON-LD');
  return JSON.parse(match[1]);
}

const expectedPerson = {
  '@type': 'Person',
  '@id': site + '/#axel-rodriguez',
  name,
  alternateName: githubHandle,
  url: site + '/',
  sameAs: urls,
  jobTitle: 'Co-founder',
  worksFor: { '@type': 'Organization', name: 'Octopus Labs' },
};

for (const [lang, homepage, about, contact, article] of [
  ['en', 'index.html', 'about/index.html', 'contact/index.html', 'projects/infinite/index.html'],
  ['es', 'es/index.html', 'es/sobre-mi/index.html', 'es/contacto/index.html', 'es/proyectos/infinite/index.html'],
]) {
  for (const file of [homepage, about]) {
    const data = structuredData(read(file));
    assert.equal(data['@type'], 'ProfilePage', file);
    assert.equal(data.inLanguage, lang, file);
    assert.deepEqual(data.mainEntity, expectedPerson, file);
  }
  const articleData = structuredData(read(article));
  assert.equal(articleData['@type'], 'Article', article);
  assert.equal(articleData.inLanguage, lang, article);
  assert.deepEqual(articleData.author, expectedPerson, article);

  for (const file of [homepage, contact]) {
    const links = read(file).match(/<ul class="professional-links"[^>]*>(.*?)<\/ul>/s);
    assert.ok(links, file);
    assert.deepEqual([...links[1].matchAll(/href="([^"]+)"/g)].map(match => match[1]), urls, file);
    for (const { label } of profiles) assert.ok(links[1].includes('>' + label + '<'), file);
  }

  const { homeTitle, pages } = content[lang];
  const description = pages.home[1];
  const page = read(homepage);
  assert.ok(page.includes('<title>' + homeTitle + '</title>'), homepage);
  assert.ok(page.includes('name="description" content="' + description + '"'), homepage);
  assert.ok(page.includes('property="og:title" content="' + homeTitle + '"'), homepage);
  assert.ok(page.includes('property="og:description" content="' + description + '"'), homepage);
}
assert.ok(read('robots.txt').includes(`Sitemap: ${site}/sitemap.xml`));
assert.ok(!sitemap.includes(site + '/proyectos/'));
assert.ok(existsSync(join(root, 'favicon.png')));
assert.ok(existsSync(join(root, 'social.png')));
assert.ok(!existsSync(join(root, 'proyectos')), 'Legacy project routes must stay out of the artifact.');
for (const [homepage, projects, project] of [
  ['index.html', 'projects/index.html', '/projects/infinite/'],
  ['es/index.html', 'es/proyectos/index.html', '/es/proyectos/infinite/'],
]) {
  for (const file of [homepage, projects]) {
    assert.match(read(file), /<a class="project-link"[^>]+>/);
    assert.ok(read(file).includes('class="project-link" href="' + project + '"'), file);
  }
  const html = read(project + 'index.html');
  assert.match(html, /<figure class="recovery-flow"/);
  assert.equal((html.match(/class="recovery-flow__steps"/g) ?? []).length, 2, project);
  assert.match(html, /"@type":"Article"/);
  assert.doesNotMatch(html, /Notas privadas para revisión|docs\/delivery\/infinite/i);
}
const pawnsImages = [
  '/images/pawns-passage/clasificacion-codecombat.png',
  '/images/pawns-passage/distribucion-jugadores-codecombat.png',
];
for (const [projects, writing, home, lang] of [
  ['/projects/', '/writing/', '/', 'en'],
  ['/es/proyectos/', '/es/articulos/', '/es/', 'es'],
]) {
  const project = projects + 'pawns-passage/';
  const projectIndex = read(projects + 'index.html');
  assert.match(projectIndex, /<section class="project-panel project-detail" id="pawns-passage"/);
  assert.ok(projectIndex.includes('class="project-link" href="' + project + '"'), project);
  for (const path of [writing, home]) {
    assert.ok(!read(path + 'index.html').includes('href="' + project + '"'), path);
  }
  assert.ok(read(writing + 'index.html').includes('href="' + projects + 'infinite/"'), writing);

  const html = read(project + 'index.html');
  const data = structuredData(html);
  assert.equal(data['@type'], 'Article');
  assert.equal(data.inLanguage, lang);
  assert.deepEqual(data.author, expectedPerson);
  assert.deepEqual(data.image, pawnsImages.map(path => site + path));
  assert.ok(data.citation.includes('https://codecombat.com/play/ladder/pawns-passage'), project);
  assert.ok(!html.includes('/play/spectate/pawns-passage'), project);
  assert.ok(html.includes('property="og:image" content="' + data.image[0] + '"'), project);
  const figures = [...html.matchAll(/<figure class="article-image">\s*<a href="([^"]+)">\s*<img src="([^"]+)" alt="([^"]+)"/g)];
  assert.deepEqual(figures.map(match => match[1]), pawnsImages);
  assert.deepEqual(figures.map(match => match[2]), pawnsImages);
  for (const image of pawnsImages) assert.ok(existsSync(join(root, image)), image);
}
console.log('Verified metadata, sitemap, project navigation, article images, recovery diagrams, and site assets.');
