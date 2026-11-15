import type { Chalisa } from '@/data/chalisas';
import { chalisaPageContent } from '@/data/page-content';

export default function ReadingGuide({ item }: { item: Chalisa }) {
  const content = chalisaPageContent[item.slug];
  return <section className="reading-guide" aria-labelledby="reading-guide-heading">
    <h2 id="reading-guide-heading">{item.name} ke baare mein</h2>
    {content.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    <h3>{content.question}</h3>
    <p>{content.answer}</p>
    <p className="edition-note">Alag pustakon aur paramparaon mein kuchh shabdon, dohrav aur panktiyon mein fark mil sakta hai.</p>
  </section>;
}
