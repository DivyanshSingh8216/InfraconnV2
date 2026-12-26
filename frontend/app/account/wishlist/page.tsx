import Link from "next/link";
import PreviewShell from "../../components/preview-shell";
import { designs } from "../../lib/designs";
export default function WishlistPage() { return <PreviewShell eyebrow="CUSTOMER / SAVED DESIGNS" title="A place for your maybe."><p className="empty-panel">Saved designs will appear here once account sign-in and saved data are connected.</p><Link className="text-arrow" href={`/designs/${designs[0].slug}`}>Explore a sample design <span>↗</span></Link></PreviewShell>; }
