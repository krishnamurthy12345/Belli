"use client";

import { motion } from "motion/react";
import {
  TrendingUp,
  ShieldCheck,
  Building2,
  PieChart,
  BarChart3,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Landmark,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const criteria = [
  {
    code: "01",
    title: "PEG Ratio",
    rule: "Strictly Below 1%",
    detail: "Growth at a reasonable price, avoiding overvalued hype and ensuring upside potential.",
  },
  {
    code: "02",
    title: "ROE (Return on Equity)",
    rule: "Consistently Above 25%",
    detail: "High capital efficiency and superior business profitability sustained across cycles.",
  },
  {
    code: "03",
    title: "Low Public Float",
    rule: "Public Shareholding Below 10%",
    detail: "High promoter commitment and tightly held equity, minimizing market panic selling.",
  },
  {
    code: "04",
    title: "Institutional Backing",
    rule: "FIIs & DIIs Increasing Holdings",
    detail: "Smart money accumulation confirming institutional validation and research backing.",
  },
  {
    code: "05",
    title: "Financial Health",
    rule: "Cash Flow Positive Only",
    detail: "Zero tolerance for accounting gimmicks; investments only in real cash-generating businesses.",
  },
];

const ecosystem = [
  {
    title: "Mutual Funds",
    horizon: "10+ Year Horizon",
    badge: "Long-Term Wealth",
    description: "Disciplined wealth creation through SIP and Lumpsum allocation tailored to your risk profile.",
    icon: PieChart,
  },
  {
    title: "PMS / AIF",
    horizon: "3–5 Year Horizon",
    badge: "Specialized Management",
    description: "Alternative Investment Funds & Portfolio Management Services for high-conviction alpha generation.",
    icon: BarChart3,
  },
  {
    title: "SIF",
    horizon: "3–5 Year Horizon",
    badge: "Specialized Investment",
    description: "Specialized Investment Funds targeting strategic market inefficiencies and growth sectors.",
    icon: Layers,
  },
  {
    title: "Demat & Trading",
    horizon: "Active Participation",
    badge: "Direct Capital Market",
    description: "Authorized execution services across NSE, BSE, and MCX for disciplined equity and derivatives participation.",
    icon: TrendingUp,
  },
];

export default function InvestmentStrategy() {
  return (
    <section id="strategy" className="section-padding relative overflow-hidden bg-white">
      {/* Background Ambience */}
      <div className="pointer-events-none absolute left-[-150px] top-1/4 h-[420px] w-[420px] rounded-full bg-[var(--color-primary)]/[0.04] blur-[120px]" />
      <div className="pointer-events-none absolute right-[-150px] bottom-1/4 h-[450px] w-[450px] rounded-full bg-[var(--color-secondary)]/[0.05] blur-[130px]" />

      <div className="container-width relative z-10">
        {/* =========================================================
            HEADER
        ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mx-auto mb-4 flex items-center justify-center gap-2">
            <span className="gold-line" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Core Framework
            </span>
            <span className="gold-line" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-dark)] sm:text-5xl">
            The Bellis Capital{" "}
            <span className="gradient-text">Investment Strategy</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[var(--text-color-muted)] sm:text-lg">
            We reject short-term speculation. Our investment philosophy is anchored in
            rigorous institutional discipline and generational wealth creation.
          </p>

          {/* Generational Thinking Banner */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 px-6 py-3.5 text-sm font-semibold text-[var(--color-dark)]">
            <Sparkles size={18} className="text-[var(--color-primary)] shrink-0" />
            <span>
              <strong>Generational Thinking:</strong> We invest with a 10-year vision (One Generation).
            </span>
          </div>
        </motion.div>

        {/* =========================================================
            THE COMPOUNDING CRITERIA
        ========================================================= */}
        <div className="mt-20">
          <div className="mb-10 text-center">
            <h3 className="text-2xl font-bold text-[var(--color-dark)] sm:text-3xl">
              The Compounding Criteria
            </h3>
            <p className="mt-2 text-sm text-[var(--text-color-muted)]">
              Every investment must pass our 5 uncompromising institutional filters
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {criteria.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--color-light)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)]/40 hover:bg-white hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[var(--color-primary)]">
                    FILTER {item.code}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                    <CheckCircle2 size={16} />
                  </div>
                </div>

                <h4 className="mt-4 text-xl font-bold text-[var(--color-dark)]">
                  {item.title}
                </h4>

                <div className="mt-2 inline-block rounded-lg bg-white px-3 py-1 text-xs font-bold text-[var(--color-primary)] shadow-sm border border-[var(--border-color)]">
                  {item.rule}
                </div>

                <p className="mt-3.5 text-sm leading-6 text-[var(--text-color-muted)]">
                  {item.detail}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--color-primary)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}

            {/* Generational Box */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white shadow-xl"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
                  Guiding Philosophy
                </span>
                <h4 className="mt-3 text-2xl font-bold">
                  Time in the Market beats Timing the Market.
                </h4>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  By adhering strictly to high ROE and positive cash flows, our portfolios are engineered to withstand volatility and compound exponentially.
                </p>
              </div>

              <Link
                href="/about#golden-rules"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-primary)] transition-all hover:text-white"
              >
                <span>Read The Golden Rules</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* =========================================================
            CORE PRODUCT ECOSYSTEM
        ========================================================= */}
        <div className="mt-28">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
              Solutions Matrix
            </span>
            <h3 className="mt-2 text-3xl font-bold text-[var(--color-dark)] sm:text-4xl">
              Our Core Product Ecosystem
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-color-muted)]">
              Strategically designed investment vehicles tailored to your wealth accumulation horizon.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystem.map((prod, idx) => {
              const Icon = prod.icon;
              return (
                <motion.div
                  key={prod.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group relative flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-secondary)]/50 hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-dark)] text-white transition-transform group-hover:scale-105">
                        <Icon size={22} />
                      </div>
                      <span className="rounded-full bg-[var(--color-secondary)]/10 px-3 py-1 text-[11px] font-bold text-[var(--color-secondary)]">
                        {prod.badge}
                      </span>
                    </div>

                    <h4 className="mt-5 text-xl font-bold text-[var(--color-dark)]">
                      {prod.title}
                    </h4>

                    <p className="mt-1 text-xs font-semibold text-[var(--color-primary)]">
                      Horizon: {prod.horizon}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[var(--text-color-muted)]">
                      {prod.description}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="mt-6 flex items-center gap-1.5 text-xs font-bold text-[var(--color-dark)] transition-colors group-hover:text-[var(--color-primary)]"
                  >
                    <span>Consult Advisor</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* =========================================================
            THE INVESTOR'S DILEMMA & STOCK MARKET SAFEGUARDS
        ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 overflow-hidden rounded-[32px] border border-[var(--border-color)] bg-[var(--color-light)] p-8 sm:p-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                The Investor's Dilemma
              </span>
              <h3 className="mt-3 text-2xl font-bold leading-tight text-[var(--color-dark)] sm:text-4xl">
                Wealth Creation vs. Safety: Navigating Inflation
              </h3>
              <p className="mt-4 text-base leading-7 text-[var(--text-color-muted)]">
                Direct lending carries high risk of default. Traditional bank deposits fail to beat inflation.
                Investing in the stock market creates wealth, but picking from 8,500+ listed companies carries single-stock risk.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 text-xs text-rose-900">
                  <AlertTriangle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                  <span><strong>The Dilemma:</strong> Bank savings lose purchasing power to 6.3%+ inflation, while unregulated direct lending risks total default.</span>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs text-emerald-900">
                  <ShieldCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>The Bellis Solution:</strong> Safeguard capital by accessing equity markets strictly through institutional vehicles — Mutual Funds, PMS & SIF.</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--border-color)] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Landmark size={20} className="text-[var(--color-primary)]" />
                  <h4 className="font-bold text-[var(--color-dark)]">Institutional Risk Diversification</h4>
                </div>
                <p className="mt-2 text-xs leading-5 text-[var(--text-color-muted)]">
                  Rather than picking individual stocks with binary outcomes, our capital is diversified across blue-chip corporate champions through SEBI-regulated instruments.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-color)] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <TrendingUp size={20} className="text-[var(--color-secondary)]" />
                  <h4 className="font-bold text-[var(--color-dark)]">Authorized Market Participation</h4>
                </div>
                <p className="mt-2 text-xs leading-5 text-[var(--text-color-muted)]">
                  Authorized Person for <strong>NSE, BSE, and MCX</strong>. SEBI registered distributor for Mutual Funds and PMS with 22+ years of continuous market presence.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
