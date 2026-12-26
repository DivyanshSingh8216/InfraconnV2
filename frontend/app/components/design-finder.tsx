"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { designs } from "../lib/designs";
import DesignCard from "./design-card";

export default function DesignFinder() {
  const router = useRouter();
  const params = useSearchParams();
  const city = params.get("city") ?? "";
  const plot = params.get("plot") ?? "";
  const beds = params.get("beds") ?? "";
  const filtered = designs.filter((d) => (!city || d.city === city) && (!plot || d.plot === plot) && (!beds || d.bedrooms === Number(beds)));
  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    value ? next.set(key, value) : next.delete(key);
    router.replace(`/designs${next.size ? `?${next}` : ""}`, { scroll: false });
  }
  return <><section className="catalog-filter"><div className="finder-heading"><div className="finder-icon" aria-hidden="true"><span>⌕</span></div><div><span className="finder-kicker">START WITH THE LAND</span><strong>Find a plan that fits.</strong></div></div><div className="finder-controls"><label className="filter-field"><span>CITY</span><select value={city} onChange={(e) => update("city", e.target.value)}><option value="">All cities</option>{[...new Set(designs.map((d) => d.city))].map((x) => <option key={x}>{x}</option>)}</select></label><label className="filter-field"><span>YOUR PLOT</span><select value={plot} onChange={(e) => update("plot", e.target.value)}><option value="">Any plot size</option>{[...new Set(designs.map((d) => d.plot))].map((x) => <option key={x}>{x}</option>)}</select></label><label className="filter-field"><span>BEDROOMS</span><select value={beds} onChange={(e) => update("beds", e.target.value)}><option value="">Any bedrooms</option><option value="2">2 bedrooms</option><option value="3">3 bedrooms</option><option value="4">4 bedrooms</option></select></label><button className="finder-submit" type="button" onClick={() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" })}>Show designs <span aria-hidden="true">↘</span></button></div></section><section className="design-section catalog-results" id="results"><div className="section-topline"><span>THE DESIGN LIBRARY</span><span className="topline-rule" /><span>01 — BROWSE</span></div><div className="section-heading"><div><h2>Good plans for<br /><em>real Indian plots.</em></h2><p>Start with a place, a plot size, or the way you want your home to feel.</p></div><div className="city-note"><span className="city-dot" /> DESIGNED ACROSS INDIA<br /><strong>Pune · Jaipur · Kochi · Hyderabad</strong></div></div><div className="design-results-note"><span>{filtered.length} sample {filtered.length === 1 ? "design" : "designs"}</span><span>Illustrative listings · sample prices</span></div>{filtered.length ? <div className="design-grid">{filtered.map((d, i) => <DesignCard key={d.slug} design={d} index={i} />)}</div> : <div className="empty-results"><span>✳</span><strong>No sample design matches those filters yet.</strong><button onClick={() => router.replace("/designs")}>Clear filters</button></div>}</section></>;
}
