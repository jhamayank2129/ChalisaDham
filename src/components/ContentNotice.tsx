import { chalisas } from '@/data/chalisas';
import aartiCatalog from '@/data/aarti-catalog.json';
export default function ContentNotice() { const published = chalisas.filter(c => c.status === 'verified').length; const pending = chalisas.length - published; return <section className="wrap notice">
<b>Puja aur roz ke paath ke liye</b>
<p>{published} Chalisa aur {aartiCatalog.length} Aartiyan, poore Hindi paath ke saath.{pending > 0 && ' ' + pending + ' ' + "aur paath ka review jaari hai."}</p>
</section>; }
