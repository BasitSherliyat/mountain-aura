export default function Hero() {
  return (
    <div id="top" className="hero">
      <img
        src="/images/bannerHero.png"
        alt="Mountain Aura Organic products from the peaks of Gilgit-Baltistan"
        className="hero-bg"
      />
      <div className="hero-content">
        <p className="eyebrow">Gilgit-Baltistan · Pakistan</p>
        <h1>
          Pure by nature,
          <br />
          <em>trusted</em> forever.
        </h1>
        <p>
          Shilajit, saffron, red chilli and dry fruits — harvested by hand across the pristine
          valleys of Gilgit-Baltistan and brought to your table exactly as the mountains made
          them.
        </p>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn-gold">
            Order on WhatsApp
          </a>
          <a href="#chilli" className="btn btn-outline">
            Explore the Range
          </a>
        </div>
      </div>
      <div className="scroll-cue">
        <span>Descend</span>
        <span className="line"></span>
      </div>
    </div>
  );
}
