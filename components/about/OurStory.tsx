"use client";

import { motion } from "motion/react";
import Image from "next/image";
import {
  ArrowUpRight,
  CircleDot,
  LineChart,
  Target,
} from "lucide-react";

const milestones = [
  {
    number: "01",
    title: "Understand",
    text: "Every financial journey starts with understanding where you are and where you want to go.",
    icon: Target,
  },
  {
    number: "02",
    title: "Design",
    text: "A thoughtful strategy connects your goals with an investment approach built for the long term.",
    icon: LineChart,
  },
  {
    number: "03",
    title: "Evolve",
    text: "As your goals and circumstances change, your strategy should have room to evolve with you.",
    icon: CircleDot,
  },
];

export default function OurStory() {
  return (
    <section
      id="story"
      className="section-padding relative overflow-hidden bg-[var(--color-light)]"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute right-[-200px] top-20 h-[450px] w-[450px] rounded-full bg-[var(--color-primary)]/[0.06] blur-[120px]" />

      <div className="pointer-events-none absolute bottom-20 left-[-180px] h-[400px] w-[400px] rounded-full bg-[var(--color-dark)]/[0.05] blur-[120px]" />

      <div className="container-width relative z-10">
        {/* =====================================================
            FOUNDER INTRO
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mb-24 overflow-hidden rounded-[36px] border border-[var(--border-color)] bg-white shadow-[0_25px_80px_rgba(10,10,10,0.07)]"
        >
          <div className="grid items-stretch md:grid-cols-[0.85fr_1.15fr] lg:grid-cols-[0.8fr_1.2fr]">
            {/* =================================================
                FOUNDER IMAGE
            ================================================= */}

            <div className="relative h-[480px] w-full overflow-hidden rounded-[30px] border-2 border-[var(--color-primary)]/70 bg-[#0B1D31] p-2 shadow-[0_25px_70px_rgba(10,10,10,0.18)] sm:h-[540px] md:h-full md:min-h-[520px]">
              {/* Inner Image Frame Container */}
              <div className="relative h-full w-full overflow-hidden rounded-[24px]">

                {/* Base Image */}
                <Image
                  src="/images/rajasekar.jpeg"
                  alt="Raja Sekar - Founder of Bellis Capital"
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-[1200ms] hover:scale-105"
                />

                {/* Dark Gradient Overlay for Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D31]/95 via-[#0B1D31]/30 to-transparent" />

                {/* Inner Gold Inset Border Line (All 4 Sides) */}
                <div className="pointer-events-none absolute inset-4 z-10 rounded-[18px] border border-[var(--color-primary)]/50" />

                {/* Corner Decorative Accents */}
                <div className="pointer-events-none absolute left-6 top-6 z-20 h-6 w-6 border-l-2 border-t-2 border-[var(--color-primary)]" />
                <div className="pointer-events-none absolute bottom-6 right-6 z-20 h-6 w-6 border-b-2 border-r-2 border-[var(--color-primary)]" />

                {/* Gold Vertical Accent Line */}
                <div className="pointer-events-none absolute bottom-12 left-8 top-12 z-20 hidden w-[2px] bg-gradient-to-b from-transparent via-[var(--color-primary)] to-transparent sm:block" />

                {/* Founder Name & Info Overlay */}
                <div className="absolute bottom-6 left-6 z-20 sm:bottom-8 sm:left-12">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white">
                    Bellis Capital
                  </p>

                  <h3 className="mt-2 font-serif text-2xl text-white sm:text-3xl">
                    Raja Sekar
                  </h3>

                  <p className="mt-1 text-xs text-white/70 sm:text-sm">
                    Founder &amp; Wealth Strategist
                  </p>
                </div>
              </div>
            </div>
            {/* =================================================
                FOUNDER INTRODUCTION
            ================================================= */}
            <div className="relative p-6 sm:p-10 md:p-10 lg:p-16">
              <div className="absolute right-10 top-10 h-20 w-20 rounded-full bg-[var(--color-primary)]/[0.08] blur-2xl" />

              <div className="relative">
                <div className="gold-line" />

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                  The Founder
                </p>

                <h2 className="mt-4 max-w-xl font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-[var(--color-dark)] sm:text-5xl">
                  Building wealth with
                  <br />
                  <span className="italic text-[var(--color-dark)]">
                    purpose and perspective.
                  </span>
                </h2>

                <p className="mt-7 max-w-xl text-base leading-8 text-[var(--text-color-muted)]">
                  Raja Sekar is the founder of{" "}
                  <span className="font-semibold text-[var(--color-dark)]">
                    Bellis Capital
                  </span>
                  , focused on helping individuals and families bring greater
                  structure and clarity to their financial journey.
                </p>

                <p className="mt-5 max-w-xl text-base leading-8 text-[var(--text-color-muted)]">
                  His approach combines understanding, thoughtful investment
                  planning, and a long-term perspective to help clients make
                  financial decisions with greater confidence.
                </p>

                {/* Founder highlights */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--color-light)] p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-secondary)]">
                      Focus
                    </p>

                    <p className="mt-2 text-sm font-semibold text-[var(--color-dark)]">
                      Long-Term Wealth
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--color-light)] p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-secondary)]">
                      Philosophy
                    </p>

                    <p className="mt-2 text-sm font-semibold text-[var(--color-dark)]">
                      Clarity Over Complexity
                    </p>
                  </div>
                </div>

                {/* Social buttons */}
                <div className="mt-8 flex gap-3">
                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/raja-sekar-8a3a78113"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-color)] bg-white text-[var(--text-color-muted)] shadow-sm transition-all hover:bg-[var(--color-dark)] hover:text-[var(--color-primary)]"
                  >
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.762 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>

                  {/* YouTube */}
                  <a
                    href="https://www.youtube.com/@belliscapital"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Bellis Capital YouTube"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-color)] bg-white text-[var(--text-color-muted)] shadow-sm transition-all hover:bg-[var(--color-dark)] hover:text-[var(--color-primary)]"
                  >
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>

                  <a
  href="https://www.instagram.com/belliscapital/"
  target="_blank"
  rel="noreferrer"
  aria-label="Bellis Capital Instagram"
  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-color)] bg-white text-[var(--text-color-muted)] shadow-sm transition-all hover:bg-[var(--color-dark)] hover:text-[var(--color-primary)]"
