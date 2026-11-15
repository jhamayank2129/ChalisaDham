import type { Metadata } from 'next';
import Link from 'next/link';
import Library from '@/components/Library';
import HeroScene from '@/components/HeroScene';
import ContentNotice from '@/components/ContentNotice';
import { AartiCard } from '@/components/AartiLibrary';
import aartiCatalog from '@/data/aarti-catalog.json';
import StructuredData from '@/components/StructuredData';
import { homeContent } from '@/data/page-content';
import { homeStructuredData, socialMetadata } from '@/lib/seo';
export const metadata: Metadata = { title: { absolute: homeContent.title }, description: homeContent.description, alternates: { canonical: '/' }, ...socialMetadata(homeContent.title, homeContent.description, '/') };
export default function Home() { return <>
<StructuredData data={homeStructuredData()} />
<section className="hero wrap">
<div className="hero-copy">
<div className="hero-tag">✦ Aapke roz ke paath ke liye</div>
<h1>{homeContent.heading}</h1>
<p className="hero-hindi">Chalisa aur Aarti, ek jagah.</p>
<p className="hero-description">{homeContent.intro}</p>
<div className="hero-actions">
<Link className="button" href="/#library">Apni Chalisa khojein ↗</Link>
<span className="small-note">Apni pasand ka paath chunein.</span>
</div>
<div className="hero-stats">
<span>
<b>10</b> Chalisa paath</span>
<i />
<span>
<b>{aartiCatalog.length}</b> Aartiyan</span>
<i />
<span>
<b>Hindi</b> mein poora paath</span>
</div>
</div>
<HeroScene />
</section>
<div className="belief-strip">
<span>✦ Jai Shri Ram</span>
<span>✦ Har Har Mahadev</span>
<span>✦ Ganpati Bappa Morya</span>
<span>✦ Jai Mata Di</span>
</div>
<Library />
<section className="wrap library aarti-preview"><div className="section-heading"><div><span className="eyebrow">Aarti Collection</span><h2>Aarti Lyrics in Hindi</h2><p className="muted">{aartiCatalog.length} Aarti • Naam ya pehli pankti se khojein</p></div><Link href="/aarti/">Sabhi Aarti dekhein →</Link></div><div className="aarti-grid">{['jay-ganesh-aarti', 'shree-hanuman-aarti', 'shiva-aarti', 'kunj-bihari-aarti', 'ambe-mata-aarti', 'jai-jagdish-aarti'].map(slug => aartiCatalog.find(a => a.slug === slug)!).map(a => <AartiCard key={a.slug} item={a} />)}</div></section>
<section className="wrap mindful" data-reveal>
<span aria-hidden="true">❋</span>
<div>
<span className="eyebrow">Mera Collection</span>
<h2>Roz padhne wali Chalisa save kar lein.</h2>
<p>Agli baar Mera Collection kholkar wahi paath padh sakte hain.</p>
</div>
<Link href="/#bookmarks">Mera Collection dekhein ↗</Link>
</section>
<section className="wrap collection-guide" aria-labelledby="collection-guide-heading">
<h2 id="collection-guide-heading">Chalisa kya hoti hai?</h2>
<p>Chalisa Devi-Devtaon ki stuti mein padha jaane wala paath hai. Is naam ka sambandh chaalis se hai. Dohe, soratha aur dohrav ko alag ginne par alag pustakon mein panktiyon ki ginti badal sakti hai.</p>
<p>Hanuman ji ki bhakti ke liye <Link href="/chalisa/hanuman-chalisa/">Hanuman Chalisa</Link>, Mahadev ki stuti ke liye <Link href="/chalisa/shiv-chalisa/">Shiv Chalisa</Link> ya Maa ki vandana ke liye <Link href="/chalisa/durga-chalisa/">Durga Chalisa</Link> padhein. Ganesh, Ram, Krishna, Saraswati, Lakshmi, Shani aur Vishnu Chalisa bhi collection mein hain.</p>
<h3>DevPaath par kya milta hai?</h3>
<p>Yahan 10 Chalisa aur 69 Aarti ke poore Hindi paath hain. Naam ya Devi-Devta se apna paath dhoondh sakte hain. Aartiyon ko unke shuruaati bol se bhi khoj sakte hain.</p>
<h3>Save kiye hue paath kahan milenge?</h3>
<p>Chalisa ke liye Mera Collection aur Aarti ke liye Meri Aartiyan kholein. Save kiye hue paath isi browser mein rehte hain. Iske liye account banane ki zaroorat nahi hai.</p>
</section>
<ContentNotice />
</>; }
