import Link from "next/link";
import PreviewShell from "../../components/preview-shell";
export default function PurchasesPage() { return <PreviewShell eyebrow="CUSTOMER / PURCHASES" title="Your design packages."><p className="empty-panel">No purchases to show in this preview. Checkout and protected file access will appear after backend integration.</p><Link className="text-arrow" href="/designs">Browse the library <span>↗</span></Link></PreviewShell>; }
