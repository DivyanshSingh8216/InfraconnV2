import Link from "next/link";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";

export default function PreviewShell({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return <><SiteHeader /><main className="route-main"><div className="route-eyebrow">{eyebrow} <span>·</span> FRONTEND PREVIEW</div><h1 className="route-title">{title}</h1><p className="preview-banner">Preview screen · Sample content only. Sign-in, saved data, and transactions will connect when the backend is ready.</p>{children}<Link className="text-arrow" href="/designs">Back to design library <span aria-hidden="true">↗</span></Link></main><SiteFooter /></>;
}
