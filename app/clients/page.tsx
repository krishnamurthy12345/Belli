import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import {
  Users,
  ShieldCheck,
  TrendingUp,
  Building2,
  Stethoscope,
  Laptop,
  Briefcase,
  Rocket,
  Wallet,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "Our Esteemed Clients | Bellis Capital",
  description:
    "Meet Our Esteemed Clients, explore our verified track record of growth & stability, and see our preferred client profiles.",
};

const clients = [
  {
    name: "Shanmuga Hardware",
    category: "Commercial & Industrial Enterprise",
    description: "Long-standing corporate wealth management, treasury diversification, and strategic capital allocation.",
    icon: Building2,
    badge: "Enterprise",
  },
  {
    name: "4S Technology",
    category: "Technology & Software Solutions",
    description: "Corporate financial advisory, executive portfolio structuring, and long-term asset accumulation.",
    icon: Laptop,
    badge: "Tech & IT",
  },
  {
    name: "Dr. Gurumoorthy",
    category: "Medical Professional",
    description: "Personalized medical professional wealth architecture, tax-efficient investments, and retirement planning.",
    icon: Stethoscope,
    badge: "Healthcare",
  },
  {
    name: "Auditor Srinivasan",
    category: "Chartered Financial & Tax Advisory",
    description: "Collaborative wealth structuring, institutional portfolio review, and regulatory compliance alignment.",
    icon: Briefcase,
    badge: "Finance & Audit",
  },
  {
    name: "Balakrishnan – Sri Hari Knitters",
    category: "Textile & Manufacturing Pioneer",
    description: "Industrial capital preservation, generation-to-generation compounding, and cyclical liquidity management.",
    icon: Building2,
    badge: "Manufacturing",
  },
];

const trackRecords = [
  {
    symbol: "BANKNIFTY Derivatives Strategy",
    dates: "20 Feb 2026 to 29 Apr 2026",
    realizedPnl: "₹2,21,571.01",
    pnlValue: 221571,
    status: "Verified Profit",
    highlight: "Disciplined options hedging & monthly futures contract rolling.",
  },
  {
    symbol: "BANKNIFTY Systematic Alpha",
    dates: "20 Feb 2026 to 29 Apr 2026",
    realizedPnl: "₹5,01,890.09",
    pnlValue: 501890,
    status: "Verified Profit",
    highlight: "Multi-lot risk-managed execution with positive cash-flow realization.",
  },
  {
    symbol: "BANKNIFTY Positional Growth",
    dates: "20 Feb 2026 to 29 Apr 2026",
    realizedPnl: "₹3,02,203.10",
    pnlValue: 302203,
    status: "Verified Profit",
    highlight: "Controlled margin utilization with predefined stop-loss and profit targets.",
  },
];

const referralProfiles = [
  {
    title: "Medical Professionals (Doctors)",
    description: "Busy healthcare practitioners looking for hands-off, disciplined wealth creation and long-term financial security.",
    icon: Stethoscope,
  },
  {
    title: "IT Professionals",
    description: "Tech engineers, consultants, and leaders seeking systematic equity allocation to convert high active income into lasting wealth.",
    icon: Laptop,
  },
  {
    title: "Small & Medium Enterprises (SMEs)",
    description: "Business owners seeking treasury optimization, working capital parking, and promoter wealth diversification.",
    icon: Building2,
  },
  {
    title: "Startup Founders",
    description: "Entrepreneurs requiring institutional liquidity planning, equity diversification, and structured wealth preservation.",
    icon: Rocket,
  },
  {
    title: "Individuals Seeking Additional Income",
    description: "Investors looking to establish secondary income streams through disciplined capital market strategies.",
    icon: Wallet,
  },
];

