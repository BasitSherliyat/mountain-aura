import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import RidgeNav from './components/RidgeNav.jsx';
import Intro from './components/Intro.jsx';
import ProductSection from './components/ProductSection.jsx';
import Origin from './components/Origin.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <RidgeNav />
      <Intro />

      <ProductSection
        id="chilli"
        accent="ember"
        eyebrow="Elevation 2,150m — Chilli Fields"
        title="Red Chilli"
        titleEm="Powder"
        lead="Made from the finest quality red chillies, carefully ground to lock in heat, colour and flavour — adding perfect spice and vibrant colour to every dish."
        chips={['Curries', 'BBQ', 'Soups', 'Marinades', 'Pickles']}
        specs={[
          { label: '100% Pure & Organic', value: 'Zero artificial colours' },
          { label: 'Hygienic Production', value: 'No preservatives added' },
          { label: 'Rich Aroma & Flavour', value: 'Trusted by chefs' },
          { label: 'Net Weight', value: '100g resealable pouch' }
        ]}
        ctaStyle={{ background: 'var(--ember)', color: 'var(--white)' }}
        image={{ src: '/images/1.jpeg', alt: 'Mountain Aura Organic Red Chilli Powder packaging, front and back' }}
        statTag={{ big: '100g', small: 'Product of Pakistan' }}
      />

      <ProductSection
        id="shilajit"
        accent=""
        reverse
        eyebrow="Elevation 4,800m — Shilajit Rock"
        title="Premium"
        titleEm="Shilajit"
        lead="Resin-formed over centuries within the high rock of Gilgit-Baltistan, traditionally sourced and lab tested — nature's strongest gift for a stronger you."
        chips={['Boosts Energy', 'Improves Strength', 'Enhances Stamina', 'Supports Immunity']}
        specs={[
          { label: '100% Pure Himalayan', value: 'Gilgit-Baltistan origin' },
          { label: 'Lab Tested', value: 'Organic & natural' },
          { label: 'No Additives', value: 'No preservatives' },
          { label: 'Available In', value: '10g · 20g · 30g' }
        ]}
        images={[
          { src: '/images/2.jpeg', alt: 'Mountain Aura Organic Premium Shilajit jar and box' },
          { src: '/images/3.jpeg', alt: 'Premium Shilajit lifestyle with strength benefits' }
        ]}
      />

      <ProductSection
        id="saffron"
        accent=""
        eyebrow="Elevation 3,600m — Saffron Terraces"
        title="Pure Zafran"
        titleEm="Saffron"
        lead="Handpicked, thread by thread, from the finest crocus flowers of Gilgit-Baltistan. Long, thick, deep red strands with rich aroma and a vibrant golden hue."
        chips={['Biryanis', 'Desserts', 'Sweets', 'Milk & Tea', 'Beverages']}
        specs={[
          { label: 'Grade A Quality', value: 'Long, thick strands' },
          { label: 'Handpicked', value: 'With care, by hand' },
          { label: 'No Additives', value: 'No preservatives' },
          { label: 'Available In', value: '0.5g · 1g · 2g · 3g · 4g · 5g' }
        ]}
        ctaStyle={{ background: '#c98fd6', color: '#1c0d20' }}
        images={[
          { src: '/images/5.jpeg', alt: 'Mountain Aura Organic Saffron jar on purple backdrop' },
          { src: '/images/6.jpeg', alt: 'Mountain Aura Organic Saffron jar on black backdrop' }
        ]}
        // extraImage="/images/zafaran1.png"
        //extraImageAlt="Mountain Aura Organic Zafran saffron pouch with pack sizes"
      />

      <ProductSection
        id="dryfruits"
        accent="forest"
        reverse
        eyebrow="Elevation 2,900m — Orchard Slopes"
        title="100% Pure"
        titleEm="Dry Fruits"
        lead="Almonds, walnuts, cashews and raisins handpicked with care from the finest orchards of Gilgit-Baltistan — rich in nutrients, naturally good."
        chips={['Daily Snacking', 'Festivals', 'Gifting', 'Baking', 'Smoothies']}
        specs={[
          { label: 'Rich in Nutrients', value: 'Protein, fibre, healthy fats' },
          { label: 'Boosts Energy', value: 'Keeps you active' },
          { label: 'Supports Health', value: 'Heart, brain & immunity' },
          { label: 'Available In', value: '250g · 500g · 1kg · 2-packs' }
        ]}
        ctaStyle={{ background: '#3c5a41', color: 'var(--white)' }}
        image={{ src: '/images/DryFruits.png', alt: 'Mountain Aura Organic Dry Fruits pouches, four colour variants' }}
      />

      <Origin />
      <Contact />
      <Footer />
    </>
  );
}
