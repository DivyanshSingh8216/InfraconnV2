import Link from "next/link";
import PreviewShell from "../components/preview-shell";
export default function AccountPage() { return <PreviewShell eyebrow="CUSTOMER / ACCOUNT" title="Your home design space."><div className="dashboard-grid"><Link className="dashboard-tile" href="/account/wishlist"><span>01</span><strong>Saved designs</strong><small>Keep plans you want to revisit.</small>↗</Link><Link className="dashboard-tile" href="/account/purchases"><span>02</span><strong>Your purchases</strong><small>View licensed design packages.</small>↗</Link></div></PreviewShell>; }
