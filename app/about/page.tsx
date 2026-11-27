import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import InvestmentStrategy from "@/components/about/InvestmentStrategy";
import GoldenRules from "@/components/about/GoldenRules";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";

export const metadata = {
  title: "About Us | Bellis Capital",
  description:
    "Discover The Story of Bellis Capital, our 22+ years of market heritage, The Investment Strategy, and the Golden Rules of Investing.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* 1. Founder & The Story of Bellis Capital */}
        <OurStory />

        {/* 2. The Bellis Capital Investment Strategy & Compounding Criteria */}
        <InvestmentStrategy />

        {/* 3. Golden Rules of Investing (Buffett, Jhunjhunwala, Raamdeo Agrawal) */}
        <GoldenRules />

        {/* 4. Visual Experience & Philosophy Showcase */}
        <AboutHero />

        {/* 5. Link to Our Esteemed Clients */}
        <section className="section-padding bg-white border-t border-[var(--border-color)]">
          <div className="container-width">
            <div className="overflow-hidden rounded-3xl bg-[var(--color-dark)] p-8 text-white shadow-xl sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
                  <Users size={16} />
                  <span>Client Partnerships</span>
                </div>

                <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">
                  Meet Our Esteemed Clients
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base">
                  Discover how Bellis Capital partners with leading industrial enterprises, software pioneers, and medical leaders, backed by verified track records.
                </p>
              </div>

              <div className="mt-8 shrink-0 lg:mt-0">
                <Link
                  href="/clients"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[var(--color-primary)]/30 transition-all hover:bg-rose-600 hover:-translate-y-1"
                >
                  <span>View Our Esteemed Clients</span>
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
