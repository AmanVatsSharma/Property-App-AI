/**
 * @file page.tsx
 * @module app/neighbourhood
 * @description Neighbourhood Score Explorer
 * @author BharatERP
 * @created 2025-03-10
 */

import type { Metadata } from "next";
import Image from "next/image";
import { DEMO_IMAGES } from "@/lib/demo-images";

export const metadata: Metadata = {
  title: "Neighbourhood Score Explorer — Konkreet.ai",
  description: "Compare localities, check livability scores, and explore neighbourhood insights.",
};

export default function NeighbourhoodPage() {
  return (
    <div className="page-wrap">
      <div className="page-hero tool-hero">
        <div className="tool-hero-copy">
          <div className="eyebrow">AI Tools</div>
          <h1 className="h1">Neighbourhood <em className="teal">Score Explorer</em></h1>
          <p className="sub">Compare localities on safety, commute, schools, hospitals, and 40+ signals. Make informed decisions.</p>
        </div>
        <div className="tool-hero-visual" aria-hidden>
          <Image src={DEMO_IMAGES.marketing.neighbourhoodHero} alt="" fill sizes="(max-width: 1023px) 100vw, 40vw" className="tool-hero-img" />
          <div className="tool-hero-img-overlay" />
          <div className="tool-hero-floating-card">
            <div className="tool-hero-fc-label">🌳 Whitefield · Bangalore</div>
            <div className="tool-hero-fc-title">87 / 100</div>
            <div className="tool-hero-fc-sub">Safety 92 · Schools 88 · Commute 78</div>
          </div>
        </div>
      </div>
      <div className="neigh-wrap">
        <div className="neigh-tab-row">
          {["Mumbai", "Bangalore", "Delhi NCR", "Hyderabad", "Pune", "Chennai"].map((city) => (
            <button key={city} type="button" className={city === "Bangalore" ? "tab active" : "tab"}>{city}</button>
          ))}
        </div>
        <div className="neigh-compare-grid">
          <div className="card neigh-card">
            <h3 className="h3" style={{ marginBottom: 8 }}>Locality A</h3>
            <select className="select" style={{ marginBottom: 16 }}><option>Whitefield, Bangalore</option></select>
            <div className="neigh-score">87</div>
            <div className="neigh-score-label">Overall Livability Score</div>
          </div>
          <div className="card neigh-card">
            <h3 className="h3" style={{ marginBottom: 8 }}>Locality B</h3>
            <select className="select" style={{ marginBottom: 16 }}><option>Koramangala, Bangalore</option></select>
            <div className="neigh-score">84</div>
            <div className="neigh-score-label">Overall Livability Score</div>
          </div>
        </div>
      </div>
    </div>
  );
}
