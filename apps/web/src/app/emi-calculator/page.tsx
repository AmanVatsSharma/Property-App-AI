/**
 * @file page.tsx
 * @module app/emi-calculator
 * @description EMI & Loan Calculator (EMICalculatorClient lazy-loaded)
 * @author BharatERP
 * @created 2025-03-10
 */

import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Image from "next/image";
import { DEMO_IMAGES } from "@/lib/demo-images";

const EMICalculatorClient = dynamic(
  () => import("@/components/emi/EMICalculatorClient").then((m) => m.default),
  { ssr: true, loading: () => <div className="loading-spinner mx-auto mt-8" aria-hidden /> }
);

export const metadata: Metadata = {
  title: "EMI Calculator — Konkreet.ai",
  description: "Calculate your monthly EMI, compare bank rates, and check loan eligibility.",
};

export default function EMICalculatorPage() {
  return (
    <div className="page-wrap">
      <div className="page-hero tool-hero">
        <div className="tool-hero-copy">
          <div className="eyebrow">AI Tools</div>
          <h1 className="h1">EMI & <em className="teal">Loan Calculator</em></h1>
          <p className="sub">Calculate your monthly EMI, compare bank rates, and check your loan eligibility — all powered by real-time data.</p>
        </div>
        <div className="tool-hero-visual" aria-hidden>
          <Image src={DEMO_IMAGES.features.priceIntelligence} alt="" fill sizes="(max-width: 1023px) 100vw, 40vw" className="tool-hero-img" />
          <div className="tool-hero-img-overlay" />
          <div className="tool-hero-floating-card">
            <div className="tool-hero-fc-label">💰 Monthly EMI</div>
            <div className="tool-hero-fc-title">₹1.04 L</div>
            <div className="tool-hero-fc-sub">@ 8.4% · 20 yrs · ₹1.2 Cr loan</div>
          </div>
        </div>
      </div>
      <EMICalculatorClient />
    </div>
  );
}
