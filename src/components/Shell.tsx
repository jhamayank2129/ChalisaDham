'use client';
import Link from 'next/link';
import { useState } from 'react';
export function Header() {
    const [open, setOpen] = useState(false);
    return <header className="header">
<div className="wrap nav">
    <Link href="/" className="brand">
<span className="brand-icon">❋</span>
<span>Dev<span className="saffron">Paath</span>
<small>Chalisa aur Aarti</small>
</span>
</Link>
    <nav id="main-nav" className={open ? 'open' : ''} aria-label="Main navigation">
      {[
            ['/#library', "Chalisa"],
            ['/aarti/', "Aarti"],
            ['/#categories', "Devi-Devta"],
            ['/#bookmarks', "\u2661 Mera Collection"],
            ['/#about', "DevPaath ke baare mein"]
        ].map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <div className="nav-actions">
<button type="button" className="menu" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>☰ <span className="sr-only">Menu</span>
</button>
</div>
  </div>
</header>;
}
export function Footer() {
    return <footer id="about">
<div className="wrap footer-grid">
<div>
    <Link href="/" className="brand">❋ DevPaath</Link>
    <p>Ghar ki puja aur roz ke paath ke liye<br />Chalisa aur Aarti ka sangrah.</p>
  </div>
<div>
<h2>Yahan padhein</h2>
<p>
<Link href="/#library">Chalisa Collection</Link>
</p>
<p><Link href="/aarti/">Aarti Collection</Link></p>
<p>
<Link href="/#bookmarks">Mera Collection</Link>
</p>
</div>
    <div>
<h2>Paath ke baare mein</h2>
<p>Paath ke shabd aur kram chune hue srot ke mutabik rakhe gaye hain. Alag pustakon aur paramparaon mein kuchh antar mil sakta hai.</p>
</div>
  </div>
<div className="wrap footer-bottom">
<span>© {new Date().getFullYear()} DevPaath</span>
<span>Chalisa aur Aarti ka Hindi paath</span>
</div>
</footer>;
}
