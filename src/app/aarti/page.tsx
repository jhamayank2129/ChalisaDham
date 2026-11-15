import type { Metadata } from 'next';
import Link from 'next/link';
import AartiLibrary from '@/components/AartiLibrary';
import StructuredData from '@/components/StructuredData';
import { aartiCollectionHeading, aartiCollectionDescription, aartiSocialMetadata, aartiStructuredData } from '@/lib/aarti-seo';

export const metadata: Metadata = { title: aartiCollectionHeading, description: aartiCollectionDescription, alternates: { canonical: '/aarti/' }, robots: { index: true, follow: true }, ...aartiSocialMetadata() };
export default function AartiIndex() {
  return <><StructuredData data={aartiStructuredData()} /><div className="wrap aarti-intro">
    <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-current="page">/ Aarti Collection</span></nav>
    <p className="eyebrow">Aarti Sangrah</p><h1>{aartiCollectionHeading}</h1>
    <p>Jai Ganesh Deva ho ya Om Jai Jagdish Hare, apni pasand ki Aarti yahan dhoondhein.</p>
  </div><AartiLibrary /></>;
}
