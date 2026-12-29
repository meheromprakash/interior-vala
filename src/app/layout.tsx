import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "INTERIORVALA | Shape Your Living Space — Vadodara",
  description:
    "Discover thoughtfully designed residential interiors with INTERIORVALA. Explore modern interior design, functional spaces and beautiful home transformations in Vadodara.",
  icons: {
    icon: "/logo.png",
  },
  keywords: [
    "INTERIORVALA",
    "Interior Design Studio",
    "Vadodara",
    "Gujarat",
    "Residential Interiors",
    "Modular Kitchens",
    "Space Planning",
    "Home Renovation",
  ],
  openGraph: {
    title: "INTERIORVALA | Shape Your Living Space — Vadodara",
    description:
      "Creating Homes That Inspire Living. Thoughtfully designed residential interiors in Vadodara, Gujarat.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F7F5F0] text-[#252821] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
