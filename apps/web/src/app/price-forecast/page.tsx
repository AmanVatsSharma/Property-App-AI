/**
 * @file page.tsx
 * @module app/price-forecast
 * @description Price Forecast — AI-powered property price prediction
 * @author BharatERP
 * @created 2025-03-10
 */

import type { Metadata } from "next";
import Image from "next/image";
import { DEMO_IMAGES } from "@/lib/demo-images";

export const metadata: Metadata = {
  title: "Price Forecast — Konkreet.ai",
  description: "ML-powered 12–36 month price appreciation forecasts for any locality.",
};

export default function PriceForecastPage() {
  return (
    <div className="page-wrap">
      <div className="page-hero tool-hero">
        <div className="tool-hero-copy">
          <div className="eyebrow">AI Tools</div>
          <h1 className="h1">Price <em className="teal">Forecast</em></h1>
          <p className="sub">ML model predicts 12–36 month appreciation based on infra projects, RERA data, demand trends, and macro signals. 89% accuracy.</p>
        </div>
        <div className="tool-hero-visual" aria-hidden>
          <Image src={DEMO_IMAGES.marketing.forecastHero} alt="" fill sizes="(max-width: 1023px) 100vw, 40vw" className="tool-hero-img" />
          <div className="tool-hero-img-overlay" />
          <div className="tool-hero-floating-card">
            <div className="tool-hero-fc-label">📈 24-month outlook</div>
            <div className="tool-hero-fc-title">+12.8% expected</div>
            <div className="tool-hero-fc-sub">Whitefield · Bangalore · 89% confidence</div>
          </div>
        </div>
      </div>
      <div className="forecast-layout">
        <div className="card forecast-form-card">
          <h3 className="h3" style={{ marginBottom: 18 }}>Select Locality</h3>
          <div className="form-field forecast-field">
            <label className="label">City</label>
            <select className="select"><option>Bangalore</option></select>
          </div>
          <div className="form-field forecast-field">
            <label className="label">Locality</label>
            <select className="select"><option>Whitefield</option><option>Koramangala</option></select>
          </div>
          <div className="forecast-field">
            <label className="label">Forecast Horizon</label>
            <div className="forecast-horizon-row">
              {["12 months", "24 months", "36 months"].map((h, i) => (
                <button key={h} type="button" className={i === 1 ? "tab active" : "tab"}>{h}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="card forecast-result-card">
          <div className="eyebrow">Forecast Result</div>
          <h3 className="h3" style={{ marginBottom: 8 }}>Whitefield, Bangalore</h3>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 24 }}>24-month outlook</p>
          <div className="forecast-result-grid">
            {[
              { year: "Current", price: "₹12,500", gain: "" },
              { year: "12 mo", price: "₹13,200", gain: "+5.6%" },
              { year: "24 mo", price: "₹14,100", gain: "+12.8%", highlight: true },
              { year: "36 mo", price: "₹15,200", gain: "+21.6%" },
            ].map((r) => (
              <div key={r.year} className={`card forecast-cell ${r.highlight ? "forecast-cell-hi" : ""}`}>
                <div className="forecast-cell-year">{r.year}</div>
                <div className={`forecast-cell-price ${r.highlight ? "hi" : ""}`}>{r.price}</div>
                <div className="forecast-cell-gain">{r.gain}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
