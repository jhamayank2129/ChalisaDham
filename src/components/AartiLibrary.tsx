'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import catalog from '@/data/aarti-catalog.json';
import { categoryName } from '@/lib/content';
import { readBookmarks } from '@/lib/bookmarks';

export type AartiSummary = typeof catalog[number];
export function AartiCard({ item }: { item: AartiSummary }) {
  return <Link href={'/aarti/' + item.slug + '/'} className={'aarti-card ' + item.color}>
    <div className="aarti-card-top"><span className="aarti-lamp" aria-hidden="true">✦</span><span>{item.deityName}</span><span aria-hidden="true">↗</span></div>
    <h3>{item.name}</h3>
    <p className="aarti-opening" lang="hi">{item.opening}</p>
    <span className="aarti-card-bottom">Aarti padhein →</span>
  </Link>;
}

export default function AartiLibrary() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('सभी');
  const [deity, setDeity] = useState('सभी');
  const [saved, setSaved] = useState<string[]>([]);
  const [onlySaved, setOnlySaved] = useState(false);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('deity');
    if (requested && catalog.some(a => a.deity === requested)) setDeity(requested);
    const sync = () => setSaved(readBookmarks());
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener('bookmarks-changed', sync);
    return () => { window.removeEventListener('storage', sync); window.removeEventListener('bookmarks-changed', sync); };
  }, []);
  const categories = ['सभी', ...new Set(catalog.map(a => a.category))];
  const deities = [...new Map(catalog.filter(a => category === 'सभी' || a.category === category).map(a => [a.deity, a.deityName])).entries()];
  const filtered = catalog.filter(a => (category === 'सभी' || a.category === category) && (deity === 'सभी' || a.deity === deity) && (!onlySaved || saved.includes(a.slug)) &&
    [a.hindi, a.name, a.deityHindi, a.deityName, a.opening, a.slug].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  const savedCount = catalog.filter(a => saved.includes(a.slug)).length;
  return <section id="aartis" className="wrap library aarti-library">
    <div className="section-heading"><div><span className="eyebrow">Aarti Collection</span><h2>Apni Aarti chunein</h2><p className="muted">Devi-Devtaon, nadiyon, santon aur granthon ki Aartiyan ek jagah.</p></div><span className="muted">{catalog.length} Aarti • Hindi paath</span></div>
    <div className="search-row"><label className="search"><span aria-hidden="true">⌕</span><input type="search" aria-label="Naam ya shuruaat ke bol se Aarti khojein" placeholder="Kaunsi Aarti padhna chahte hain?" value={query} onChange={e => setQuery(e.target.value)} /></label><button id="aarti-bookmarks" className={'saved-filter ' + (onlySaved ? 'active' : '')} aria-pressed={onlySaved} onClick={() => setOnlySaved(!onlySaved)}>♡ Meri Aartiyan ({savedCount})</button></div>
    <div className="filters" aria-label="Parivaar se Aarti chunein">{categories.map(c => <button key={c} aria-pressed={category === c} className={category === c ? 'active' : ''} onClick={() => { setCategory(c); setDeity('सभी'); }}>{c === 'सभी' ? '✦ Sabhi Aarti' : categoryName(c)}</button>)}</div>
    <div className="results-head"><h3>{onlySaved ? 'Meri Aartiyan' : 'Aarti Sangrah'}</h3><label className="deity-select">Kiski Aarti? <select value={deity} onChange={e => setDeity(e.target.value)}><option value="सभी">Sabhi</option>{deities.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label><span role="status">{filtered.length} Aarti</span></div>
    <div className="aarti-grid">{filtered.map(a => <AartiCard key={a.slug} item={a} />)}</div>
    {!filtered.length && <div className="empty"><h3>{onlySaved ? 'Abhi koi Aarti save nahi hai.' : 'Koi Aarti nahi mili.'}</h3><button className="button" onClick={() => { setQuery(''); setCategory('सभी'); setDeity('सभी'); setOnlySaved(false); }}>Sabhi Aarti dekhein</button></div>}
  </section>;
}
