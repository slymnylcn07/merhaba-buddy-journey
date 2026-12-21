import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PremiumCTA, { type GuideTileKey } from "./PremiumCTA";
import { NEWSLETTER_DISCOUNT_CODE } from "@/lib/newsletter-config";
import { isGiftRow } from "@/lib/gift-row-portrait";
import "./GuideProductRow.css";

interface Props {
  articleSlug: string;
  title: string;
  section: string;
  products: readonly GuideTileKey[];
}

export default function GuideProductRow({ articleSlug, title, section, products }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const id = useId();
  const [edges, setEdges] = useState({ start: true, end: true });
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const sync = () => {
      const start = el.scrollLeft <= 2;
      const end = el.scrollWidth - el.clientWidth - el.scrollLeft <= 2;
      setEdges(old => old.start === start && old.end === end ? old : { start, end });
    };
    sync();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
    observer?.observe(el);
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      observer?.disconnect();
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [products.length]);

  function move(direction: number) {
    const el = track.current;
    if (!el || !el.children[1]) return;
    const step = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
    el.scrollBy({ left: step * direction, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <aside className="guide-picks not-prose" aria-label={title} data-guide-row={section}>
      <div className="gp-head">
        <div><span className="gp-label">FlexiKnee picks</span><div className="gp-title">{title}</div></div>
        {!(edges.start && edges.end) && <div className="gp-controls">
          <button type="button" aria-controls={id} aria-label="Previous product" disabled={edges.start} onClick={() => move(-1)}><ChevronLeft size={18} /></button>
          <button type="button" aria-controls={id} aria-label="Next product" disabled={edges.end} onClick={() => move(1)}><ChevronRight size={18} /></button>
        </div>}
      </div>
      <div className="gp-track" id={id} ref={track}>
        {products.map(product => <PremiumCTA key={product} articleSlug={articleSlug}
          placement="mid_article" tileProduct={product} tileSection={section} />)}
      </div>
      {isGiftRow(articleSlug, section) ? (
        <div className="gp-note gp-savings">
          <div>Prices shown with <b>{NEWSLETTER_DISCOUNT_CODE}</b> (10% off, once per customer).</div>
          <div><b>2 items · 15% off</b> <span aria-hidden="true">/</span> <b>3+ items · 20% off</b></div>
          <div>Applied automatically to the same order at checkout. Discounts don’t stack.</div>
        </div>
      ) : (
        <div className="gp-note">Reader prices with <b>{NEWSLETTER_DISCOUNT_CODE}</b> · Check fit and options on each product page.</div>
      )}
    </aside>
  );
}
