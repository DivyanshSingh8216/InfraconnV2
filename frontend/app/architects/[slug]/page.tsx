import Link from "next/link";
import { notFound } from "next/navigation";
import { designs } from "../../lib/designs";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import DesignCard from "../../components/design-card";
export function generateStaticParams() { return [...new Set(designs.map((d) => d.architectSlug))].map((slug) => ({ slug })); }
export default async function ArchitectProfile({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const work = designs.filter((d) => d.architectSlug === slug); if (!work.length) notFound(); const architect = work[0].architect; return <><SiteHeader /><main className="route-main"><Link className="back-link" href="/designs">← Design library</Link><div className="profile-heading"><div className="profile-monogram">{architect.slice(0, 1)}</div><div><div className="route-eyebrow">ARCHITECT / STUDIO · SAMPLE PROFILE</div><h1 className="route-title">{architect}</h1><p>Independent design practice · {work[0].city}, {work[0].state}</p></div></div><div className="preview-banner">Sample profile for the frontend preview. Credentials, contact details, and portfolio information need verified backend data.</div><h2 className="subsection-title">Designs in the library</h2><div className="design-grid profile-grid">{work.map((d, i) => <DesignCard key={d.slug} design={d} index={i} />)}</div></main><SiteFooter /></>; }
