const PEAKS = [
  { href: '#chilli', elev: '2,150m', name: 'Chilli Fields' },
  { href: '#shilajit', elev: '4,800m', name: 'Shilajit Rock' },
  { href: '#saffron', elev: '3,600m', name: 'Saffron Terraces' },
  { href: '#dryfruits', elev: '2,900m', name: 'Orchard Slopes' }
];

export default function RidgeNav() {
  return (
    <div className="ridge-section">
      <div className="ridge-wrap">
        <svg viewBox="0 0 1240 90" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <polygon
            points="0,90 0,52 90,10 180,46 300,4 420,50 560,18 680,58 800,22 920,54 1040,12 1140,44 1240,20 1240,90"
            fill="#0d1c14"
          />
          <polyline
            points="0,52 90,10 180,46 300,4 420,50 560,18 680,58 800,22 920,54 1040,12 1140,44 1240,20"
            fill="none"
            stroke="#b8923f"
            strokeWidth="1.4"
            opacity="0.55"
          />
        </svg>
      </div>
      <div className="ridge-labels">
        <div className="ridge-grid">
          {PEAKS.map((peak) => (
            <a key={peak.href} href={peak.href} className="peak-marker">
              <span className="elev">{peak.elev}</span>
              <span className="pname">{peak.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
