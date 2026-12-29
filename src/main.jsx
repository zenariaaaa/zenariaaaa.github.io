import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../style.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    const header = document.querySelector(".main-header");
    const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 50);
    const closeMenuOnResize = () => {
      if (window.innerWidth > 1040) setMenuOpen(false);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader);
    window.addEventListener("resize", closeMenuOnResize);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

    const scrollToSection = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      window.scrollTo({ top: target.offsetTop - 82, behavior: "smooth" });
    };
    document.addEventListener("click", scrollToSection);

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", closeMenuOnResize);
      document.removeEventListener("click", scrollToSection);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  async function sendInquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setFormMessage({ type: "", text: "" });
    const invalid = [...form.querySelectorAll("[required]")].find((field) => !field.value.trim());
    if (invalid) {
      setFormMessage({ type: "error", text: "Please fill out all required fields." });
      invalid.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await response.json();
      if (response.status === 200) {
        setFormMessage({ type: "success", text: "Message sent successfully." });
        form.reset();
      } else {
        setFormMessage({ type: "error", text: data.message || "Something went wrong." });
      }
    } catch {
      setFormMessage({ type: "error", text: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <header className="main-header">
        <div className="container">
          <a className="logo" href="#home" aria-label="Cherlyn A. Angcap home">
            <span className="logo-mark">C</span><span className="logo-text">Cherlyn A. Angcap</span>
          </a>
          <button className={`hamburger-icon${menuOpen ? " is-open" : ""}`} type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-controls="slideMenu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`} aria-hidden="true"></i>
          </button>
          <nav className={`slide-menu${menuOpen ? " is-open" : ""}`} id="slideMenu" aria-label="Mobile navigation">
            <ul>
              <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
              <li><a href="#work" onClick={() => setMenuOpen(false)}>Work</a></li>
              <li><a href="#achievements" onClick={() => setMenuOpen(false)}>Achievements</a></li>
              <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
              <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>
          </nav>
          {menuOpen && <button className="menu-backdrop" type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}></button>}
          <nav className="main-nav" aria-label="Main navigation">
            <ul>
              <li><a href="#work">Work</a></li><li><a href="#achievements">Achievements</a></li><li><a href="#services">Services</a></li><li><a href="#about">About</a></li>
              <li><a href="gallery.html">Gallery</a></li><li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <div className="social-icons" aria-label="Social links">
            <a href="https://www.tiktok.com/@its_zenaria_?_r=1&_t=ZS-93gmOvS03xS" target="_blank" rel="noreferrer" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
            <a href="https://www.instagram.com/zen_arria?gwpx=b3ljY3huaGNzNXQz" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </header>

      <main>
        <section className="home" id="home">
          <div className="home-content reveal">
            <p className="eyebrow">Digital Artist &amp; Illustrator</p>
            <h1>Character art with expressive detail and a clean portfolio finish.</h1>
            <p className="hero-copy">I create <strong>anime, chibi, semi-realistic, and graphic design</strong> artwork for original characters, profile art, and personal projects. Each piece is shaped around personality, mood, and clear visual storytelling. <strong>I also make custom stickers.</strong></p>
            <div className="hero-actions"><a href="#work" className="cta-button">View Work</a><a href="#contact" className="cta-button cta-button-secondary">Get in Touch</a><a href="cv/Angcap%20Curriculum%20Vitae.pdf" className="cta-button cta-button-secondary" download>Download CV</a></div>
            <div className="hero-stats" aria-label="Portfolio highlights"><div><strong>4</strong><span>Core styles</span></div><div><strong>53+</strong><span>Gallery pieces</span></div><div><strong>100%</strong><span>Original artwork</span></div></div>
          </div>
          <div className="hero-showcase reveal">
            <img className="hero-main-art hero-profile" src="img/profile.webp" alt="Cherlyn A. Angcap profile portrait" fetchPriority="high" decoding="async" />
            <div className="hero-card hero-card-top"><span>Profile</span><strong>Digital Artist</strong></div>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading reveal"><p className="section-kicker">Selected Work</p><h2>Artwork Showcase</h2><a href="gallery.html" className="text-link">Open full gallery <i className="fas fa-arrow-right"></i></a></div>
          <div className="work-grid">
            <article className="work-card large reveal"><img src="img/semi_realistic_anime/ROYALTY_20250509011601.webp" alt="Semi-realistic anime artwork" loading="lazy" decoding="async" /><div className="work-info"><span>Semi Realistic</span><h3>Rendered Character Art</h3></div></article>
            <article className="work-card reveal"><img src="img/anime/Untitled532_20250619125732.webp" alt="Anime character artwork" loading="lazy" decoding="async" /><div className="work-info"><span>Anime</span><h3>Expressive Portrait</h3></div></article>
            <article className="work-card reveal"><img src="img/chibi/Untitled480.webp" alt="Chibi character artwork" loading="lazy" decoding="async" /><div className="work-info"><span>Chibi</span><h3>Stylized Character</h3></div></article>
          </div>
        </section>

        <section className="achievements-section" id="achievements">
          <div className="section-heading centered reveal"><p className="section-kicker">Achievements</p><h2>Creative work worth celebrating</h2><p>Selected moments and recognitions from my visual arts journey.</p></div>
          <div className="achievement-grid">
            <article className="achievement-card reveal"><img src="img/achievements/53768889-65a3-4203-9cd1-784a3920ce14.webp" alt="Champion award presentation for a fire safety artwork" loading="lazy" decoding="async" /><div className="achievement-info"><span>Champion</span><h3>Fire Safety Poster Artwork</h3><p>Recognized for an original fire safety illustration.</p></div></article>
            <article className="achievement-card reveal"><img src="img/achievements/777853b4-072c-4606-8898-aa07e063b71a.webp" alt="Visual arts competition recognition poster" loading="lazy" decoding="async" /><div className="achievement-info"><span>3rd Place</span><h3>Competition Recognition</h3><p>Champion and third-place awards across multiple visual arts categories.</p></div></article>
            <article className="achievement-card reveal"><img src="img/achievements/e3328b3d-e83a-411c-91bc-deae1766a551.webp" alt="Award recipients holding medals at a visual arts event" loading="lazy" decoding="async" /><div className="achievement-info"><span>Champion</span><h3>2024 Intrams</h3><p>Celebrating the dedication behind every finished piece.</p></div></article>
            <article className="achievement-card reveal"><img src="img/achievements/bae0539d-f732-41ae-8a3f-6f721300b5d3.webp" alt="Champion anti-hazing poster artwork by Cherlyn Angcap" loading="lazy" decoding="async" /><div className="achievement-info"><span>Champion</span><h3>Anti-Hazing Poster Artwork</h3><p>Recognized as a winning visual arts entry for its message of safety and protection.</p></div></article>
            <article className="achievement-card reveal"><img src="img/achievements/1ed2c2d5-9ae7-49f9-9c2a-e1eaa81884b9.webp" alt="Cherlyn Angcap with an original artwork at a visual arts ceremony" loading="lazy" decoding="async" /><div className="achievement-info"><span>Champion</span><h3>Visual Arts Ceremony</h3><p>A celebration of an original artwork and the people behind its presentation.</p></div></article>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading centered reveal"><p className="section-kicker">Services</p><h2>Illustration support for character-focused projects</h2><p>Flexible options for personal art, profile visuals, and original character presentation.</p></div>
          <div className="service-grid">
            <article className="service-card reveal"><i className="fas fa-user-pen"></i><h3>Character Portraits</h3><p>Polished bust and halfbody artwork designed around expression, palette, and personality.</p></article>
            <article className="service-card reveal"><i className="fas fa-palette"></i><h3>Style Exploration</h3><p>Anime, chibi, and semi-realistic directions with room to match the tone of your idea.</p></article>
            <article className="service-card reveal"><i className="fas fa-layer-group"></i><h3>Character Add-ons</h3><p>Props, pets, simple backgrounds, and extra character details for a more complete piece.</p></article>
          </div>
        </section>

        <section id="about" className="about">
          <div className="about-layout"><div className="about-image reveal"><img src="img/about.webp" alt="Cherlyn A. Angcap artwork portrait" loading="lazy" decoding="async" /></div>
            <div className="about-copy reveal"><p className="section-kicker">About Cherlyn</p><h2>Growing a distinctive illustration voice through character work.</h2>
              <p>I am a digital artist focused on expressive character illustration and graphic design. My work moves between anime, chibi, semi-realistic, and graphic design styles while keeping the focus on emotion, silhouette, and a clear finished presentation.</p>
              <p>I enjoy building artwork from a client's character idea into something personal, readable, and portfolio-ready.</p>
              <div className="about-tags" aria-label="Art specialties"><span>Anime</span><span>Chibi</span><span>Semi-realistic</span><span>Graphic design</span><span>Character design</span></div>
            </div>
          </div>
        </section>

        <section className="process-section"><div className="section-heading centered reveal"><p className="section-kicker">Process</p><h2>A clear path from idea to finished artwork</h2></div>
          <div className="process-grid"><article className="process-step reveal"><span>01</span><h3>Brief</h3><p>Share character references, style direction, mood, and the purpose of the artwork.</p></article>
            <article className="process-step reveal"><span>02</span><h3>Sketch</h3><p>The composition and expression are shaped first so the piece has a strong foundation.</p></article>
            <article className="process-step reveal"><span>03</span><h3>Finish</h3><p>Color, rendering, and final polish bring the artwork into a clean deliverable state.</p></article>
          </div>
        </section>

        <section id="contact" className="contact"><div className="contact-layout">
          <div className="contact-copy reveal"><p className="section-kicker">Contact</p><h2>Let’s work together</h2><p>Have an opportunity, project, or collaboration in mind? Send me a message and I’ll get back to you soon.</p>
            <div className="contact-details"><a href="mailto:cherlynangcap541@gmail.com"><i className="fas fa-envelope"></i>cherlynangcap541@gmail.com</a></div>
          </div>
          <div className="contact-form reveal"><form onSubmit={sendInquiry}>
            <input type="hidden" name="access_key" value="929dcce5-471a-4eb7-855e-bde0e72ce762" />
            <input
  type="hidden"
  name="subject"
  value="New Portfolio Inquiry"
/>
            <div className="form-group"><label htmlFor="name">Name</label><input id="name" type="text" name="name" placeholder="Your name" required data-validate="Please enter your name" /></div>
            <div className="form-group"><label htmlFor="email">Email</label><input id="email" type="email" name="email" placeholder="your@email.com" required data-validate="Please enter a valid email" /></div>
            <div className="form-group"><label htmlFor="message">Message</label><textarea id="message" name="message" placeholder="Tell me about your opportunity, project, or collaboration idea." required data-validate="Please write your message"></textarea></div>
            <input type="checkbox" name="botcheck" className="hidden" />
            <button type="submit" disabled={submitting}>Get in Touch</button>
            <div className={`loading-spinner${submitting ? " show" : ""}`} aria-hidden="true"><i className="fas fa-spinner fa-spin"></i></div>
            <div id="result" className={formMessage.type} role="status" aria-live="polite">{formMessage.text}</div>
          </form></div>
        </div></section>
      </main>

      <footer><div className="footer-content"><a className="footer-logo" href="#home">Cherlyn <span>A. Angcap</span></a>
        <p>Digital artist and illustrator creating expressive character artwork.</p>
        <div className="copyright"><p>&copy; 2026 Cherlyn A. Angcap. All rights reserved.</p></div>
      </div></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
