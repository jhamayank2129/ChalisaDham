import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');
function loadTs(path, dependencies = {}, globals = {}) {
  const output = ts.transpileModule(readFileSync(path, 'utf8'), {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true}
  }).outputText;
  const exports = {};
  runInNewContext(output, {...globals, exports, process: {env: {}}, require: name => {
    if (!(name in dependencies)) throw new Error(`Unexpected import: ${name}`);
    return dependencies[name];
  }});
  return exports;
}
const pageContent = loadTs('src/data/page-content.ts');
const content = loadTs('src/lib/content.ts', {'@/data/page-content': pageContent});
const texts = JSON.parse(readFileSync('src/data/chalisa-texts.json', 'utf8'));
const {chalisas} = loadTs('src/data/chalisas.ts', {'./chalisa-texts.json': texts});
const {default: Reader} = loadTs('src/components/Reader.tsx', {
  react: React,
  'react/jsx-runtime': require('react/jsx-runtime'),
  '@/lib/content': content,
  './Library': {BOOKMARK_KEY: 'chalisadham-bookmarks', readBookmarks: () => []}
});
const renderReader = item => renderToStaticMarkup(React.createElement(Reader, {item}));

test('Hinglish reader preserves all original Hindi prayer articles', () => {
  let count = 0;
  for (const item of chalisas) {
    const html = renderReader(item);
    const article = html => html.match(/<article\b[\s\S]*?<\/article>/)?.[0];
    assert(article(html), `${item.slug}: missing prayer article`);
    assert(article(html).includes('lang="hi"'));
    assert(!/[A-Za-z]/.test(article(html).replace(/<[^>]+>/g, '')));
    assert.equal((article(html).match(/class="verse(?: verse-paired)?"/g) || []).length, item.sections.reduce((n, section) => n + section.verses.length, 0));
    for (const section of item.sections) for (const verse of section.verses) {
      for (const line of verse.split('\n')) assert(article(html).includes(line), `${item.slug}: missing original line`);
      count++;
    }
    assert(html.includes('Copy karein'), 'Hinglish copy control missing');
    assert(html.includes('Saath-saath lines'));
  }
  assert.equal(count, 430);
});

test('copy content retains the Hindi title, headings, verses and their line breaks', () => {
  for (const item of chalisas) {
    const text = content.prayerText(item);
    assert(text.startsWith(item.hindi + '\n\n'));
    assert(!/[A-Za-z]/.test(text));
    for (const section of item.sections) {
      assert(text.includes(section.heading + '\n'));
      for (const verse of section.verses) assert(text.includes(verse));
    }
  }
});

test('catalog labels and descriptions use Roman-script Hinglish', () => {
  assert.equal(content.categoryName('शिव परिवार'), 'Shiv Parivaar');
  for (const item of chalisas) {
    assert(!/[\u0900-\u097f]/u.test(content.contentName(item)));
    assert(!/[\u0900-\u097f]/u.test(content.introduction(item)));
  }
});

const aartiTexts = JSON.parse(readFileSync('src/data/aarti-texts.json', 'utf8'));
const catalog = JSON.parse(readFileSync('src/data/aarti-catalog.json', 'utf8'));
const {aartis} = loadTs('src/data/aartis.ts', {'./aarti-texts.json': aartiTexts});
const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');

test('all Aarti editions render through the newer reader without Chalisa layout controls', () => {
  assert.equal(aartis.length, 69);
  for (const item of aartis) {
    const html = renderToStaticMarkup(React.createElement(Reader, {item, kind: 'aarti'}));
    const article = html.match(/<article\b[\s\S]*?<\/article>/)?.[0];
    assert(article?.includes('lang="hi"'));
    assert(!html.includes('layout-switch') && !html.includes('verse-paired'));
    assert(html.includes('id="aarti-paath"'));
    assert.equal((article.match(/class="verse"/g) || []).length, item.sections.reduce((n, section) => n + section.verses.length, 0));
    for (const section of item.sections) for (const verse of section.verses) {
      assert(article.includes(escapeHtml(verse)), item.slug + ': stanza or line break changed');
    }
    assert(content.prayerText(item).startsWith(item.hindi + '\n\n'));
    assert(content.introduction(item).includes(item.name));
    assert(!/[\u0900-\u097f]/u.test(content.introduction(item)));
  }
});

const stored = new Map();
const storage = {getItem: key => stored.get(key) ?? null, setItem: (key, value) => stored.set(key, value)};
const bookmarks = loadTs('src/lib/bookmarks.ts', {'@/data/chalisas': {chalisas}, '@/data/aarti-catalog.json': catalog}, {localStorage: storage});

test('bookmark validation retains Chalisa and Aarti saves in the existing storage key', () => {
  stored.set(bookmarks.BOOKMARK_KEY, JSON.stringify(['hanuman-chalisa', 'jay-ganesh-aarti', 'missing-route', 42, 'jay-ganesh-aarti']));
  assert.deepEqual(Array.from(bookmarks.readBookmarks()), ['hanuman-chalisa', 'jay-ganesh-aarti']);
  stored.set(bookmarks.BOOKMARK_KEY, '{broken json');
  assert.equal(bookmarks.readBookmarks().length, 0);
});

test('Aarti share, copy and save handlers retain current reader behaviour', async () => {
  const item = aartis[0], shared = [], copied = [], events = [];
  const navigator = {share: async payload => shared.push(payload), clipboard: {writeText: async text => copied.push(text)}};
  const {default: HandlerReader} = loadTs('src/components/Reader.tsx', {
    react: {useState: initial => [initial, () => {}], useEffect: () => {}},
    'react/jsx-runtime': require('react/jsx-runtime'), '@/lib/content': content, './Library': bookmarks
  }, {navigator, location: {href: 'https://devpaath.com/aarti/' + item.slug + '/'}, localStorage: storage,
      window: {dispatchEvent: event => events.push(event.type)}, Event: class {constructor(type) {this.type = type;}}});
  const tree = HandlerReader({item, kind: 'aarti'});
  const buttons = [];
  const visit = node => {if (Array.isArray(node)) return node.forEach(visit); if (!node?.props) return; if (node.type === 'button') buttons.push(node); visit(node.props.children);};
  visit(tree);
  const label = node => Array.isArray(node) ? node.map(label).join('') : typeof node === 'string' ? node : '';
  const find = text => buttons.find(button => label(button.props.children).includes(text));
  await find('Share karein').props.onClick();
  assert.equal(shared[0].text, content.introduction(item));
  assert.equal(shared[0].url, 'https://devpaath.com/aarti/' + item.slug + '/');
  await find('Copy karein').props.onClick();
  assert.equal(copied[0], content.prayerText(item));
  delete navigator.share;
  await find('Share karein').props.onClick();
  assert.equal(copied[1], 'https://devpaath.com/aarti/' + item.slug + '/');
  stored.set(bookmarks.BOOKMARK_KEY, JSON.stringify(['hanuman-chalisa']));
  find('Save karein').props.onClick();
  assert.deepEqual(Array.from(bookmarks.readBookmarks()), ['hanuman-chalisa', item.slug]);
  assert(events.includes('bookmarks-changed'));
});
