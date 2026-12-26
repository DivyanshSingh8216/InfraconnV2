import Image from "next/image";
import { Suspense } from "react";
import DesignFinder from "./components/design-finder";

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Infraconn home">
      <Image src="/infraconn-mark.svg" alt="" width={42} height={42} priority />
      <span className="brand-name">infraconn<span className="brand-period">.</span></span>
      <span className="brand-caption">INDIA · HOME DESIGN LIBRARY</span>
    </a>
  );
}

export const metadata = {
  title: "Infraconn — Indian home designs, made for your plot",
  description: "Explore architect-designed home plans shaped for Indian plots, climates, and the way families live.",
};

export default function Home() {
  return (
    <main id="top">
      <div className="top-note">
        <span className="top-note-mark" aria-hidden="true">✳</span>
        <span>Thoughtful homes start with the place you have.</span>
        <a href="#designs">Explore the design library <span aria-hidden="true">↗</span></a>
      </div>

      <header className="site-header">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <a href="/designs">Find a design</a>
          <a href="#approach">Our approach</a>
          <a href="/architect">For architects</a>
        </nav>
        <a className="header-cta" href="/sign-in">Sign in <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-square" /> DESIGN THAT STARTS WITH YOUR SITE</div>
          <h1>A home plan<br />that feels <em>like yours.</em></h1>
          <p className="hero-lede">Architect-designed homes for the plot you already own — shaped around Indian light, weather, budgets, and everyday life.</p>
          <div className="hero-buttons">
            <a className="button button-primary" href="#designs">Find your home design <span aria-hidden="true">↗</span></a>
            <a className="button button-quiet" href="#approach">See how it works <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-note-line"><span className="note-sun" aria-hidden="true">✳</span><span>नक़्शे से घर तक</span><i /> <span>From plan to place</span></div>
        </div>

        <div className="hero-scene">
          <Image className="hero-image" src="/images/hero-pune.webp" alt="Contemporary Pune home with a shaded verandah and terracotta jaali screen" fill priority sizes="(max-width: 760px) 100vw, 54vw" />
          <div className="hero-photo-shade" />
          <div className="scene-index"><span>FIELD NOTE</span><span>01 / 04</span></div>
          <div className="hero-house-label">
            <span className="label-kicker">A SAMPLE DESIGN</span>
            <strong>Aangan House</strong>
            <span>Pune · 30 × 40 ft plot</span>
            <span className="label-arrow" aria-hidden="true">↗</span>
          </div>
          <div className="hero-stamp"><span>BUILT AROUND</span><strong>the<br />courtyard</strong><i>✳</i></div>
        </div>
        <div className="hero-edge-note">SPACE · SHADE · SENSE OF HOME</div>
      </section>

      <Suspense fallback={<div className="catalog-loading">Loading the design library…</div>}><DesignFinder /></Suspense>

      <section className="place-section" id="approach">
        <div className="place-image-wrap"><Image src="/images/monsoon-kochi.webp" alt="A Kerala home designed for shade and monsoon rain" fill sizes="(max-width: 760px) 100vw, 48vw" /><span className="image-note">01 · RAIN-READY LIVING</span></div>
        <div className="place-copy">
          <div className="eyebrow"><span className="eyebrow-square" /> PLACE IS PART OF THE PLAN</div>
          <h2>Built for more<br />than a <em>pretty picture.</em></h2>
          <p>A good plan thinks about where the sun lands, how the rain moves, and what a family needs every day. Browse homes with the details that help you make a confident choice.</p>
          <div className="place-points">
            <div><span className="point-number">01</span><p><strong>Made for the plot</strong><br />See site dimensions and built-up area upfront.</p></div>
            <div><span className="point-number">02</span><p><strong>Shaped by the climate</strong><br />Find courtyards, shade, airflow, and rain-smart details.</p></div>
            <div><span className="point-number">03</span><p><strong>Clear about the package</strong><br />Know exactly what drawings and files you’ll receive.</p></div>
          </div>
          <a className="text-arrow" href="#designs">Explore homes by place <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="purchase-section" id="purchase-flow">
        <div className="purchase-intro"><div className="section-topline"><span>NO GUESSWORK</span><span className="topline-rule" /><span>02 — KNOW BEFORE YOU BUY</span></div><h2>See the idea.<br /><em>Unlock the details.</em></h2><p>Every design page makes the next step clear. Preview the home first; purchase the licensed design package when you’re ready.</p></div>
        <div className="purchase-card preview-card"><span className="step-label">BEFORE YOU PURCHASE <b>01</b></span><div className="plan-art" aria-hidden="true"><div className="plan-room room-a" /><div className="plan-room room-b" /><div className="plan-room room-c" /><div className="plan-core" /><span className="plan-dimension dim-top">30'-0"</span><span className="plan-dimension dim-left">40'-0"</span></div><h3>Explore the design</h3><p>Preview images, plot fit, key specifications, architect profile, and package price.</p><span className="card-availability">PUBLIC PREVIEW</span></div>
        <div className="purchase-connector" aria-hidden="true">→</div>
        <div className="purchase-card detail-card"><span className="step-label">AFTER YOUR PURCHASE <b>02</b></span><div className="file-stack" aria-hidden="true"><div className="file-sheet sheet-back"><span>SECTION A–A</span><i /></div><div className="file-sheet sheet-front"><div className="sheet-lines"><i /><i /><i /><i /></div><span>FLOOR PLAN</span><div className="sheet-plan"><i /><i /><i /><i /></div></div><div className="file-seal">IC</div></div><h3>Get the full package</h3><p>Access the detailed drawings and files included in the package license.</p><span className="card-availability unlock">PURCHASED ACCESS</span></div>
      </section>

      <section className="architect-section" id="architects">
        <div className="architect-pattern" aria-hidden="true" />
        <div className="architect-icon"><span>↗</span></div>
        <div className="architect-copy"><span className="architect-kicker">FOR ARCHITECTS &amp; STUDIOS</span><h2>Your work has a place<br />on the map.</h2><p>Share designs with people looking for a home like yours. Keep your original files protected, set your package terms, and stay credited for your work.</p></div>
        <a className="button button-paper" href="mailto:hello@infraconn.in?subject=Architect%20listing">List a design <span aria-hidden="true">↗</span></a>
      </section>

      <footer className="site-footer"><Brand /><span className="footer-line">Design with place in mind. Build with people in mind.</span><span className="footer-copy">© Infraconn · Made for India</span></footer>
    </main>
  );
}
