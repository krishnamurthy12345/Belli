import type { Metadata } from "next";
import "./globals.css";
import ScrollToTop from "@/components/layout/ScrollToTop";

export const metadata: Metadata = {
  title: "Bellis Capital",
  description: "Bellis Capital - Wealth & Health",
  icons: {
    icon: [
      { url: "/images/bellis-logo.jpeg", type: "image/jpeg" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/images/bellis-logo.jpeg",
    apple: "/images/bellis-logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/bellis-logo.jpeg" type="image/jpeg" />
        <link rel="shortcut icon" href="/images/bellis-logo.jpeg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/images/bellis-logo.jpeg" />
      </head>
      <body>
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}