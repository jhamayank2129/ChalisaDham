import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const json=path=>JSON.parse(readFileSync(path,'utf8'));
const texts=json('src/data/aarti-texts.json');
const catalog=json('src/data/aarti-catalog.json');
const editions=json('scripts/aarti-editions.json');
const index=readFileSync('out/aarti/index.html','utf8');
const sitemap=readFileSync('out/sitemap.xml','utf8');
const robots=readFileSync('out/robots.txt','utf8');
const origin=new URL(robots.match(/^Sitemap:\s*(\S+)/m)[1]).origin;
const escaped=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#x27;');
assert.equal(texts.length,69);
assert.equal(new Set(texts.map(a=>a.slug)).size,texts.length,'Duplicate route');
assert.deepEqual(catalog.map(a=>a.slug),texts.map(a=>a.slug));
for(const item of texts){
  const route=`/aarti/${item.slug}/`;
  const html=readFileSync(`out${route}index.html`,'utf8');
  const summary=catalog.find(a=>a.slug===item.slug);
  for(const key of Object.keys(summary).filter(k=>k!=='opening'))assert.equal(summary[key],item[key],`${item.slug}: catalog drift (${key})`);
  assert.equal(summary.opening,item.sections[0].verses[0].split('\n')[0]);
  assert(index.includes(`href="${route}"`),`${route}: missing index link`);
  assert(sitemap.includes(`<loc>`)&&sitemap.includes(route),`${route}: missing sitemap entry`);
  assert(html.includes(`rel="canonical" href="${origin}${route}"`),`${route}: incorrect canonical`);
  assert(!html.includes('noindex'),`${route}: unexpected noindex`);
  assert(item.sources.length&&item.verifiedOn,`${route}: missing provenance`);
  const verses=item.sections.flatMap(s=>s.verses);
  assert.equal(verses.length,editions[item.slug].blocks,`${route}: edition truncated`);
  assert.equal(createHash('sha256').update(verses.join('\n\n')).digest('hex'),editions[item.slug].sha256,`${route}: reviewed text changed`);
  assert.equal((html.match(/class="verse"/g)||[]).length,verses.length,`${route}: missing rendered stanzas`);
  for(const verse of verses){
    assert(/[\u0900-\u097f]/u.test(verse)&&!/(?:PAGE |\[Button:|<script|\.\.\.|…|Drik|Copyright)/i.test(verse),`${route}: invalid text`);
    for(const line of verse.split('\n'))assert(html.includes(escaped(line)),`${route}: missing/reordered text: ${line}`);
  }
  assert(!html.includes('layout-switch')&&!html.includes('Saath-saath lines')&&!html.includes('Alag-alag lines'),`${route}: irrelevant Chaupaī layout controls`);
}
assert(sitemap.includes('/aarti/</loc>'),'Missing collection sitemap entry');
console.log(`PASS: ${texts.length} Aartis; catalog, complete edition fingerprints, rendered stanzas, index links, canonical metadata and sitemap.`);

// Verify the target's newer metadata and structured-data conventions for every Aarti route.
const decode = text => text.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&#39;', "'");
const attr = (tag, name) => decode(tag.match(new RegExp('(?:^|\\s)' + name + '="([^"]*)"'))?.[1] || '');
const meta = (html, key) => attr((html.match(/<meta\b[^>]*>/g) || []).find(tag => attr(tag, 'name') === key || attr(tag, 'property') === key) || '', 'content');
const graphs = html => (html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []).flatMap(block => JSON.parse(block.replace(/^<script[^>]*>|<\/script>$/g, ''))['@graph']);
const titles = new Set(), descriptions = new Set();
for (const item of [null, ...texts]) {
  const route = item ? '/aarti/' + item.slug + '/' : '/aarti/';
  const html = item ? readFileSync('out' + route + 'index.html', 'utf8') : index;
  const heading = item ? item.name + ' Lyrics in Hindi' : 'Aarti Lyrics in Hindi';
  const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] || '');
  const description = meta(html, 'description');
  assert.equal(title, heading + ' | DevPaath', route + ': title mismatch');
  assert(description.length && !/[\u0900-\u097f]/u.test(description), route + ': Roman description missing');
  assert(!titles.has(title) && !descriptions.has(description), route + ': duplicate metadata');
  titles.add(title); descriptions.add(description);
  const h1 = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/g) || [];
  assert.equal(h1.length, 1); assert.equal(decode(h1[0].replace(/<[^>]+>/g, '')), heading);
  assert(html.includes('lang="hi-Latn"') && !html.includes('language-toggle'));
  assert(!/chalisadham\.pages\.dev|chalisadham\.example/.test(html));
  for (const prefix of ['og:', 'twitter:']) {
    assert.equal(meta(html, prefix + 'title'), title);
    assert.equal(meta(html, prefix + 'description'), description);
    const image = new URL(meta(html, prefix + 'image'));
    assert.equal(image.origin, origin);
    readFileSync('out' + image.pathname);
  }
  assert.equal(meta(html, 'og:site_name'), 'DevPaath');
  assert.equal(meta(html, 'og:url'), origin + route);
  const graph = graphs(html);
  const page = graph.find(n => n['@type'] === (item ? 'WebPage' : 'CollectionPage'));
  assert.equal(page.url, origin + route); assert.equal(page.name, heading); assert.equal(page.description, description);
  const trail = graph.find(n => n['@type'] === 'BreadcrumbList').itemListElement;
  assert.equal(trail.length, item ? 3 : 2); assert.equal(trail.at(-1).item, origin + route);
  if (item) {
    assert.equal(graph.find(n => n['@type'] === 'CreativeWork').inLanguage, 'hi');
    assert(html.includes('class="verse-content" lang="hi"'));
    const rendered = [...html.matchAll(/<p class="verse">([\s\S]*?)<\/p>/g)].map(match => decode(match[1]));
    assert.deepEqual(rendered, item.sections.flatMap(section => section.verses), route + ': rendered stanza order changed');
  } else {
    const list = graph.find(n => n['@type'] === 'ItemList');
    assert.equal(list.numberOfItems, 69); assert.equal(list.itemListElement.length, 69);
  }
}
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => decode(match[1]));
const expected = [origin + '/', origin + '/aarti/', ...texts.map(a => origin + '/aarti/' + a.slug + '/'), ...Object.keys(json('src/data/chalisa-texts.json')).map(slug => origin + '/chalisa/' + slug + '-chalisa/')];
assert.equal(urls.length, 81); assert.equal(new Set(urls).size, 81); assert.deepEqual(new Set(urls), new Set(expected));
assert.equal(new Set(texts.map(a => a.deity)).size, 46);
for (const slug of ['gayatri-mata-aarti', 'gayatri-mata-aarti-2']) assert(texts.some(a => a.slug === slug));
console.log('PASS: Aarti Hinglish metadata, social previews, static schema, ordered Hindi stanzas and 81 unique sitemap URLs.');
