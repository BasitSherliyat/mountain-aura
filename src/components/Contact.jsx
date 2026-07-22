import useReveal from '../hooks/useReveal.js';

export default function Contact() {
  const ref = useReveal();

  return (
    <section className="contact" id="contact">
      <div className="container reveal" ref={ref}>
        <p className="eyebrow">Basecamp — Get In Touch</p>
        <h2>
          Ready when you are.
          <br />
          Order straight to your door.
        </h2>
        <p>
          Message us on WhatsApp with the product and pack size you&apos;d like — we&apos;ll
          confirm availability and delivery the same day.
        </p>
        <div className="contact-cards">
          <div className="contact-card">
            <p className="eyebrow">International Orders</p>
            <p className="num">+966 59 621 9693</p>
            <a className="btn btn-gold" href="https://wa.me/966596219693" target="_blank" rel="noopener noreferrer">
              Message on WhatsApp
            </a>
          </div>
          <div className="contact-card">
            <p className="eyebrow">Pakistan Orders</p>
            <p className="num">0313&nbsp;0288224</p>
            <a className="btn btn-gold" href="https://wa.me/923130288224" target="_blank" rel="noopener noreferrer">
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
