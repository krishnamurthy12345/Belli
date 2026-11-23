"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("motion/react");
var lucide_react_1 = require("lucide-react");
var stats = [
    {
        value: "22+",
        label: "Years of Experience",
        icon: lucide_react_1.ShieldCheck
    },
    {
        value: "1000+",
        label: "Investors Guided",
        icon: lucide_react_1.Users
    },
    {
        value: "₹50Cr+",
        label: "Investments Managed",
        icon: lucide_react_1.WalletCards
    },
];
function Stats() {
    return (React.createElement("section", { className: "border-y border-[var(--border-color)] bg-white py-8" },
        React.createElement("div", { className: "container-width" },
            React.createElement("div", { className: "grid grid-cols-1 divide-y divide-[#E2E8F0] md:grid-cols-3 md:divide-x md:divide-y-0" }, stats.map(function (stat, index) {
                var Icon = stat.icon;
                return (React.createElement(react_1.motion.div, { key: stat.label, initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: {
                        duration: 0.5,
                        delay: index * 0.1
                    }, className: "flex items-center justify-center gap-4 px-6 py-6 md:py-4" },
                    React.createElement("div", { className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--border-color)]/30 text-[var(--color-dark)]" },
                        React.createElement(Icon, { size: 20 })),
                    React.createElement("div", null,
                        React.createElement("p", { className: "text-xl font-bold tracking-tight text-[var(--color-dark)]" }, stat.value),
                        React.createElement("p", { className: "mt-0.5 text-xs font-medium text-[var(--text-color-muted)]" }, stat.label)),
                    React.createElement(lucide_react_1.ArrowUpRight, { size: 16, className: "ml-auto hidden text-[var(--color-primary)] sm:block" })));
            })))));
}
exports["default"] = Stats;
