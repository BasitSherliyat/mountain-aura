import useReveal from '../hooks/useReveal.js';

const BADGES = [
  {
    title: '100% Pure Himalayan',
    sub: 'Sourced at altitude, unaltered',
    path: 'M3 20L9 8L13 15L16 10L21 20H3Z'
  },
  {
    title: 'Lab Tested',
    sub: 'Verified for purity',
    path: 'M9 3h6M10 3v6l-5.5 9.5A2 2 0 006.2 21h11.6a2 2 0 001.7-2.5L14 9V3'
  },
  {
    title: 'Gilgit-Baltistan Origin',
    sub: 'Traceable to source',
    path: 'M12 21s7-6.5 7-11a7 7 0 10-14 0c0 4.5 7 11 7 11z',
    circle: true
  },
  {
    title: 'Organic & Natural',
    sub: 'No additives, ever',
    path: 'M5 21c8-1 13-6 14-15C11 7 6 12 5 21z'
  }
];

export default function Origin() {
  const ref = useReveal();

  return (
    <section className="origin" id="origin">
      <img
        src="/images/9.jpeg"
        alt="Mountain Aura Organic products pictured against Gilgit-Baltistan mountains"
        className="origin-bg"
      />
      <div className="container reveal" ref={ref}>
        <p className="eyebrow">Our Origin</p>
        <h2>
          Pure from the peaks of <em>Gilgit-Baltistan.</em>
        </h2>
        <p>
          Sourced from the pristine mountains of northern Pakistan, every Mountain Aura product
          is delivered to your doorstep exactly as nature made it — organic, authentic, and
          traditionally sourced.
        </p>
        <div className="badge-grid">
          {BADGES.map((badge) => (
            <div className="badge-cell" key={badge.title}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                {badge.circle && <circle cx="12" cy="10" r="3" />}
                <path d={badge.path} strokeLinejoin="round" />
              </svg>
              <div className="t">{badge.title}</div>
              <div className="s">{badge.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
