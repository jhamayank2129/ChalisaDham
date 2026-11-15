import Link from 'next/link';
export default function NotFound() { return <section className="wrap not-found">
<span>✧ 404</span>
<h1>Yeh page nahi mila.</h1>
<p>Chalisa ya Aarti dhoondhne ke liye home page par jaayein.</p>
<Link className="button" href="/">Home par lautein →</Link>
</section>; }
