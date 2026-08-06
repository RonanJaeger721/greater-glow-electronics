"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const products = [
  { name: "Fancy lights", detail: "Statement lighting for beautiful spaces", image: "/products/outdoor-wall-light.jpeg" },
  { name: "Wall lights", detail: "Indoor, outdoor & colour options", image: "/products/outdoor-wall-light.jpeg" },
  { name: "Panel lights", detail: "Warm, cool & multi-colour", image: "/products/ceiling-light.jpeg" },
  { name: "Neon lights", detail: "Flexible continuous lighting", image: "/products/neon-flex.jpeg" },
  { name: "Downlights", detail: "Modern fittings in four finishes", image: "/products/downlight-trims.jpeg" },
  { name: "LED strip lights", detail: "Ambient lighting for every space", image: "/products/led-strip.jpeg" },
  { name: "Sockets & switches", detail: "Clean, reliable electrical finishes", image: "/products/champagne-socket.jpeg" },
  { name: "Premium switches", detail: "Modern electrical finishes", image: "/products/champagne-socket.jpeg" },
];

const heroSlides = [
  { image: "/products/neon-flex.jpeg", label: "Neon flex", note: "Continuous warm light" },
  { image: "/products/outdoor-wall-light.jpeg", label: "Wall lighting", note: "Modern indoor & outdoor options" },
  { image: "/products/downlight-trims.jpeg", label: "Downlights", note: "Four premium finishes" },
  { image: "/products/champagne-socket.jpeg", label: "Sockets & switches", note: "Clean electrical details" },
];