export default function ClientsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* =========================================================
            HERO HEADER
        ========================================================= */}
        <section className="relative overflow-hidden bg-[var(--color-dark)] pt-32 pb-20 text-white">
          <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[var(--color-secondary)]/20 blur-[130px]" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[var(--color-primary)]/15 blur-[130px]" />

          <div className="container-width relative z-10 text-center">
            <div className="mx-auto mb-5 flex items-center justify-center gap-2">
              <span className="gold-line" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
                Trusted Relationships
              </span>
              <span className="gold-line" />
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              Our Esteemed <span className="text-[var(--color-primary)]">Clients</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              Partnering with visionary business owners, doctors, and professionals to build resilient legacies through structured capital compounding.
            </p>
          </div>
        </section>

        {/* =========================================================
            ESTEEMED CLIENTS GRID
        ========================================================= */}
        <section className="section-padding bg-[var(--color-light)]">
          <div className="container-width">
            <div className="mb-14 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
                Client Portfolio
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[var(--color-dark)] sm:text-4xl">
                Esteemed Business &amp; Professional Leaders
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-color-muted)]">
                We are privileged to manage and advise high-conviction portfolios for industry leaders.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {clients.map((client) => {
                const Icon = client.icon;
                return (
                  <div
                    key={client.name}
                    className="group relative flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-primary)]/40 hover:shadow-xl"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-dark)] text-white transition-transform group-hover:scale-105">
                          <Icon size={22} />
                        </div>
                        <span className="rounded-full bg-[var(--color-primary)]/10 px-3 py-1 text-[11px] font-bold text-[var(--color-primary)]">
                          {client.badge}
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-bold text-[var(--color-dark)]">
                        {client.name}
                      </h3>

                      <p className="mt-1 text-xs font-semibold text-[var(--color-secondary)]">
                        {client.category}
                      </p>

                      <p className="mt-4 text-sm leading-6 text-[var(--text-color-muted)]">
                        {client.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-color)] pt-4 text-xs font-medium text-[var(--color-dark)]">
                      <CheckCircle2 size={15} className="text-emerald-600" />
                      <span>Active Wealth Management Relationship</span>
                    </div>
                  </div>
                );
              })}

              {/* Your Logo / Brand Callout */}
              <div className="flex flex-col justify-between rounded-3xl bg-[var(--color-dark)] p-8 text-white shadow-xl">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
                    Join Our Esteemed Circle
                  </span>
                  <h3 className="mt-3 text-2xl font-bold">
                    Start Your Generational Wealth Journey
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/70">
                    Whether you are an enterprise founder or high-earning professional, Bellis Capital provides personalized advisory anchored in 22+ years of market wisdom.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[var(--color-primary)]/30 transition-all hover:bg-rose-600"
                >
                  <span>Book Confidential Consultation</span>
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            TRACK RECORD OF GROWTH & STABILITY
        ========================================================= */}
        <section className="section-padding bg-white border-t border-[var(--border-color)]">
          <div className="container-width">
            <div className="mb-14 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                Performance Verification
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[var(--color-dark)] sm:text-4xl">
                Track Record of Growth &amp; Stability
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[var(--text-color-muted)]">
                System-generated statement records demonstrating disciplined risk mitigation, controlled drawdown limits, and verified net realized performance.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {trackRecords.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-[var(--border-color)] bg-[var(--color-light)] p-7 shadow-sm transition-all hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--color-secondary)]">
                      <FileCheck2 size={16} />
                      Verified F&amp;O Statement
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[var(--color-dark)]">
                    {item.symbol}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--text-color-muted)]">
                    Period: {item.dates}
                  </p>

                  <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">
                      Net Realized Profit
                    </span>
                    <p className="mt-1 text-2xl font-black text-emerald-700">
                      +{item.realizedPnl}
                    </p>
                  </div>

                  <p className="mt-4 text-xs leading-5 text-[var(--text-color-muted)]">
                    {item.highlight}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center text-xs text-[var(--text-color-muted)]">
              Disclaimer: Derivatives and equity investments are subject to market risks. Past realized performance does not guarantee future results.
            </p>
          </div>
        </section>

        {/* =========================================================
            REFERRALS REQUIRED / PREFERRED PROFILES
        ========================================================= */}
        <section className="section-padding bg-[var(--color-light)] border-t border-[var(--border-color)]">
          <div className="container-width">
            <div className="mb-14 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
                Ideal Client Profiles
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[var(--color-dark)] sm:text-4xl">
                Referrals Required &amp; Who We Partner With
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-color-muted)]">
                Our specialized wealth frameworks are purpose-built for individuals in high-value growth sectors.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {referralProfiles.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-secondary)]/50 hover:shadow-md"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                        <Icon size={22} />
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-[var(--color-dark)]">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-xs leading-6 text-[var(--text-color-muted)]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-xs font-bold text-[var(--color-primary)]">
                      <span>Suitable for Bellis PMS/MF</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                );
              })}

              {/* Direct Referral CTA */}
              <div className="flex flex-col justify-between rounded-3xl border border-[var(--color-primary)]/40 bg-gradient-to-br from-[var(--color-primary)]/10 via-white to-white p-7 shadow-sm">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-white">
                    <Sparkles size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[var(--color-dark)]">
                    Know Someone Who Qualifies?
                  </h3>
                  <p className="mt-2.5 text-xs leading-6 text-[var(--text-color-muted)]">
                    Introduce your associates, colleagues, or business partners to institutional wealth management.
                  </p>
                </div>

                <a
                  href="https://wa.me/919488974620"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[var(--color-dark)] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-[var(--color-primary)]"
                >
                  <span>Connect on WhatsApp: +91 94889 74620</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
