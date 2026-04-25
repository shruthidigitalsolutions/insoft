import { useEffect } from 'react';
import './style.css';
import ContactForm from './components/ContactForm';
import logo from './assets/logo.svg';

function App() {
  useEffect(() => {
    const handleScroll = () => {
      document.documentElement.style.setProperty('--scroll', `${window.scrollY}px`);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img src={logo} alt="InSoft Solutions logo" className="logo" />
          <div>
            <h1>InSoft Solutions</h1>
            <p>simply amazing</p>
          </div>
        </div>

        <nav className="site-nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section parallax-section">
          <div className="parallax-layer layer--hero"></div>
          <div className="hero-copy">
            <span className="eyebrow">Digital innovation with style</span>
            <h2>Modern web solutions crafted to help your business grow.</h2>
            <p>
              InSoft Solutions creates memorable digital products with strong brand systems, fast
              performance, and conversion-focused interactions.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href="#contact">
                Start Your Project
              </a>
              <a className="btn-secondary" href="#services">
                Explore Services
              </a>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-top">
              <p>Trusted by startups & growing teams for web, mobile, and brand work.</p>
            </div>
            <div className="hero-stat-grid">
              <div>
                <strong>12+</strong>
                <span>Years experience</span>
              </div>
              <div>
                <strong>50+</strong>
                <span>Projects launched</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Support-ready service</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about-section parallax-section">
          <div className="parallax-layer layer--about"></div>
          <div className="section-heading">
            <span>About us</span>
            <h2>We design digital experiences that feel effortless.</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                InSoft Solutions blends thoughtful UX, clean UI, and modern engineering to produce
                websites and apps that look polished and perform reliably.
              </p>
              <p>
                From discovery through launch, we focus on clarity, speed, and meaningful business
                outcomes.
              </p>
            </div>
            <div className="about-highlights">
              <div>
                <strong>Our mission</strong>
                <p>Create digital products that help brands stand out and scale with confidence.</p>
              </div>
              <div>
                <strong>Our approach</strong>
                <p>Fast iterations, smooth communication, and results-driven design.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="services-section parallax-section">
          <div className="parallax-layer layer--services"></div>
          <div className="section-heading">
            <span>Services</span>
            <h2>What we offer</h2>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <h3>Website Design</h3>
              <p>Beautiful digital storefronts built with modern layouts, strong branding, and fast page speeds.</p>
            </article>
            <article className="service-card">
              <h3>Web Application Development</h3>
              <p>Robust React frontends paired with scalable Node.js APIs for next-level product experiences.</p>
            </article>
            <article className="service-card">
              <h3>API & Backend Services</h3>
              <p>RESTful services, content workflows, and database integrations that keep your app connected.</p>
            </article>
            <article className="service-card">
              <h3>Brand & UI Systems</h3>
              <p>High-contrast color systems, typography, and components that make your brand feel premium.</p>
            </article>
          </div>
        </section>

        <section id="work" className="work-section parallax-section">
          <div className="parallax-layer layer--work"></div>
          <div className="section-heading">
            <span>How we work</span>
            <h2>From concept to launch</h2>
          </div>
          <div className="work-grid">
            <div className="work-step">
              <strong>01</strong>
              <h4>Discover</h4>
              <p>We listen to your goals, audience, and priorities to define a clear project path.</p>
            </div>
            <div className="work-step">
              <strong>02</strong>
              <h4>Design</h4>
              <p>We craft layouts, branding, and interactions that make digital experiences feel intuitive.</p>
            </div>
            <div className="work-step">
              <strong>03</strong>
              <h4>Build</h4>
              <p>We develop fast frontend and backend systems focused on reliability and performance.</p>
            </div>
            <div className="work-step">
              <strong>04</strong>
              <h4>Launch</h4>
              <p>We deploy, test, and support your product so it enters the market polished and ready.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-copy">
            <span>Contact</span>
            <h2>Ready to build something great?</h2>
            <p>Share your project details and we’ll connect you with the right digital strategy.</p>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <p>InSoft Solutions</p>
          <small>Modern web products, brand-ready interfaces, and ongoing support.</small>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
