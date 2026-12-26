import Link from "next/link";
import PreviewShell from "../../components/preview-shell";
import { designs } from "../../lib/designs";
export default function AdminDesigns() { return <PreviewShell eyebrow="ADMIN / DESIGNS" title="Listing review queue."><div className="simple-list">{designs.map((d) => <Link key={d.slug} href={`/designs/${d.slug}`}><span>Sample · {d.city}</span><strong>{d.title}</strong><span>Preview ↗</span></Link>)}</div></PreviewShell>; }
