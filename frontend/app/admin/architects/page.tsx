import Link from "next/link";
import PreviewShell from "../../components/preview-shell";
import { designs } from "../../lib/designs";
export default function AdminArchitects() { const studios = [...new Map(designs.map((d) => [d.architectSlug, d])).values()]; return <PreviewShell eyebrow="ADMIN / ARCHITECTS" title="Studio profiles."><div className="simple-list">{studios.map((d) => <Link key={d.architectSlug} href={`/architects/${d.architectSlug}`}><span>Sample profile · {d.city}</span><strong>{d.architect}</strong><span>Preview ↗</span></Link>)}</div></PreviewShell>; }
