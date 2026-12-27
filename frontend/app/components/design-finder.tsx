"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { designs } from "../lib/designs";
import DesignCard from "./design-card";

export default function DesignFinder() {
  const router = useRouter();
  const params = useSearchParams();
  const plot = params.get("plot") ?? "";
  const beds = params.get("beds") ?? "";
  const kitchen = params.get("kitchen") ?? "";
  const baths = params.get("baths") ?? "";
  const floors = params.get("floors") ?? "";
  const filtered = designs.filter((d) => (!plot || d.plot === plot) && (!beds || d.bedrooms === Number(beds)) && (!kitchen || d.kitchen === kitchen) && (!baths || d.bathrooms === Number(baths)) && (!floors || d.floors === Number(floors)));
  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    value ? next.set(key, value) : next.delete(key);
    router.replace(`/designs${next.size ? `?${next}` : ""}`, { scroll: false });
  }
  return <><section className="catalog-filter"><div className="finder-heading"><div className="finder-icon" aria-hidden="true"><span>⌕</span></div><div><span className="finder-kicker">YOUR HOME REQUIREMENTS</span><strong>Find a plan that fits.</strong></div></div><div className="finder-controls"><label className="filter-field"><span>PLOT SIZE</span><select value={plot} onChange={(e) => update("plot", e.target.value)}><option value="">Any plot size</option>{[...new Set(designs.map((d) => d.plot))].map((x) => <option key={x}>{x}</option>)}</select></label><label className="filter-field"><span>BEDROOMS</span><select value={beds} onChange={(e) => update("beds", e.target.value)}><option value="">Any bedrooms</option><option value="3">3 bedrooms</option><option value="4">4 bedrooms</option></select></label><label className="filter-field"><span>KITCHEN</span><select value={kitchen} onChange={(e) => update("kitchen", e.target.value)}><option value="">Any style</option><option>Open</option><option>Semi-open</option><option>Closed</option></select></label><label className="filter-field"><span>BATHROOMS</span><select value={baths} onChange={(e) => update("baths", e.target.value)}><option value="">Any count</option><option value="2">2 bathrooms</option><option value="3">3 bathrooms</option><option value="4">4 bathrooms</option></select></label><label className="filter-field"><span>FLOORS</span><select value={floors} onChange={(e) => update("floors", e.target.value)}><option value="">Any floors</option><option value="1">Single floor</option><option value="2">Two floors</option></select></label><button className="finder-submit" type="button" onClick={() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" })}>Show designs <span aria-hidden="true">↘</span></button></div></section><section className="design-section catalog-results" id="results"><div className="section-topline"><span>THE DESIGN LIBRARY</span><span className="topline-rule" /><span>01 — BROWSE</span></div><div className="section-heading"><div><h2>Good plans for<br /><em>real Indian plots.</em></h2><p>Choose the spaces and details your household needs.</p></div><div className="city-note"><span className="city-dot" /> DESIGNED ACROSS INDIA<br /><strong>Pune · Jaipur · Kochi · Hyderabad</strong></div></div><div className="design-results-note"><span>{filtered.length} sample {filtered.length === 1 ? "design" : "designs"}</span><span>Illustrative listings · sample prices</span></div>{filtered.length ? <div className="design-grid">{filtered.map((d, i) => <DesignCard key={d.slug} design={d} index={i} />)}</div> : <div className="empty-results"><span>✳</span><strong>No sample design matches those filters yet.</strong><button onClick={() => router.replace("/designs")}>Clear filters</button></div>}</section></>;
}
