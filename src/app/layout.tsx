import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-solar",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fiza Farhan",
  description:
    "Fiza Farhan — Founder & CEO of ORA Global Development Advisors, Member of the UN Secretary-General’s High-Level Panel on Women’s Economic Empowerment, two-time Forbes 30 Under 30 honoree, and pioneer of off-grid clean energy enterprises.",
  openGraph: {
    title: "Fiza Farhan",
    description:
      "From problems to possibilities — global strategic advisor, social entrepreneur, and advocate for inclusive green economies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="bg-[#fcfbf8] font-sans text-[#161513] antialiased selection:bg-[#161513] selection:text-[#fcfbf8]">
        {children}
      </body>
    </html>
  );
}
