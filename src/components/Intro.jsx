import useReveal from '../hooks/useReveal.js';

export default function Intro() {
  const ref = useReveal();

  return (
    <section style={{ background: 'var(--parchment)', padding: '90px 0 40px' }}>
      <div
        className="container reveal"
        style={{ maxWidth: 780, textAlign: 'center', margin: '0 auto' }}
        ref={ref}
      >
        <p className="eyebrow" style={{ color: 'var(--ember)', marginBottom: 18 }}>
          The Mountain Aura Promise
        </p>
        <h2 style={{ fontSize: 'clamp(1.7rem,3.2vw,2.4rem)', fontWeight: 400, lineHeight: 1.3 }}>
          Four harvests, one range. Every jar and pouch we pack begins at a specific elevation in
          Gilgit-Baltistan — no additives, no preservatives, nothing artificial, ever.
        </h2>
      </div>
    </section>
  );
}
