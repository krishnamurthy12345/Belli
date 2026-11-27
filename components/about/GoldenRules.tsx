"use client";

import { motion } from "motion/react";
import { Quote, Sparkles, TrendingUp, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

const masters = [
  {
    name: "WARREN BUFFETT",
    title: "Chairman & CEO, Berkshire Hathaway",
    image: "/images/warren.jpg",
    quote: "If you are not willing to own a stock for 10 years, don't even think about owning it for 10 minutes.",
    rules: [
      "The best time to invest is when things are going down.",
      "Be fearful when others are greedy. Be greedy when others are fearful.",
      "Do not save what is left after spending; instead, spend what is left after saving.",
    ],
    badge: "10-Year Horizon",
  },
  {
    name: "RAKESH JHUNJHUNWALA",
    title: "The Big Bull of Indian Markets",
    image: "/images/rakesh.jpeg",
    quote: "Believe in the Indian growth story. Give your investments time to mature.",
    rules: [
      "Believe in the Indian growth story with complete conviction.",
      "Invest with conviction, not hearsay.",
      "Focus intensely on management quality and corporate governance.",
      "Monitor your investments, but don't micro manage.",
    ],
    badge: "Indian Bull Market",
  },
  {
    name: "RAAMDEO AGRAWAL",
    title: "Chairman, Motilal Oswal Financial Services",
    image: "/images/raamdeo.jpeg",
    quote: "Price is what you pay; value is what you get. Buy right, sit tight.",
    rules: [
      "Don't buy stocks — buy businesses.",
      "Price is what you pay; value is what you get.",
      "Buy right, sit tight and allow the compounding engine to run.",
      "Follow the QGLP Strategy: Quality • Growth • Longevity • Price.",
    ],
    badge: "QGLP Framework",
  },
];

const sensexMilestones = [
  { level: "1,000", date: "Jul 25, 1990", duration: "Took 4.6 yrs to reach 1,000" },
  { level: "2,000", date: "Jan 15, 1992", duration: "Next doubling took 1.5 yrs" },
  { level: "5,000", date: "Oct 11, 1999", duration: "Post Harshad Mehta (7.7 yrs)" },
  { level: "10,000", date: "Feb 7, 2006", duration: "Reached 10,000 in 6.3 yrs" },
  { level: "20,000", date: "Dec 11, 2007", duration: "Doubled in under 2 yrs!" },
  { level: "40,000", date: "Jun 3, 2019", duration: "Post 2008 crisis (11.5 yrs)" },
  { level: "80,000", date: "Jul 3, 2024", duration: "Doubled in a little over 5 yrs!" },
];

const assetComparison = [
  { asset: "Equity (Nifty-500)", cagr: "15.70%", times: "18.7x", value: "₹279.8 Lakhs", highlight: true, note: "Highest compounding asset" },
  { asset: "Equity (Sensex)", cagr: "14.30%", times: "15.6x", value: "₹241.9 Lakhs", highlight: true, note: "Benchmark blue-chip index" },
  { asset: "Gold (Precious Metal)", cagr: "11.10%", times: "7.9x", value: "₹123.2 Lakhs", highlight: false, note: "Reliable inflation hedge" },
  { asset: "Silver (Precious Metal)", cagr: "9.70%", times: "5.9x", value: "₹92.0 Lakhs", highlight: false, note: "Cyclical industrial asset" },
  { asset: "PPF (Fixed Income)", cagr: "8.40%", times: "4.5x", value: "₹70.2 Lakhs", highlight: false, note: "Sovereign government guarantee" },
  { asset: "FD (Fixed Deposit)", cagr: "7.50%", times: "3.8x", value: "₹58.8 Lakhs", highlight: false, note: "Loses to post-tax inflation" },
  { asset: "Inflation (CPI)", cagr: "6.30%", times: "3.1x", value: "₹47.3 Lakhs", highlight: false, note: "The baseline cost of living" },
];

export default function GoldenRules() {
  return (
    <section id="golden-rules" className="section-padding relative overflow-hidden bg-[var(--color-light)]">
      {/* Background glow */}
      <div className="pointer-events-none absolute right-[-150px] top-1/4 h-[450px] w-[450px] rounded-full bg-[var(--color-primary)]/[0.05] blur-[130px]" />
      <div className="pointer-events-none absolute left-[-150px] bottom-1/4 h-[450px] w-[450px] rounded-full bg-[var(--color-secondary)]/[0.05] blur-[130px]" />

      <div className="container-width relative z-10">
        {/* =========================================================
            SECTION HEADER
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
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
              Timeless Wisdom
            </span>
            <span className="gold-line" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-dark)] sm:text-5xl">
            Golden Rules of <span className="text-[var(--color-primary)]">Investing</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[var(--text-color-muted)] sm:text-lg">
            Our investment architecture at Bellis Capital is modeled after the proven philosophies of the world&apos;s most disciplined investors.
          </p>
        </motion.div>

        {/* =========================================================
            THE THREE TITANS (WITH IMAGES)
        ========================================================= */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {masters.map((master, idx) => (
            <motion.div
              key={master.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-primary)]/40 hover:shadow-xl sm:p-8"
            >
              <div>
                {/* Header with Photo & Badge */}
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-full border-2 border-[var(--color-primary)] p-1 shadow-md bg-white">
                    <img
                      src={master.image}
                      alt={master.name}
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                  </div>

                  <div>
                    <span className="inline-block rounded-full bg-[var(--color-primary)]/10 px-2.5 py-0.5 text-[10px] font-bold text-[var(--color-primary)]">
                      {master.badge}
                    </span>
                    <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-[var(--color-dark)] sm:text-xl">
                      {master.name}
                    </h3>
                    <p className="text-[11px] font-medium text-[var(--color-secondary)]">
                      {master.title}
                    </p>
                  </div>
                </div>

                {/* Featured Quote */}
                <div className="mt-6 rounded-2xl border-l-4 border-[var(--color-primary)] bg-[var(--color-light)] p-4 text-xs font-medium italic leading-6 text-[var(--color-dark)]">
                  &ldquo;{master.quote}&rdquo;
                </div>

                {/* Core Rules List */}
                <div className="mt-6 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-color-muted)]">
                    Core Axioms:
                  </p>
                  {master.rules.map((rule, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-2 text-xs leading-5 text-[var(--text-color-muted)]">
                      <span className="text-[var(--color-primary)] font-bold shrink-0 mt-0.5">•</span>
                      <span>{rule}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-[var(--border-color)] pt-3.5 flex items-center justify-between text-xs font-bold text-[var(--color-dark)]">
                <span>Integrated in Bellis Strategy</span>
                <Sparkles size={14} className="text-[var(--color-primary)]" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* =========================================================
            SENSEX 80,000 MILESTONE JOURNEY
        ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 rounded-[32px] border border-[var(--border-color)] bg-white p-8 shadow-sm sm:p-12"
        >
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
              The Indian Growth Miracle
            </span>
            <h3 className="mt-2 text-2xl font-bold text-[var(--color-dark)] sm:text-4xl">
              Sensex Opened at <span className="text-blue-600">80,000</span> Milestone!
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--text-color-muted)]">
              Here is the doubling journey from its inception to the historic 80,000 milestone opening:
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {sensexMilestones.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--color-light)] p-4 text-center transition-all hover:-translate-y-1 hover:border-blue-500 hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-[var(--color-secondary)]">
                    Step {idx + 1}
                  </span>
                  <p className="mt-1 text-xl font-black text-[var(--color-dark)]">
                    {step.level}
                  </p>
                  <p className="text-[11px] font-bold text-[var(--color-primary)]">
                    {step.date}
                  </p>
                </div>

                <p className="mt-3 text-[10px] leading-4 text-[var(--text-color-muted)]">
                  {step.duration}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[var(--color-dark)] p-5 text-center text-white sm:p-6">
            <p className="text-sm font-semibold sm:text-base">
              &ldquo;Generational wealth is created not by timing daily ticks, but by participating in India&apos;s relentless long-term growth.&rdquo;
            </p>
          </div>
        </motion.div>

        {/* =========================================================
            30.8 YEARS ASSET CLASS COMPARISON TABLE
        ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 overflow-hidden rounded-[32px] border border-[var(--border-color)] bg-white shadow-xl"
        >
          <div className="bg-[var(--color-dark)] p-7 text-white text-center sm:text-left sm:flex sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                30.8 Years Empirical Data (1994 – 2024)
              </span>
              <h3 className="mt-1 text-2xl font-bold sm:text-3xl">
                PPF vs. FD vs. Gold vs. Silver vs. Equity
              </h3>
              <p className="mt-1 text-xs text-white/70">
                Returns on ₹50,000 invested annually (Total Principal Invested: ₹15.50 Lakhs)
              </p>
            </div>

            <div className="mt-4 sm:mt-0 rounded-xl bg-white/10 px-4 py-2 text-center text-xs font-bold">
              <span>Time Horizon: 30.8 Years</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-slate-50 text-[11px] uppercase tracking-wider text-[var(--text-color-muted)]">
                  <th className="py-3.5 px-6 font-bold">Asset Class</th>
                  <th className="py-3.5 px-6 font-bold">CAGR (%)</th>
                  <th className="py-3.5 px-6 font-bold">Times Grown</th>
                  <th className="py-3.5 px-6 font-bold">Value (Sep 2024)</th>
                  <th className="py-3.5 px-6 font-bold">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)] text-xs sm:text-sm">
                {assetComparison.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`transition-colors ${
                      row.highlight
                        ? "bg-rose-50/60 font-semibold"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <td className="py-4 px-6 text-[var(--color-dark)]">
                      {row.asset}
                      {row.highlight && (
                        <span className="ml-2 inline-block rounded-full bg-rose-600 px-2 py-0.5 text-[9px] text-white font-bold">
                          Top Performer
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 font-bold text-[var(--color-dark)]">
                      {row.cagr}
                    </td>
                    <td className="py-4 px-6 font-extrabold text-[var(--color-secondary)]">
                      {row.times}
                    </td>
                    <td className="py-4 px-6 text-base font-black text-[var(--color-primary)]">
                      {row.value}
                    </td>
                    <td className="py-4 px-6 text-xs text-[var(--text-color-muted)]">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 bg-slate-50 border-t border-[var(--border-color)] text-[11px] leading-5 text-[var(--text-color-muted)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>
              <strong>Summary:</strong> Nifty-500 turned ₹15.50L into <strong>₹279.8 Lakhs (18.7x)</strong>, outperforming Bank FDs by nearly 5x.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-5 py-2 text-xs font-bold text-white shadow-md hover:bg-rose-600 transition-all shrink-0"
            >
              <span>Build Your Portfolio</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
