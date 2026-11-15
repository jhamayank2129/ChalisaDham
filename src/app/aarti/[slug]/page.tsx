import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { aartis } from '@/data/aartis';
import catalog from '@/data/aarti-catalog.json';
import { chalisas } from '@/data/chalisas';
import Reader from '@/components/Reader';
import StructuredData from '@/components/StructuredData';
import { AartiCard } from '@/components/AartiLibrary';
import { introduction } from '@/lib/content';
import { aartiHeading, aartiDescription, aartiSocialMetadata, aartiStructuredData } from '@/lib/aarti-seo';

export const dynamicParams = false;
export function generateStaticParams() { return aartis.map(a => ({ slug: a.slug })); }
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const item = aartis.find(a => a.slug === slug); if (!item) return {};
  return { title: aartiHeading(item), description: aartiDescription(item), alternates: { canonical: '/aarti/' + item.slug + '/' }, robots: { index: true, follow: true }, ...aartiSocialMetadata(item) };
}
export default async function AartiPage({ params }: Props) {
  const { slug } = await params; const item = aartis.find(a => a.slug === slug); if (!item) notFound();
  const related = [...catalog.filter(a => a.slug !== slug && a.deity === item.deity), ...catalog.filter(a => a.deity !== item.deity && a.category === item.category), ...catalog.filter(a => a.category !== item.category)].slice(0, 3);
  const chalisa = chalisas.find(c => c.slug === item.deity + '-chalisa');
  return <div className="wrap detail"><StructuredData data={aartiStructuredData(item)} />
    <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/aarti/">Aarti Collection</Link><span aria-current="page">/ {item.name}</span></nav>
    <header className={'aarti-detail-heading ' + item.color}><span className="eyebrow">{item.deityName} • Aarti</span><h1>{aartiHeading(item)}</h1>
      <p>{introduction(item)}</p><p className="aarti-prayer-title" lang="hi">{item.hindi}</p><p lang="hi">{item.sections[0].verses[0].split('\n')[0]}</p>
      <span className="status-pill">Poora Hindi paath</span><Link className="aarti-chalisa-link" href="#aarti-paath">Paath padhein ↓</Link>
      {chalisa && <Link className="aarti-chalisa-link" href={'/chalisa/' + chalisa.slug + '/'}>{chalisa.name} bhi padhein →</Link>}
    </header>
    <Reader item={item} kind="aarti" />
    <p className="aarti-edition-note">Alag pustakon aur paramparaon mein is Aarti ke kuchh shabdon ya dohrav mein fark mil sakta hai.</p>
    <section className="related"><div className="section-heading"><h2>Aur Aartiyan padhein</h2><Link href="/aarti/">Sabhi Aarti →</Link></div><div className="aarti-grid">{related.map(a => <AartiCard key={a.slug} item={a} />)}</div></section>
  </div>;
}
