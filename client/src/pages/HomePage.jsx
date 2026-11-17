import { useEffect, useRef } from 'react';
import ArrowIcon from '../components/ArrowIcon';
import AccountLink from '../components/AccountLink';
import Brand from '../components/Brand';
import FeatureCard from '../components/FeatureCard';
import PlanCard from '../components/PlanCard';
import MoreMenu from '../components/MoreMenu';
import SectionLabel from '../components/SectionLabel';
import HeroIllustration from '../components/illustrations/HeroIllustration';

function HomePage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const elements = page.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    elements.forEach((element) => observer.observe(element));
    page.classList.add('motion-ready');
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page" ref={pageRef}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="home-container site-header__inner">
          <Brand href="#top" />
          <nav className="site-nav" aria-label="Main navigation"><a href="#fit-factors">What matters</a><a href="#why-it-fits">Why InstruMuse</a></nav>
          <div className="site-header__actions">
            <a className="header-link" href="#start-discovery">Explore</a>
            <MoreMenu />
            <AccountLink />
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__glow" aria-hidden="true" />
          <div className="home-container hero__grid">
            <div className="hero__copy" data-reveal>
              <SectionLabel pulse>A better beginning in music</SectionLabel>
              <h1 id="hero-title">The right instrument can change everything.</h1>
              <p className="hero__description">Find an instrument that fits your taste, your goals, and your everyday life.</p>
              <div className="hero__actions"><a className="button button--primary" href="#start-discovery">Explore your fit <ArrowIcon /></a></div>
              <div className="hero__note"><span className="hero__note-line" />Made for the musically curious.</div>
            </div>
            <HeroIllustration />
          </div>
        </section>

        <section className="fit-strip" id="fit-factors" aria-labelledby="fit-strip-title">
          <div className="fit-strip__texture" aria-hidden="true" /><div className="fit-strip__glow" aria-hidden="true" />
          <div className="home-container fit-strip__inner">
            <div className="fit-strip__intro" data-reveal><SectionLabel light>The things that matter</SectionLabel><h2 id="fit-strip-title">A match for more than your playlist.</h2></div>
            <div className="fit-strip__grid" data-reveal>
              <div className="fit-strip__item"><span>01</span><strong>Your sound</strong><p>The music that moves you.</p></div>
              <div className="fit-strip__item"><span>02</span><strong>Your space</strong><p>Room to practice, in every sense.</p></div>
              <div className="fit-strip__item"><span>03</span><strong>Your budget</strong><p>A starting point you can afford.</p></div>
              <div className="fit-strip__item"><span>04</span><strong>Your rhythm</strong><p>Practice that fits your days.</p></div>
            </div>
          </div>
        </section>

        <section className="section features" id="why-it-fits" aria-labelledby="features-title">
          <div className="home-container">
            <div className="section-intro" data-reveal><SectionLabel>Why InstruMuse</SectionLabel><h2 id="features-title">A little clarity can change everything.</h2><p>Choosing an instrument should feel exciting, not like a decision you have to make alone.</p></div>
            <div className="feature-grid">
              <FeatureCard icon="compass" title="Know why it fits." description="Understand the reasons behind each match and the tradeoffs worth considering." index="01 / CLEAR REASONS" />
              <FeatureCard icon="sliders" title="Made for real life." description="Noise, space, cost, portability, and practice time all deserve a place in the conversation." index="02 / PRACTICAL FIT" />
              <FeatureCard icon="spark" title="Built for day one." description="A good recommendation should make the first step toward playing feel possible." index="03 / REAL MOMENTUM" />
            </div>
          </div>
        </section>

        <section className="section plans" aria-labelledby="plans-title">
          <div className="home-container">
            <div className="section-intro section-intro--center" data-reveal><SectionLabel>Your starting point</SectionLabel><h2 id="plans-title">Ready to explore your fit?</h2><p>Take a few minutes to share what matters to you.</p></div>
            <div className="plans__grid">
              <PlanCard featured icon="✦" eyebrow="DISCOVERY QUIZ" title="Find your starting point" description="A short, guided way to explore your music, goals, and everyday needs." benefits={['Choose the music you love', 'Consider space, budget, and lifestyle', 'Clarify what you want from playing']} href="/discovery" action="Get Started" actionId="start-discovery" />
            </div>
          </div>
        </section>

      </main>

      <footer className="site-footer"><div className="home-container site-footer__inner"><Brand footer href="#top" /><p>Discover your sound. Begin your journey.</p><a href="#top">Back to top</a></div></footer>
    </div>
  );
}

export default HomePage;
