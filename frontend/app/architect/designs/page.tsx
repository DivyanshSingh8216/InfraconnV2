import Link from "next/link";
import PreviewShell from "../../components/preview-shell";
import { designs } from "../../lib/designs";
export default function ArchitectDesigns() { return <PreviewShell eyebrow="ARCHITECT / DESIGNS" title="Designs you have listed."><p className="preview-banner">Sample studio view; these listings are shared demonstration content, not linked to an architect account.</p><div className="simple-list">{designs.map((d) => <Link key={d.slug} href={`/designs/${d.slug}`}><span>{d.city} · {d.plot}</span><strong>{d.title}</strong><span>{d.price} ↗</span></Link>)}</div></PreviewShell>; }