export default function Home() {
  const [open, setOpen] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.target.classList.toggle("visible", entry.isIntersecting)),
      { threshold: 0.12 },
    );
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setSlide(current => (current + 1) % heroSlides.length), 8000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#home" aria-label="Greater Glow home">
          <Image src="/greater-glow-logo.jpeg" alt="Greater Glow Electronics logo" width={52} height={52} priority />
          <span><strong>Greater Glow</strong><small>Electronics</small></span>
        </a>
        <nav className={open ? "open" : ""}>
          <a href="#products" onClick={() => setOpen(false)}>Products</a>
          <a href="#about" onClick={() => setOpen(false)}>About us</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <a className="header-call" href="tel:+263775860943">077 586 0943</a>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open}><span /><span /></button>
      </header>

      <section className="hero-simple" id="home">
        <div className="hero-copy-simple">
          <p className="kicker hero-kicker">Lighting · Electrical · Solar · Hardware</p>
          <h1 className="assembled-title" aria-label="Everything you need to make it glow">
            <span style={{ "--word": 0 } as React.CSSProperties}>Everything</span>{" "}
            <span style={{ "--word": 1 } as React.CSSProperties}>you</span>{" "}
            <span style={{ "--word": 2 } as React.CSSProperties}>need</span><br />
            <span style={{ "--word": 3 } as React.CSSProperties}>to</span>{" "}
            <span style={{ "--word": 4 } as React.CSSProperties}>make</span>{" "}
            <span className="glow-word" style={{ "--word": 5 } as React.CSSProperties}>it glow.</span>
          </h1>
          <p className="hero-support">Quality lighting, electrical supplies, solar solutions and hardware—all available from our Harare store at unbeatable prices.</p>
          <div className="actions hero-actions-in">
            <a className="primary" href="https://wa.me/263775860943?text=Hello%20Greater%20Glow%2C%20I%27d%20like%20to%20make%20an%20enquiry." target="_blank" rel="noreferrer">Chat on WhatsApp <span>↗</span></a>
            <a className="secondary" href="#products">View products</a>
          </div>
          <div className="hero-notes hero-actions-in"><span>✓ Skilled team</span><span>✓ 2-year warranty</span><span>✓ Seamless orders</span></div>
        </div>
        <div className="hero-visual">
          <div className="carousel-glow" />
          <div className="hero-image-main">
            {heroSlides.map((item, index) => <Image className={index === slide ? "slide active" : "slide"} src={item.image} alt={item.label} fill priority={index === 0} sizes="(max-width: 760px) 90vw, 40vw" key={item.image} />)}
            <div className="image-shade" />
            <div className="slide-caption"><span>0{slide + 1}</span><div><strong>{heroSlides[slide].label}</strong><small>{heroSlides[slide].note}</small></div></div>
          </div>
          <div className="hero-logo-glass"><Image src="/greater-glow-logo.jpeg" alt="Greater Glow logo" width={72} height={72} /><span>Transform<br />your lighting</span></div>
          <div className="hero-badge"><strong>2</strong><span>year<br />warranty</span></div>
          <div className="carousel-dots" aria-label="Choose hero image">{heroSlides.map((item,index) => <button className={index === slide ? "active" : ""} onClick={() => setSlide(index)} aria-label={`Show ${item.label}`} key={item.label}><i /></button>)}</div>
        </div>
      </section>

      <section className="products" id="products">
        <div className="section-head" data-reveal>
          <div><p className="kicker">Our product range</p><h2>Find the right light.</h2></div>
          <p>From practical everyday fittings to statement lighting for beautiful homes and businesses.</p>
        </div>
        <div className="tile-grid">
          {products.map((product, index) => (
            <a className="product-tile" data-reveal href={`https://wa.me/263775860943?text=Hello%20Greater%20Glow%2C%20I%27m%20interested%20in%20${encodeURIComponent(product.name)}.`} target="_blank" rel="noreferrer" key={`${product.name}-${index}`}>
              <div className="tile-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 600px) 46vw, 24vw" /></div>
              <div className="tile-copy"><h3>{product.name}</h3><p>{product.detail}</p></div>
              <span className="tile-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="stock-guide">
        <div className="stock-intro" data-reveal>
          <p className="kicker">More than lighting</p>
          <h2>One stop for your<br />next installation.</h2>
          <p>Whether you are refreshing one room or sourcing materials for a complete project, our team can help you put the right products together.</p>
          <a href="https://wa.me/263775860943?text=Hello%20Greater%20Glow%2C%20please%20help%20me%20with%20a%20product%20list." target="_blank" rel="noreferrer">Send us your product list <span>↗</span></a>
        </div>
        <div className="stock-list">
          <div className="stock-row" data-reveal><span>01</span><div><h3>Decorative lighting</h3><p>Chandeliers, pendants, wall lights, panel lights, downlights, LED strips and neon lights.</p></div><b>For homes & businesses</b></div>
          <div className="stock-row" data-reveal><span>02</span><div><h3>Electrical supplies</h3><p>Sockets, switches, fittings and dependable electrical essentials for your installation.</p></div><b>Everyday essentials</b></div>
          <div className="stock-row" data-reveal><span>03</span><div><h3>Solar solutions</h3><p>Practical solar lighting solutions, including solar wall lights for outdoor spaces.</p></div><b>Reliable outdoor light</b></div>
          <div className="stock-row" data-reveal><span>04</span><div><h3>Hardware materials</h3><p>Useful hardware materials to help you complete the job without unnecessary extra stops.</p></div><b>Finish the project</b></div>
        </div>
      </section>

      <section className="order-section">
        <div className="order-heading" data-reveal><p className="kicker">Simple order fulfilment</p><h2>From enquiry<br />to collection.</h2></div>
        <div className="order-steps">
          <article data-reveal><span>01</span><h3>Tell us what you need</h3><p>Call, WhatsApp, or send your full product list. Photos and quantities help our team assist you quickly.</p></article>
          <article data-reveal><span>02</span><h3>Get helpful guidance</h3><p>Our skilled team helps you confirm suitable lighting, electrical, solar or hardware options.</p></article>
          <article data-reveal><span>03</span><h3>Complete your order</h3><p>Confirm your selection, then visit our Harare store for seamless order fulfilment.</p></article>
        </div>
        <div className="service-strip" data-reveal><div><strong>2 years</strong><span>Solid warranty</span></div><div><strong>One store</strong><span>Lighting to hardware</span></div><div><strong>Real help</strong><span>Skilled local team</span></div><div><strong>Great value</strong><span>Unbeatable prices</span></div></div>
      </section>

      <section className="about" id="about">
        <div className="about-logo" data-reveal><Image src="/greater-glow-logo.jpeg" alt="Greater Glow Transform Your Lighting logo" width={360} height={360} /></div>
        <div className="about-copy" data-reveal>
          <p className="kicker">Why Greater Glow</p>
          <h2>Good products.<br />Helpful people.<br />Better value.</h2>
          <p>For all your electrical needs, solar solutions, fancy lights and hardware materials, we are here to serve you with confidence. Our skilled team makes ordering easy and backs your purchase with a solid two-year warranty.</p>
          <div className="feature-row"><span><b>01</b>Unbeatable prices</span><span><b>02</b>Reliable service</span><span><b>03</b>Quality range</span></div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div data-reveal><p className="kicker">Visit or contact us</p><h2>Let us help you<br />find what you need.</h2></div>
        <div className="contact-card" data-reveal>
          <div><span>Find us</span><p>Harare St & Albion St<br />Harare, Zimbabwe</p></div>
          <div><span>Call us</span><a href="tel:+263775860943">077 586 0943</a></div>
          <a className="primary dark" href="https://wa.me/263775860943" target="_blank" rel="noreferrer">Open WhatsApp <span>↗</span></a>
        </div>
      </section>

      <footer><div className="logo"><Image src="/greater-glow-logo.jpeg" alt="Greater Glow logo" width={45} height={45} /><span><strong>Greater Glow</strong><small>Transform your lighting</small></span></div><p>© 2026 Greater Glow Electronics</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