>
  <svg
    className="h-5 w-5 fill-current"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
  </svg>
</a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

        {/* =====================================================
            THE STORY OF BELLIS CAPITAL (Official Heritage)
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-24 overflow-hidden rounded-[32px] border border-[var(--border-color)] bg-white p-8 shadow-[0_20px_60px_rgba(10,10,10,0.06)] sm:p-12 lg:p-14"
        >
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="gold-line" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
                  Brand Heritage
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--color-dark)] sm:text-4xl">
                The Story of <span className="text-[var(--color-primary)]">Bellis Capital</span>
              </h2>

              <div className="mt-8 space-y-6">
                {/* 1. Auspiciousness of Friday & Silver */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                    <span className="text-lg">❖</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-dark)]">
                      Rooted in Legacy, Trust &amp; Prosperity (Nanayam)
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-[var(--text-color-muted)]">
                      The name <strong>“Bellis”</strong> honors the family legacy of <strong> Mr. Raja Sekar’s father </strong>. It also draws inspiration from the auspiciousness of Friday (Belli) and the purity of silver (Belli), reflecting enduring values of trust, integrity, and prosperity.
                    </p>
                  </div>
                </div>

                {/* 2. Over two decades (22+ years) */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-secondary)]/10 text-[var(--color-secondary)]">
                    <span className="text-lg">❖</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-dark)]">
                      Over Two Decades (22+ Years) of Market Cycles
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-[var(--text-color-muted)]">
                      Navigating bull and bear markets with disciplined wisdom, risk preservation, and generational wealth compounding since 2004.
                    </p>
                  </div>
                </div>

                {/* 3. SEBI Registered & Authorized */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                    <span className="text-lg">❖</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--color-dark)]">
                      Regulatory Registrations &amp; Exchange Authorizations
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-[var(--text-color-muted)]">
                      Bellis Capital offers investment and distribution services across Mutual Funds (MF), Portfolio Management Services (PMS), Specialised Investment Funds (SIF), and Alternative Investment Funds (AIF), subject to applicable regulatory registrations and authorizations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Regulatory Authority Badges Box */}
            <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--color-light)] p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
                  Authorized Market Access
                </p>
                <h4 className="mt-2 text-xl font-bold text-[var(--color-dark)]">
                  Trading &amp; Investment Affiliations
                </h4>
                <p className="mt-2 text-xs leading-5 text-[var(--text-color-muted)]">
                  Licensed and authorized across India&apos;s premier stock and commodity exchanges.
                </p>
              </div>

              {/* Badges */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-color)] bg-white p-4 shadow-sm text-center">
                  <span className="font-extrabold tracking-wider text-rose-600 text-lg sm:text-xl">NSE</span>
                  <span className="text-[10px] font-medium text-[var(--text-color-muted)] mt-1">National Stock Exchange</span>
                </div>

                <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-color)] bg-white p-4 shadow-sm text-center">
                  <span className="font-extrabold tracking-wider text-blue-600 text-lg sm:text-xl">BSE</span>
                  <span className="text-[10px] font-medium text-[var(--text-color-muted)] mt-1">Bombay Stock Exchange</span>
                </div>

                <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-color)] bg-white p-4 shadow-sm text-center">
                  <span className="font-extrabold tracking-wider text-amber-600 text-lg sm:text-xl">MCX</span>
                  <span className="text-[10px] font-medium text-[var(--text-color-muted)] mt-1">Multi Commodity Exchange</span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white p-4 border border-[var(--border-color)]">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-secondary)]">Explore Loan Offers</span>
                    <p className="text-xs font-bold text-[var(--color-dark)]">Finfinity</p>
                    {/* <p className="text-[11px] text-[var(--text-color-muted)]">100% Paperless Onboarding</p> */}
                  </div>
                  <a
                                  href="https://www.finfinity.co.in"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="Scan or click to open FundsIndia investment portal"
                                  className="group relative flex flex-col items-center rounded-2xl border border-white/20 bg-white p-4 shadow-2xl transition-all duration-300 hover:scale-105 hover:border-[var(--color-primary)]"
                                >
                                  <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-white sm:h-20 sm:w-20">
  <Image
    src="/images/belliss.jpeg"
    alt="Scan FundsIndia QR Code to Invest Online - Bellis Capital"
    fill
    sizes="80px"
    className="object-contain"
  />
