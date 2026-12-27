import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return <><div className="top-note"><span className="top-note-mark" aria-hidden="true">✳</span><span>Thoughtful homes start with the place you have.</span><Link href="/designs">Explore the design library <span aria-hidden="true">↗</span></Link></div><header className="site-header"><Link className="brand" href="/" aria-label="Infraconn home"><Image src="/infraconn-mark.svg" alt="" width={42} height={42} priority /><span className="brand-name">infraconn<span className="brand-period">.</span></span><span className="brand-caption">INDIA · HOME DESIGN LIBRARY</span></Link><nav className="main-nav" aria-label="Main navigation"><Link href="/designs">Find a design</Link><Link href="/approach">Our approach</Link><Link href="/architect">For architects</Link><Link href="/contact">Contact</Link></nav><Link className="header-cta" href="/sign-in">Sign in <span aria-hidden="true">↗</span></Link></header></>;
}
