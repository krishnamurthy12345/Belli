"use client";

import { useMemo, useState } from "react";
import { Calculator, Percent, Calendar, IndianRupee, PieChart } from "lucide-react";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const amountPresets = [
  { label: "₹5L", value: 500000 },
  { label: "₹10L", value: 1000000 },
  { label: "₹25L", value: 2500000 },
  { label: "₹50L", value: 5000000 },
];

const tenurePresets = [
  { label: "3 Yrs", value: 3 },
  { label: "5 Yrs", value: 5 },
  { label: "10 Yrs", value: 10 },
  { label: "15 Yrs", value: 15 },
];

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(1000000);
  const [interestRate, setInterestRate] = useState(10.5);
  const [tenureYears, setTenureYears] = useState(5);

  const calculation = useMemo(() => {
    const months = tenureYears * 12;
    const monthlyRate = interestRate / 12 / 100;

    if (monthlyRate === 0) {
      const monthlyEMI = Math.round(loanAmount / months);
      return {
        monthlyEMI,
        principal: loanAmount,
        totalInterest: 0,
        totalAmount: loanAmount,
        months,
        principalPercent: 100,
        interestPercent: 0,
      };
    }

    const factor = Math.pow(1 + monthlyRate, months);
    const monthlyEMI = Math.round(
      (loanAmount * monthlyRate * factor) / (factor - 1)
    );
    const totalAmount = monthlyEMI * months;
    const totalInterest = Math.max(0, totalAmount - loanAmount);

    const principalPercent = totalAmount > 0 ? (loanAmount / totalAmount) * 100 : 100;
    const interestPercent = totalAmount > 0 ? (totalInterest / totalAmount) * 100 : 0;

    return {
      monthlyEMI,
      principal: loanAmount,
      totalInterest,
      totalAmount,
      months,
      principalPercent,
      interestPercent,
    };
  }, [loanAmount, interestRate, tenureYears]);

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[var(--border-color)] bg-white p-6 shadow-[0_25px_70px_rgba(16,42,67,0.12)] sm:p-8">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[var(--color-primary)]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[var(--color-secondary)]/10 blur-3xl" />

      <div className="relative">
        {/* Header */}
        <div className="mb-7 flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
            <Calculator size={22} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-[var(--color-dark)] sm:text-2xl">
              EMI Calculator
            </h3>

            <p className="mt-1 text-sm leading-6 text-[var(--text-color-muted)]">
              Calculate your exact monthly EMI and total interest repayment.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* 1. Loan Amount */}
          <div>
            <div className="mb-2.5 flex items-center justify-between gap-4">
              <label className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-color-muted)]">
                <IndianRupee size={15} className="text-[var(--color-primary)]" />
                Loan Amount
              </label>

              <span className="text-lg font-bold text-[var(--color-dark)]">
                {formatCurrency(loanAmount)}
              </span>
            </div>

            <input
              type="range"
              min="50000"
              max="10000000"
              step="25000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[var(--border-color)] accent-[var(--color-primary)]"
            />

            <div className="mt-1.5 flex justify-between text-xs text-[var(--text-color-muted)]">
              <span>₹50,000</span>
              <span>₹1 Crore</span>
            </div>

            {/* Quick Presets */}
            <div className="mt-2.5 flex flex-wrap gap-2">
              {amountPresets.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => setLoanAmount(preset.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                    loanAmount === preset.value
                      ? "bg-[var(--color-primary)] text-white shadow-sm"
                      : "bg-slate-100 text-[var(--text-color-muted)] hover:bg-slate-200"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Interest Rate */}
          <div>
            <div className="mb-2.5 flex items-center justify-between gap-4">
              <label className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-color-muted)]">
                <Percent size={15} className="text-[var(--color-secondary)]" />
                Interest Rate (p.a)
              </label>

              <span className="text-lg font-bold text-[var(--color-dark)]">
                {interestRate}%
              </span>
            </div>

            <input
              type="range"
              min="5"
              max="20"
              step="0.25"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="h-2 w-full cursor-pointer rounded-full bg-[var(--border-color)] accent-[var(--color-secondary)]"
            />

            <div className="mt-1.5 flex justify-between text-xs text-[var(--text-color-muted)]">
              <span>5%</span>
              <span>20%</span>
            </div>
          </div>

          {/* 3. Tenure */}
          <div>
            <div className="mb-2.5 flex items-center justify-between gap-4">
              <label className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-color-muted)]">
                <Calendar size={15} className="text-[var(--color-primary)]" />
                Tenure (Years)
              </label>

              <span className="text-lg font-bold text-[var(--color-dark)]">
                {tenureYears} {tenureYears === 1 ? "Year" : "Years"}{" "}
                <span className="text-xs font-normal text-[var(--text-color-muted)]">
                  ({calculation.months} mos)
                </span>
              </span>
            </div>

            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[var(--border-color)] accent-[var(--color-primary)]"
            />

            <div className="mt-1.5 flex justify-between text-xs text-[var(--text-color-muted)]">
              <span>1 Year</span>
              <span>30 Years</span>
            </div>

            {/* Quick Presets */}
            <div className="mt-2.5 flex flex-wrap gap-2">
              {tenurePresets.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => setTenureYears(preset.value)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                    tenureYears === preset.value
                      ? "bg-[var(--color-primary)] text-white shadow-sm"
                      : "bg-slate-100 text-[var(--text-color-muted)] hover:bg-slate-200"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-[var(--color-dark)] p-6 text-white shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
                Monthly EMI
              </p>

              <p className="mt-1 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {formatCurrency(calculation.monthlyEMI)}
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[var(--color-primary)]">
              <PieChart size={24} />
            </div>
          </div>

          {/* Progress / Ratio Bar */}
          <div className="mb-2">
            <div className="mb-1.5 flex justify-between text-[11px] text-white/70">
              <span>Principal: {calculation.principalPercent.toFixed(0)}%</span>
              <span>Interest: {calculation.interestPercent.toFixed(0)}%</span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10 flex">
              <div
                className="h-full bg-[var(--color-secondary)] transition-all duration-500"
                style={{ width: `${calculation.principalPercent}%` }}
                title="Principal Amount"
              />
              <div
                className="h-full bg-[var(--color-primary)] transition-all duration-500"
                style={{ width: `${calculation.interestPercent}%` }}
                title="Total Interest"
              />
            </div>
          </div>

          {/* Breakdown Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
              <p className="text-[11px] text-white/60">Principal Amount</p>
              <p className="mt-1 text-sm font-bold text-white">
                {formatCurrency(calculation.principal)}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
              <p className="text-[11px] text-white/60">Total Interest</p>
              <p className="mt-1 text-sm font-bold text-[var(--color-primary)]">
                {formatCurrency(calculation.totalInterest)}
              </p>
            </div>

            <div className="col-span-2 rounded-xl border border-white/10 bg-white/5 p-3.5 sm:col-span-1">
              <p className="text-[11px] text-white/60">Total Payment</p>
              <p className="mt-1 text-sm font-bold text-white">
                {formatCurrency(calculation.totalAmount)}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[11px] leading-5 text-[var(--text-color-muted)]">
          This EMI calculator provides an illustrative estimate based on the standard Equated Monthly Installment formula. Actual lending terms, interest rates, and charges may vary by financial institution.
        </p>
      </div>
    </div>
  );
}
