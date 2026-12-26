"use client";

import Image from "next/image";
import { useState } from "react";

const designs = [
  { title: "Aangan House", city: "Pune", state: "Maharashtra", type: "Courtyard home", plot: "30 × 40 ft", area: "1,850 sq ft", bedrooms: 3, price: "₹24,000", image: "/images/hero-pune.webp", alt: "Pune courtyard home with terracotta jaali and a shaded verandah", tag: "COURTYARD · SHADE" },
  { title: "Jharokha Courtyard", city: "Jaipur", state: "Rajasthan", type: "Compact urban home", plot: "25 × 45 ft", area: "1,650 sq ft", bedrooms: 3, price: "₹19,500", image: "/images/courtyard-jaipur.webp", alt: "Compact Jaipur home with sandstone details and a shaded inner courtyard", tag: "COMPACT · INNER COURT" },
  { title: "Rainwood House", city: "Kochi", state: "Kerala", type: "Monsoon-ready home", plot: "40 × 60 ft", area: "2,300 sq ft", bedrooms: 4, price: "₹28,000", image: "/images/monsoon-kochi.webp", alt: "Kerala home with a sloping terracotta roof, deep eaves, and a garden", tag: "MONSOON · VERANDAH" },
  { title: "Terrace Courtyard", city: "Hyderabad", state: "Telangana", type: "Family home", plot: "30 × 50 ft", area: "2,050 sq ft", bedrooms: 3, price: "₹22,000", image: "/images/urban-hyderabad.webp", alt: "Contemporary Hyderabad family home with a brick jaali and a shaded car porch", tag: "FAMILY · CROSS-VENTILATION" },
];

type Design = (typeof designs)[number];

function DesignCard({ design, index }: { design: Design; index: number }) {
  return (
    <article className="design-card">
      <a className="design-image" href="#purchase-flow" aria-label={`See the ${design.title} design package`}>
        <Image src={design.image} alt={design.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1050px) 45vw, 25vw" />
        <span className="design-image-tag">{design.tag}</span>
        <span className="design-index">0{index + 1}</span>
        <span className="design-image-arrow" aria-hidden="true">↗</span>
      </a>
      <div className="design-title-row"><div><span className="design-place">{design.city} <i>·</i> {design.state}</span><h3>{design.title}</h3></div><span className="design-type">{design.type}</span></div>
      <div className="design-specs"><span>{design.plot} plot</span><span>{design.bedrooms} bedrooms</span><span>{design.area}</span></div>
      <div className="design-price-row"><span><small>DESIGN PACKAGE</small><strong>{design.price}</strong></span><span className="package-note">Drawings &amp; license details on listing</span></div>
    </article>
  );
}

export default function DesignFinder() {
  const [city, setCity] = useState("All cities");
  const [plot, setPlot] = useState("Any plot size");
  const [bedrooms, setBedrooms] = useState("Any bedrooms");
  const filtered = designs.filter((design) =>
    (city === "All cities" || design.city === city) &&
    (plot === "Any plot size" || design.plot === plot) &&
    (bedrooms === "Any bedrooms" || design.bedrooms === Number(bedrooms))
  );

  return (
    <>
      <section className="finder-wrap" id="find">
        <div className="finder-heading"><div className="finder-icon" aria-hidden="true"><span>⌕</span></div><div><span className="finder-kicker">START WITH THE LAND</span><strong>What are you building on?</strong></div></div>
        <div className="finder-controls">
          <label className="filter-field"><span>CITY</span><select value={city} onChange={(event) => setCity(event.target.value)}><option>All cities</option><option>Pune</option><option>Jaipur</option><option>Kochi</option><option>Hyderabad</option></select></label>
          <label className="filter-field"><span>YOUR PLOT</span><select value={plot} onChange={(event) => setPlot(event.target.value)}><option>Any plot size</option>{designs.map((design) => <option key={design.plot}>{design.plot}</option>)}</select></label>
          <label className="filter-field"><span>BEDROOMS</span><select value={bedrooms} onChange={(event) => setBedrooms(event.target.value)}><option>Any bedrooms</option><option value="2">2 bedrooms</option><option value="3">3 bedrooms</option><option value="4">4 bedrooms</option></select></label>
          <a className="finder-submit" href="#designs">Show designs <span aria-hidden="true">↘</span></a>
        </div>
      </section>

      <section className="design-section" id="designs">
        <div className="section-topline"><span>THE DESIGN LIBRARY</span><span className="topline-rule" /><span>01 — BROWSE</span></div>
        <div className="section-heading">
          <div><h2>Good plans for<br /><em>real Indian plots.</em></h2><p>Start with a place, a plot size, or the way you want your home to feel.</p></div>
          <div className="city-note"><span className="city-dot" /><span>DESIGNED ACROSS INDIA</span><br /><strong>Pune · Jaipur · Kochi · Hyderabad</strong></div>
        </div>
        <div className="design-results-note"><span>{filtered.length} sample {filtered.length === 1 ? "design" : "designs"}</span><span>Illustrative listings · sample prices</span></div>
        {filtered.length > 0 ? <div className="design-grid">{filtered.map((design, index) => <DesignCard key={design.title} design={design} index={index} />)}</div> : <div className="empty-results"><span>✳</span><strong>No sample design matches those filters yet.</strong><button type="button" onClick={() => { setCity("All cities"); setPlot("Any plot size"); setBedrooms("Any bedrooms"); }}>Clear filters</button></div>}
      </section>
    </>
  );
}
