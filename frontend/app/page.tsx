const designs = [
  {
    number: "01",
    name: "Courtyard House",
    location: "Pune, Maharashtra",
    details: "2,100 sq ft · 3 beds · 2 floors",
    price: "₹24,000",
    className: "courtyard",
    label: "WARM MINIMALISM",
  },
  {
    number: "02",
    name: "The Quiet Villa",
    location: "Bengaluru, Karnataka",
    details: "2,800 sq ft · 4 beds · 2 floors",
    price: "₹32,500",
    className: "villa",
    label: "CONTEMPORARY",
  },
  {
    number: "03",
    name: "Monsoon Home",
    location: "Kochi, Kerala",
    details: "1,750 sq ft · 3 beds · 1 floor",
    price: "₹18,000",
    className: "monsoon",
    label: "TROPICAL MODERN",
  },
];

function HouseIllustration({ variant }: { variant: string }) {
  return (
    <svg
      className={`house-illustration ${variant}`}
      viewBox="0 0 640 420"
      role="img"
      aria-label="Architectural illustration of a modern home"
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,.72)" />
          <stop offset="1" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      <circle cx="500" cy="86" r="52" fill={`url(#sky-${variant})`} />
      <path d="M0 334h640v86H0z" fill="rgba(52,70,55,.16)" />
      <path d="M126 194 315 72l201 122v153H126z" fill="rgba(250,246,234,.84)" />
      <path d="M92 204 315 58l222 146" fill="none" stroke="rgba(42,52,45,.78)" strokeWidth="7" />
      <path d="M170 215h156v132H170z" fill="rgba(120,151,137,.62)" />
      <path d="M352 215h108v74H352z" fill="rgba(77,105,95,.67)" />
      <path d="M352 303h108v44H352z" fill="rgba(184,133,90,.72)" />
      <path d="M247 215v132M170 280h156M406 215v74" stroke="rgba(250,246,234,.8)" strokeWidth="5" />
      <path d="M74 347h494" stroke="rgba(42,52,45,.56)" strokeWidth="5" />
      <path d="M94 347c18-30 37-37 57 0m356 0c20-44 42-50 64 0" fill="none" stroke="rgba(63,91,68,.65)" strokeWidth="8" strokeLinecap="round" />
      <path d="M101 344v-44m22 44v-54m405 57v-47m21 47v-59" stroke="rgba(63,91,68,.46)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>Thoughtful architecture, made easier to find</span>
        <a href="#discover">Explore the collection <span aria-hidden="true">↗</span></a>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Infraconn home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          infra<span>conn</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#discover">Discover</a>
          <a href="#how-it-works">How it works</a>
          <a href="#architects">For architects</a>
        </nav>
        <div className="header-actions">
          <a className="login-link" href="#sign-in">Log in</a>
          <a className="button button-dark button-small" href="#discover">Find your design <span aria-hidden="true">↗</span></a>
        </div>
        <button className="menu-button" aria-label="Open menu"><span /><span /></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span>DESIGN FOR THE WAY YOU LIVE</span><span className="eyebrow-line" /></div>
          <h1>A home begins<br />with <em>a feeling.</em></h1>
          <p className="hero-description">Find an architect-designed home that fits your plot, your budget, and the life you want to build.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#discover">Explore home designs <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true"><span>A</span><span>M</span><span>R</span><span>+</span></div>
            <p><strong>Made by architects.</strong><br />Chosen for real life.</p>
          </div>
        </div>

        <div className="hero-art" aria-label="Illustration of a home surrounded by a garden">
          <div className="art-topline"><span>DESIGN NO. 028</span><span>IN · 2025</span></div>
          <div className="hero-sun" />
          <div className="art-hill hill-back" />
          <div className="art-hill hill-front" />
          <div className="hero-building">
            <div className="building-roof" />
            <div className="building-top"><span /><span /></div>
            <div className="building-base"><span /><span /><span /></div>
            <div className="building-shadow" />
          </div>
          <div className="garden garden-left"><i /><i /><i /><i /></div>
          <div className="garden garden-right"><i /><i /><i /><i /><i /></div>
          <div className="art-caption"><span>01 / 08</span><span>Courtyard House · Pune</span><span>↗</span></div>
          <div className="hero-note"><span className="note-star">✳</span><span>Designed to<br />feel like home</span></div>
        </div>
        <div className="hero-index"><span>SCROLL TO EXPLORE</span><span className="index-rule" /><span>01 — 03</span></div>
      </section>

      <section className="search-strip" aria-label="Search for a home design">
        <div className="search-intro"><span className="search-icon" aria-hidden="true">⌕</span><span>Start with what matters to you</span></div>
        <a href="#discover"><span className="filter-label">PLOT SIZE</span><strong>Choose area <span>⌄</span></strong></a>
        <a href="#discover"><span className="filter-label">BUDGET</span><strong>Set a range <span>⌄</span></strong></a>
        <a href="#discover"><span className="filter-label">BEDROOMS</span><strong>Any <span>⌄</span></strong></a>
        <a className="search-submit" href="#discover" aria-label="Find matching designs">↗</a>
      </section>

      <section className="collection section-wrap" id="discover">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span>A LITTLE INSPIRATION</span><span className="eyebrow-line" /></div>
            <h2>Good design,<br /><em>within reach.</em></h2>
          </div>
          <div className="heading-aside"><p>Explore homes created by independent architects. See the details that matter before you choose the design that feels right.</p><a className="text-link" href="#all-designs">View all designs <span aria-hidden="true">↗</span></a></div>
        </div>

        <div className="design-grid">
          {designs.map((design) => (
            <article className="design-card" key={design.number}>
              <a className={`design-art ${design.className}`} href="#design-details" aria-label={`View ${design.name}`}>
                <span className="design-tag">{design.label}</span>
                <span className="design-number">{design.number}</span>
                <HouseIllustration variant={design.className} />
                <span className="card-arrow" aria-hidden="true">↗</span>
              </a>
              <div className="card-meta"><div><h3>{design.name}</h3><span>{design.location}</span></div><span className="card-price">from<br /><strong>{design.price}</strong></span></div>
              <div className="card-details"><span>{design.details}</span><span className="verified"><span aria-hidden="true">✳</span> Architect verified</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-art"><div className="blueprint-card"><div className="blueprint-top"><span>PLAN STUDY · 03</span><span>1:100</span></div><svg viewBox="0 0 430 320" role="img" aria-label="Abstract architectural floor plan preview"><path d="M49 45h330v230H49zM49 160h135v115m0-115h195M184 45v115m95 0v115m0-70h100M279 160v-75h100M89 45v75h95M49 205h80m150-45h100" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M49 160h135M184 45v115m95 0v115" stroke="currentColor" strokeWidth="5"/><path d="M68 62h94v81H68zm134 0h58v81h-58zm94 0h64v81h-64zM68 179h97v77H68zm230 0h64v77h-64z" fill="none" stroke="currentColor" strokeWidth="1" opacity=".5"/><circle cx="137" cy="101" r="19" fill="none" stroke="currentColor" opacity=".45"/><path d="M202 182q42 0 42 42m45-55q35 0 35 35" fill="none" stroke="currentColor" opacity=".45"/></svg><div className="blueprint-bottom"><span>COURTYARD HOUSE</span><span>ARCHITECT COPY</span></div></div><div className="how-stamp">Thoughtfully<br />considered <span>↗</span></div></div>
        <div className="how-copy" id="architects">
          <div className="eyebrow"><span>A BETTER WAY TO BEGIN</span><span className="eyebrow-line" /></div>
          <h2>Know what you’re<br />choosing <em>before</em><br /><em>you commit.</em></h2>
          <p>Each listing gives you a clear look at the home, the space it needs, and the architect behind it. The detailed plans stay protected until you choose to purchase.</p>
          <div className="how-steps"><div><span>01</span><p><strong>Find your fit</strong><br />Browse by area, budget, and the way you live.</p></div><div><span>02</span><p><strong>See the possibilities</strong><br />Explore previews and real project details.</p></div><div><span>03</span><p><strong>Make it yours</strong><br />Purchase the design and ask the architect to adapt it.</p></div></div>
          <a className="button button-outline" href="#discover">Find your starting point <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="architect-cta section-wrap">
        <div className="architect-mark" aria-hidden="true">A<span>✳</span></div>
        <div><span className="eyebrow-label">FOR THE PEOPLE WHO MAKE THE PLACES</span><h2>Your work deserves<br />the right audience.</h2></div>
        <p>Share your projects with people ready to build. Keep control of your design files and decide how your work is licensed.</p>
        <a className="button button-light" href="#architect-join">Join as an architect <span aria-hidden="true">↗</span></a>
      </section>

      <footer className="site-footer"><a className="wordmark footer-wordmark" href="#top"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>infra<span>conn</span></a><span>Good spaces start with good choices.</span><span>© 2025 Infraconn</span></footer>
    </main>
  );
}
