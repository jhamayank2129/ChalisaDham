import type { Aarti } from '@/data/aartis';
import catalog from '@/data/aarti-catalog.json';
import { absoluteUrl, socialMetadata } from '@/lib/seo';

export const aartiCollectionHeading = 'Aarti Lyrics in Hindi';
export const aartiCollectionDescription = catalog.length + ' Aarti ke poore Hindi lyrics padhein. Jai Ganesh Deva, Om Jai Jagdish Hare, Jai Ambe Gauri aur anya Aartiyan naam ya shuruaat ke bol se dhoondhein.';
export const aartiHeading = (item: Pick<Aarti, 'name'>) => item.name + ' Lyrics in Hindi';
export const aartiDescription = (item: Pick<Aarti, 'name' | 'deityName'>) => item.name + ' ke Hindi lyrics. ' + item.deityName + ' ki is Aarti ka poora paath shuru se aakhri pankti tak yahan padhein.';
export function aartiSocialMetadata(item?: Aarti) {
  const imageDeities = ['ganesh', 'hanuman', 'krishna', 'ram', 'shiv', 'vishnu', 'durga', 'lakshmi', 'saraswati', 'shani'];
  return socialMetadata((item ? aartiHeading(item) : aartiCollectionHeading) + ' | DevPaath', item ? aartiDescription(item) : aartiCollectionDescription,
    item ? '/aarti/' + item.slug + '/' : '/aarti/', item && imageDeities.includes(item.deity) ? item.deity : 'devotional-parchment');
}
export function aartiStructuredData(item?: Aarti) {
  const url = absoluteUrl(item ? '/aarti/' + item.slug + '/' : '/aarti/');
  const breadcrumb = [{ '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
    { '@type': 'ListItem', position: 2, name: 'Aarti Collection', item: absoluteUrl('/aarti/') }];
  if (item) breadcrumb.push({ '@type': 'ListItem', position: 3, name: item.name, item: url });
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': item ? 'WebPage' : 'CollectionPage', '@id': url + '#webpage', url,
      name: item ? aartiHeading(item) : aartiCollectionHeading, description: item ? aartiDescription(item) : aartiCollectionDescription,
      inLanguage: 'hi-Latn', isPartOf: { '@id': absoluteUrl('/#website') }, breadcrumb: { '@id': url + '#breadcrumb' },
      mainEntity: { '@id': url + (item ? '#aarti-paath' : '#aarti-collection') } },
    item ? { '@type': 'CreativeWork', '@id': url + '#aarti-paath', name: item.name, alternateName: item.hindi, inLanguage: 'hi', url: url + '#aarti-paath' }
      : { '@type': 'ItemList', '@id': url + '#aarti-collection', name: 'Aarti Collection', numberOfItems: catalog.length,
          itemListElement: catalog.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.name, url: absoluteUrl('/aarti/' + a.slug + '/') })) },
    { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: breadcrumb }
  ] };
}
