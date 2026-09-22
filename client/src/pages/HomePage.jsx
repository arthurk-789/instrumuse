import { useEffect, useRef } from 'react';

function ArrowIcon({ diagonal = false }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{diagonal ? <path d="M5 19 19 5M8 5h11v11" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}</svg>;
}

function SectionLabel({ children, light = false, pulse = false }) {
  return <div className={`section-label${light ? ' section-label--light' : ''}`}><span className={`section-label__dot${pulse ? ' section-label__dot--pulse' : ''}`} aria-hidden="true" /><span>{children}</span></div>;
}

function FeatureIcon({ name }) {
  const paths = {
    compass: <><circle cx="12" cy="12" r="8" /><path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z" /></>,
    sliders: <><path d="M4 7h9m4 0h3M4 17h3m4 0h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
    spark: <><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Zm7 14 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">{paths[name]}</svg>;
}

const steps = [
  { number: '01', title: 'Tell us what matters', description: 'Your music taste, your space, your budget, and the time you actually have.' },
  { number: '02', title: 'See your best fits', description: 'Get a short list of instruments with clear reasons and honest tradeoffs.' },
  { number: '03', title: 'Play your first notes', description: 'Move from a good match to a small, practical first step you can take today.' },
];

const stories = [
  { quote: 'I love music, but I have a small apartment and no idea where to begin.', label: 'The space-conscious starter', detail: 'A quieter path into playing' },
  { quote: 'I thought I needed hours every day. Turns out, I needed a place to start.', label: 'The busy beginner', detail: 'A first step that fits real life' },
  { quote: 'I wanted to choose something I would still be excited to pick up next month.', label: 'The curious explorer', detail: 'A choice made with confidence' },
];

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
          <a className="brand" href="#top" aria-label="InstruMuse home"><span className="brand__mark" aria-hidden="true"><i /><i /><i /></span><span>Instru<span className="brand__accent">Muse</span></span></a>
          <nav className="site-nav" aria-label="Main navigation"><a href="#why-it-fits">Why InstruMuse</a><a href="#how-it-works">How it works</a><a href="#the-first-step">The first step</a></nav>
          <a className="header-link" href="#how-it-works">Get started <ArrowIcon /></a>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__glow" aria-hidden="true" />
          <div className="home-container hero__grid">
            <div className="hero__copy" data-reveal>
              <SectionLabel pulse>A better beginning in music</SectionLabel>
              <h1 id="hero-title">The right instrument can change everything.</h1>
              <p className="hero__description">Find an instrument that fits your taste, your life, and the kind of musician you want to become. Start with clarity. Keep going with confidence.</p>
              <div className="hero__actions"><a className="button button--primary" href="#how-it-works">Find your starting point <ArrowIcon /></a><a className="button button--secondary" href="#why-it-fits">Explore the approach</a></div>
              <div className="hero__note"><span className="hero__note-line" />Made for the musically curious.</div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-art__canvas">
                <div className="hero-art__ring hero-art__ring--outer" /><div className="hero-art__ring hero-art__ring--inner" />
                <div className="hero-art__disc"><span /><span /><span /></div><div className="hero-art__orbit hero-art__orbit--one" /><div className="hero-art__orbit hero-art__orbit--two" />
                <div className="hero-art__dots"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="hero-art__corner" />
                <div className="floating-card floating-card--match"><span className="floating-card__eyebrow">YOUR MATCH / 01</span><div className="floating-card__match-row"><span className="floating-card__icon">♩</span><strong>Keyboard</strong></div><span className="floating-card__divider" /><span className="floating-card__reason"><span>✓</span> Fits your space and schedule</span><span className="floating-card__reason"><span>✓</span> Great for the sounds you love</span></div>
                <div className="floating-card floating-card--taste"><span className="floating-card__small-dot" />YOUR SOUND <strong>Warm + expressive</strong></div>
                <div className="floating-card floating-card--time"><span>↗</span><strong>15 min</strong><small>to begin</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="fit-strip" aria-labelledby="fit-strip-title">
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
              <article className="feature-card feature-card--featured" data-reveal><div className="feature-card__icon"><FeatureIcon name="compass" /></div><div className="feature-card__content"><span className="feature-card__kicker">A recommendation with reasons</span><h3>Know why it fits.</h3><p>See a thoughtful shortlist that explains what might work for you, where the tradeoffs are, and what to explore next.</p></div><div className="match-preview" aria-hidden="true"><div className="match-preview__top"><span>YOUR MATCHES</span><span>01 / 03</span></div><div className="match-preview__instrument"><span className="match-preview__symbol">♫</span><div><strong>Keyboard</strong><small>Expressive · adaptable · beginner-friendly</small></div><span className="match-preview__arrow">↗</span></div><div className="match-preview__bar"><span /></div><div className="match-preview__tags"><span>Apartment friendly</span><span>Flexible budget</span></div></div></article>
              <article className="feature-card" data-reveal><div className="feature-card__icon"><FeatureIcon name="sliders" /></div><h3>Made for real life.</h3><p>Noise, space, cost, portability, and practice time all deserve a place in the conversation.</p><span className="feature-card__index">01 / PRACTICAL FIT</span></article>
              <article className="feature-card" data-reveal><div className="feature-card__icon"><FeatureIcon name="spark" /></div><h3>Built for day one.</h3><p>A good recommendation is just the beginning. We help you see the first small step toward actually playing.</p><span className="feature-card__index">02 / REAL MOMENTUM</span></article>
            </div>
          </div>
        </section>

        <section className="section process" id="how-it-works" aria-labelledby="process-title">
          <div className="home-container"><div className="section-intro section-intro--center" data-reveal><SectionLabel pulse>How it works</SectionLabel><h2 id="process-title">From “maybe music” to making music.</h2><p>Three simple steps. One more confident beginning.</p></div>
            <div className="process__timeline">{steps.map((step, index) => <article className="process-step" key={step.number} data-reveal><div className="process-step__top"><span className="process-step__number">{step.number}</span>{index < steps.length - 1 && <span className="process-step__connector" aria-hidden="true"><ArrowIcon /></span>}</div><h3>{step.title}</h3><p>{step.description}</p></article>)}</div>
          </div>
        </section>

        <section className="section momentum" id="the-first-step" aria-labelledby="momentum-title">
          <div className="home-container momentum__grid"><div className="momentum__copy" data-reveal><SectionLabel>Beyond the recommendation</SectionLabel><h2 id="momentum-title">The best choice is the one you keep playing.</h2><p>Discovering your instrument should lead somewhere. A clear first step turns curiosity into a habit, one small win at a time.</p><div className="momentum__points"><div><span>01</span><p>Understand what makes an instrument a fit.</p></div><div><span>02</span><p>Start with a realistic first session.</p></div><div><span>03</span><p>Build confidence through small progress.</p></div></div><a className="text-link" href="#plans-title">Explore ways to begin <ArrowIcon /></a></div>
            <div className="momentum-visual" data-reveal role="img" aria-label="Illustration of a first week plan: get to know your instrument, make your first sound, and find a little rhythm"><div className="momentum-visual__glow" aria-hidden="true" /><div className="practice-card"><div className="practice-card__heading"><span>YOUR FIRST WEEK</span><span className="practice-card__status"><i /> IN MOTION</span></div><h3>Small steps. Real music.</h3><div className="practice-card__progress"><span /></div><div className="practice-card__row"><span className="practice-card__check">✓</span><div><strong>Get to know your instrument</strong><small>Day 01 · A simple introduction</small></div></div><div className="practice-card__row"><span className="practice-card__check">✓</span><div><strong>Make your first sound</strong><small>Day 02 · Your first notes</small></div></div><div className="practice-card__row practice-card__row--next"><span className="practice-card__next">03</span><div><strong>Find a little rhythm</strong><small>Up next · 15 minutes</small></div><span className="practice-card__play">▶</span></div></div><div className="momentum-visual__badge" aria-hidden="true"><span>↗</span> ONE NOTE AT A TIME</div></div>
          </div>
        </section>

        <section className="section stories" aria-labelledby="stories-title">
          <div className="home-container"><div className="section-intro section-intro--center" data-reveal><SectionLabel>Every beginning is different</SectionLabel><h2 id="stories-title">There’s no single right way to start.</h2><p>A few of the real-life questions a better starting point can help answer.</p></div><div className="stories__grid">{stories.map((story, index) => <article className={`story-card${index === 1 ? ' story-card--featured' : ''}`} key={story.label} data-reveal><span className="story-card__quote" aria-hidden="true">“</span><blockquote>{story.quote}</blockquote><div className="story-card__footer"><span className="story-card__avatar" aria-hidden="true">{index + 1}</span><div><strong>{story.label}</strong><span>{story.detail}</span></div></div></article>)}</div></div>
        </section>

        <section className="section plans" aria-labelledby="plans-title">
          <div className="home-container"><div className="section-intro section-intro--center" data-reveal><SectionLabel>Ways to begin</SectionLabel><h2 id="plans-title">Start where you are. Keep going.</h2><p>See how discovery can grow into guided progress.</p></div><div className="plans__grid"><article className="plan-card" data-reveal><div className="plan-card__top"><span className="plan-card__icon">◎</span><span className="plan-card__eyebrow">EXPLORE</span></div><h3>Find your fit</h3><p>Get a clearer picture of the instruments that suit your life.</p><div className="plan-card__price">Free <span>to explore</span></div><ul><li>Consider what matters to you</li><li>Explore possible matches</li><li>Understand the reasons behind them</li></ul><a className="button button--secondary plan-card__button" href="#how-it-works">Explore your options <ArrowIcon /></a></article><div className="plan-card-frame" data-reveal><article className="plan-card plan-card--featured"><div className="plan-card__top"><span className="plan-card__icon">✦</span><span className="plan-card__eyebrow">GUIDED START</span></div><h3>Make your first notes</h3><p>Turn a thoughtful recommendation into a beginning that lasts.</p><div className="plan-card__price">Coming soon</div><ul><li>A practical starting path</li><li>Small, achievable practice steps</li><li>Guidance beyond the first choice</li></ul><a className="button button--primary plan-card__button" href="#the-first-step">See the first step <ArrowIcon /></a></article></div></div></div>
        </section>

      </main>

      <footer className="site-footer"><div className="home-container site-footer__inner"><a className="brand brand--footer" href="#top" aria-label="InstruMuse home"><span className="brand__mark" aria-hidden="true"><i /><i /><i /></span><span>Instru<span className="brand__accent">Muse</span></span></a><p>Discover your sound. Begin your journey.</p><a href="#top">Back to top ↑</a></div></footer>
    </div>
  );
}

export default HomePage;
