import Image from "next/image";
import Link from "next/link";
import type { Design } from "../lib/designs";

export default function DesignCard({ design, index }: { design: Design; index: number }) {
  return <article className="design-card"><Link className="design-image" href={`/designs/${design.slug}`} aria-label={`See ${design.title}`}><Image src={design.image} alt={design.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1050px) 45vw, 25vw" /><span className="design-image-tag">{design.tag}</span><span className="design-index">0{index + 1}</span><span className="design-image-arrow" aria-hidden="true">↗</span></Link><div className="design-title-row"><div><span className="design-place">{design.city} <i>·</i> {design.state}</span><h3><Link href={`/designs/${design.slug}`}>{design.title}</Link></h3></div><span className="design-type">{design.type}</span></div><div className="design-specs"><span>{design.plot} plot</span><span>{design.bedrooms} bedrooms</span><span>{design.kitchen} kitchen</span><span>{design.bathrooms} bathrooms</span><span>{design.floors} {design.floors === 1 ? "floor" : "floors"}</span></div><div className="design-price-row"><span><small>DESIGN PACKAGE</small><strong>{design.price}</strong></span><span className="package-note">Drawings &amp; license details on listing</span></div></article>;
}
