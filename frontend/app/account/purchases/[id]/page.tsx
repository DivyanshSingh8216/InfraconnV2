import Link from "next/link";
import PreviewShell from "../../../components/preview-shell";
export default async function PurchaseDetail({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <PreviewShell eyebrow="CUSTOMER / PACKAGE" title={`Package ${id}.`}><p className="empty-panel">Purchase details and downloadable files require a verified customer session and backend authorization.</p><Link className="text-arrow" href="/account/purchases">All purchases <span>↗</span></Link></PreviewShell>; }
