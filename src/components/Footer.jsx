import MountainMark from './MountainMark.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <MountainMark size={26} />
            <span className="name">
              Mountain Aura
              <span>ORGANIC</span>
            </span>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <p className="t">Products</p>
              <a href="#chilli">Red Chilli Powder</a>
              <a href="#shilajit">Premium Shilajit</a>
              <a href="#saffron">Pure Zafran</a>
              <a href="#dryfruits">Dry Fruits</a>
            </div>
            <div className="footer-col">
              <p className="t">Company</p>
              <a href="#origin">Our Origin</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-col">
              <p className="t">Order</p>
              <p>+966 59 621 9693</p>
              <p>0313 0288224</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Mountain Aura Organic. Pure by nature, trusted forever.</span>
          <span>Handpicked in Gilgit-Baltistan, Pakistan.</span>
        </div>
      </div>
    </footer>
  );
}
