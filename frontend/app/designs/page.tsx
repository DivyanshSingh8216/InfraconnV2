import { Suspense } from "react";
import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import DesignFinder from "../components/design-finder";

export const metadata: Metadata = { title: "Browse home designs — Infraconn", description: "Find illustrative architect-designed home plans by Indian city, plot size, and bedroom count." };
export default function DesignsPage() { return <><SiteHeader /><main><section className="catalog-hero"><div className="eyebrow"><span className="eyebrow-square" /> THE INDIAN HOME DESIGN LIBRARY</div><h1>Find a plan for<br /><em>your place.</em></h1><p>Browse homes shaped around Indian plots, local weather, and the way families live.</p></section><Suspense fallback={<div className="catalog-loading">Loading the design library…</div>}><DesignFinder /></Suspense></main><SiteFooter /></>; }
