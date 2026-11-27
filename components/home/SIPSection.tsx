"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, Sparkles, Calculator, TrendingUp } from "lucide-react";
import Link from "next/link";
import EMICalculator from "@/components/calculator/EMICalculator";
import SIPCalculator from "@/components/calculator/SIPCalculator";

const emiBenefits = [
  "Accurate monthly EMI calculation",
  "Clear interest vs principal breakdown",
  "Adjust loan amount, rate & tenure freely",
  "Plan personal, home or business finances",
];

const sipBenefits = [
  "Start with an amount that suits you",
  "Build disciplined investing habits",
  "Benefit from long-term compounding",
  "Stay focused on your financial goals",
];

export default function SIPSection() {
  const [activeTab, setActiveTab] = useState<"emi" | "sip">("emi");

  const isEmi = activeTab === "emi";
  const currentBenefits = isEmi ? emiBenefits : sipBenefits;

  return (
    <section className="section-padding overflow-hidden bg-[var(--color-light)]">
      <div className="container-width">
        {/* Top Segmented Tab Switcher */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 rounded-2xl border border-[var(--border-color)] bg-white p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab("emi")}
              className={`flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                isEmi
                  ? "bg-[var(--color-primary)] text-white shadow-md shadow-[var(--color-primary)]/25"
                  : "text-[var(--text-color-muted)] hover:text-[var(--color-dark)] hover:bg-slate-50"
              }`}
            >
              <Calculator size={15} />
              <span>EMI Calculator</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("sip")}
              className={`flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                !isEmi
                  ? "bg-[var(--color-primary)] text-white shadow-md shadow-[var(--color-primary)]/25"
                  : "text-[var(--text-color-muted)] hover:text-[var(--color-dark)] hover:bg-slate-50"
              }`}
            >
              <TrendingUp size={15} />
              <span>SIP Calculator</span>
            </button>
          </div>

          <div className="hidden items-center gap-2 text-xs font-medium text-[var(--text-color-muted)] sm:flex">
            <Sparkles size={14} className="text-[var(--color-primary)]" />
            <span>Interactive Financial Planning Tools</span>
          </div>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left Content */}
          <motion.div
            key={activeTab + "-content"}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="gold-line" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                {isEmi ? "Smart Financial Planning" : "Start Small. Think Big."}
              </span>
            </div>

            <h2 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-[var(--color-dark)] sm:text-5xl">
              {isEmi ? (
                <>
                  Calculate your EMI &{" "}
                  <span className="gradient-text">plan with clarity.</span>
                </>
              ) : (
                <>
                  Make investing a{" "}
                  <span className="gradient-text">monthly habit.</span>
                </>
              )}
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-[var(--text-color-muted)] sm:text-lg">
              {isEmi
                ? "Know your exact monthly EMI, total interest, and complete repayment breakdown before making any financial commitment."
                : "A Systematic Investment Plan can help you invest consistently over time while keeping your financial goals in focus."}
            </p>

            <div className="mt-8 space-y-4">
              {currentBenefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.07,
                  }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[var(--color-dark)]"
                  />

                  <span className="text-sm font-medium text-[var(--text-color-muted)]">
                    {benefit}
                  </span>
                </motion.div>
              ))}
            </div>

            <Link
              href={isEmi ? "/contact" : "/sip"}
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-[var(--color-dark)] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-secondary)] hover:shadow-lg hover:shadow-black/15"
            >
              {isEmi ? "Get Financial Guidance" : "Explore SIP Investing"}
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <div className="mt-7 flex items-center gap-2 text-xs text-[var(--text-color-muted)]">
              <Sparkles size={14} className="text-[var(--color-primary)]" />
              <span>
                {isEmi
                  ? "Designed for clear, transparent EMI planning"
                  : "Designed for consistent, goal-focused investing"}
              </span>
            </div>
          </motion.div>

          {/* Calculator Column */}
          <motion.div
            key={activeTab + "-calculator"}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {isEmi ? <EMICalculator /> : <SIPCalculator />}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