</div>
                                  <div className="mt-3 text-center">
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-dark)] group-hover:text-[var(--color-primary)]">
                                      Scan with Phone Camera
                                      <ArrowUpRight size={12} />
                                    </span>
                                    <p className="text-[9px] font-semibold text-slate-500">
                                      Continue to Finfinity
                                    </p>
                                  </div>
                                </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            OUR STORY
        ===================================================== */}
  <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr]">
    {/* LEFT */}
    <div className="lg:sticky lg:top-32 lg:h-fit">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="gold-line" />

        <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-dark)]/50">
          The Bellis Approach
        </p>

        <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-[var(--color-dark)] sm:text-5xl">
          From financial
          <br />
          <span className="text-[var(--color-dark)]">
            complexity to clarity.
          </span>
        </h2>

        <p className="mt-6 max-w-md text-base leading-7 text-[var(--text-color-muted)]">
          Investing can feel complicated. Our approach is to bring
          structure to the journey so that decisions feel intentional
          rather than reactive.
        </p>

        {/* Founder quote */}
        <div className="mt-10 border-l-2 border-[var(--color-primary)] pl-5">
          <p className="font-serif text-xl italic leading-8 text-[var(--color-dark)]">
            “A good financial strategy should bring clarity to your
            decisions, not complexity.”
          </p>

          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--color-secondary)]">
            — Raja Sekar
          </p>
        </div>
      </motion.div>
    </div>

    {/* RIGHT */}
    <div className="space-y-5">
      {milestones.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.number}
            initial={{
              opacity: 0,
              x: 35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.65,
              delay: index * 0.12,
            }}
            className="group relative overflow-hidden rounded-[28px] border border-[var(--border-color)] bg-white p-7 shadow-[0_20px_60px_rgba(10,10,10,0.05)] transition-shadow duration-500 hover:shadow-[0_25px_70px_rgba(10,10,10,0.09)] sm:p-9"
          >
            {/* Gold glow */}
            <div className="absolute right-0 top-0 h-40 w-40 translate-x-1/3 -translate-y-1/3 rounded-full bg-[var(--color-primary)]/[0.07] blur-3xl transition-transform duration-700 group-hover:scale-150" />

            <div className="relative flex gap-6">
              {/* Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-dark)] text-[var(--color-primary)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                <Icon size={20} />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                      {item.number}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--color-dark)]">
                      {item.title}
                    </h3>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-[var(--color-dark)]/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-primary)]"
                  />
                </div>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--text-color-muted)]">
                  {item.text}
                </p>
              </div>
            </div>

            {/* Bottom hover line */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--color-primary)] transition-all duration-700 group-hover:w-full" />
          </motion.div>
        );
      })}
    </div>
  </div>
      </div >
    </section >
  );
}