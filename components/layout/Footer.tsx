"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  Strategies: [
    { label: "About Bellis Capital", href: "/about" },
    { label: "The Investment Strategy", href: "/about#strategy" },
    { label: "Golden Rules of Investing", href: "/about#golden-rules" },
    { label: "Our Esteemed Clients", href: "/clients" },
  ],

  Education: [
    { label: "Multi-Asset SIPs", href: "/sip" },
    { label: "Mutual Funds & PMS", href: "/mutual-funds" },
    { label: "EMI Calculator", href: "/#journey" },
    { label: "Client Track Record", href: "/clients" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--color-dark)] text-white">
      {/* =====================================================
          BACKGROUND EFFECTS (Top Section)
      ====================================================== */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[350px] w-[350px] rounded-full bg-[var(--color-secondary)]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-[400px] w-[400px] rounded-full bg-[var(--color-primary)]/15 blur-[130px]" />

      {/* =====================================================
          1. MAIN FOOTER (Top Container)
      ====================================================== */}
      <div className="relative z-10 container-width">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1fr]">
          {/* BRAND */}
          <div>
            <Link
              href="/"
              aria-label="Bellis Capital Home"
              className="group inline-flex items-center gap-3"
            >
              <div className="relative">
                <div className="absolute -inset-2 rounded-2xl bg-[var(--color-primary)]/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-primary)]/30 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-all duration-300 group-hover:border-[var(--color-primary)]">
                  <Image
                    src="/images/bellis-logo.jpeg"
                    alt="Bellis Capital Logo"
                    fill
                    priority
                    sizes="56px"
                    className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div>
                <div className="text-xl font-extrabold leading-none tracking-tight text-white transition-colors duration-300 group-hover:text-[var(--color-primary)]">
                  BELLI&apos;S{" "}
                  <span className="font-serif font-semibold italic text-[var(--color-primary)] group-hover:text-white">
                    CAPITAL
                  </span>
                </div>
                <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--text-color-light)]">
                  Wealth and Health
                </div>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              SEBI-aligned wealth management and mutual fund advisory dedicated
              to systematic capital compounding and disciplined portfolio
              management.
            </p>

            <div className="mt-7 flex items-center gap-2">
              <span className="h-[2px] w-10 rounded-full bg-[var(--color-primary)]" />
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--color-secondary)]" />
            </div>

            <Link
              href="/contact#contact-details"
              className="group mt-7 inline-flex items-center gap-2 text-md font-semibold text-[var(--color-bg-light)] hover:text-[var(--color-primary)] hover:opacity-80"
            >
              Start a conversation
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* STRATEGIES */}
          <div>
            <h3 className="text-md font-bold uppercase tracking-[0.2em] text-[var(--bg-color-light)]">
              Company &amp; Strategy
            </h3>
            <ul className="mt-6 space-y-4">
              {footerLinks.Strategies.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center text-sm font-semibold text-white/70 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* EDUCATION */}
          <div>
            <h3 className="text-md font-bold uppercase tracking-[0.2em] text-[var(--bg-color-light)]">
              Education
            </h3>
            <ul className="mt-6 space-y-4">
              {footerLinks.Education.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex text-sm font-semibold text-white/70 transition-all duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* DIRECT ADVISORY */}
          <div>
            <h3 className="text-md font-bold uppercase tracking-[0.2em] text-[var(--bg-color-light)]">
              Direct Advisory
            </h3>
            <div className="mt-6 space-y-5">
              <a
                href="mailto:belliscapitalofficial@gmail.com"
                className="group flex items-start gap-3"
              >
                <Mail
                  size={17}
                  className="mt-0.5 shrink-0 text-[var(--color-primary)]"
                />
                <span className="break-all text-sm font-semibold leading-6 text-white/70 transition-colors duration-300 group-hover:text-white">
                  belliscapitalofficial@gmail.com
                </span>
              </a>

              <a
                href="tel:+919488974620"
                className="group flex items-center gap-3"
              >
                <Phone
                  size={17}
                  className="shrink-0 text-[var(--color-primary)]"
                />
                <span className="text-md text-white/70 transition-colors duration-300 group-hover:text-white">
                  +91 94889 74620
                </span>
              </a>

              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[var(--color-primary)]"
                />
                <p className="text-md leading-6 text-white/70">
                  Coimbatore
                  <br />
                  Tamil Nadu, India
                </p>
              </div>

              <Link
                href="/contact#contact-details"
                className="group inline-flex items-center gap-2 border-b border-[var(--color-primary)] pb-1 pt-2 text-sm font-bold uppercase tracking-[0.16em] text-[var(--color-bg-light)] transition-all duration-300 hover:border-white hover:text-[var(--color-primary)]"
              >
                Book Advisory Call
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* =====================================================
            FUNDSINDIA PARTNER PORTAL & QR CODE SECTION
        ====================================================== */}
        <div className="pb-12">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--color-primary)]/10 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-[var(--color-secondary)]/15 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center justify-between gap-8 md:flex-row">
              <div className="max-w-2xl text-center md:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-secondary)]/30 bg-[var(--color-secondary)]/10 px-3.5 py-1 text-xs font-semibold text-[var(--color-secondary)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-secondary)] animate-ping" />
                  Instant Digital Onboarding
                </div>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Start Investing in Mutual Funds{" "}
                  <span className="text-[var(--color-primary)]">Online in Minutes</span>
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/75">
                  Open your zero-paperwork mutual fund account via Bellis Capital&apos;s official FundsIndia partner portal. Scan the QR code with your smartphone camera or click below to get started.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                  <a
                    href="https://www.fundsindia.com/b/hdFekl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[var(--color-primary)]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[var(--color-dark)]"
                  >
                    <span>Open Free Account &amp; Invest</span>
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>

                  <span className="text-xs font-medium text-white/50">
                    Partner Portal: <strong className="text-white/80">fundsindia.com/b/hdFekl</strong>
                  </span>
                </div>
              </div>

              {/* QR Code Card */}
              <a
                href="https://www.fundsindia.com/b/hdFekl"
                target="_blank"
                rel="noopener noreferrer"
                title="Scan or click to open FundsIndia investment portal"
                className="group relative flex flex-col items-center rounded-2xl border border-white/20 bg-white p-4 shadow-2xl transition-all duration-300 hover:scale-105 hover:border-[var(--color-primary)]"
              >
                <div className="relative h-32 w-32 overflow-hidden rounded-xl bg-white sm:h-36 sm:w-36">
                  <Image
                    src="/images/fundsindia-qr.jpg"
                    alt="Scan FundsIndia QR Code to Invest Online - Bellis Capital"
                    fill
                    sizes="144px"
                    className="object-contain"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-dark)] group-hover:text-[var(--color-primary)]">
                    Scan with Phone Camera
                    <ArrowUpRight size={12} />
                  </span>
                  <p className="text-[9px] font-semibold text-slate-500">
                    FundsIndia Partner Gateway
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          2. DISCLAIMER & BOTTOM BAR (Separate Full-Width BG)
      ====================================================== */}
      {/* Change bg-[#070b14] or bg-black/40 to any custom variable/color you prefer */}
      <div className="relative z-10 border-t border-white/10 bg-white">
        <div className="container-width">
          {/* DISCLAIMER */}
          <div className="border-b border-white/10 py-4">
            <div className="rounded-2xl border border-black/10 bg-white/[0.03] p-5">
              <p className="text-justify text-[13px] leading-relaxed text-black">
                <span className="font-bold text-[var(--color-primary)]">
                  Disclaimer:
                </span>{" "}
                Mutual Fund investments are subject to market risks, read all
                scheme-related documents carefully. The information provided on
                this website is for educational and informational purposes only
                and does not constitute financial advice. Past performance is
                not indicative of future results.
              </p>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="flex flex-col gap-4 py-3 text-sm text-black/70 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <p>
                © {new Date().getFullYear()} Belli&apos;s Capital. All rights
                reserved.
              </p>

              <span className="text-black/20">|</span>

              <a
                href="https://www.gdinexus.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Powered by{" "}
                <span className="text-sm font-semibold text-black/50 hover:text-[var(--color-primary)]">
                  GDI Nexus
                </span>
              </a>
            </div>

            <div className="flex gap-6 text-sm">
              <Link
                href="/privacy-policy"
                className="transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}