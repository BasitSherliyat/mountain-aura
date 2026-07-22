import { useEffect, useState } from 'react';
import MountainMark from './MountainMark.jsx';

const LINKS = [
  { href: '#chilli', label: 'Chilli' },
  { href: '#shilajit', label: 'Shilajit' },
  { href: '#saffron', label: 'Saffron' },
  { href: '#dryfruits', label: 'Dry Fruits' },
  { href: '#origin', label: 'Our Origin' }
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-nav${scrolled ? ' scrolled' : ''}`}>
      <a href="#top" className="brand-mark">
        
        {/* <span className="name">
          Mountain Aura
          <span>ORGANIC</span>
        </span> */}
        <img src="/images/logo2.png" alt="Mountain Aura Organic logo" className="logo w-80 h-auto" />
      </a>

      <button
        className="nav-toggle"
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`links${open ? ' open' : ''}`}>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href="#contact" className="nav-cta btn btn-outline" onClick={() => setOpen(false)}>
          Order Now
        </a>
      </nav>
    </header>
  );
}
