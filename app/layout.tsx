import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SiteEffects } from "../components/SiteEffects";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const title = "Rakesh NV — Flutter Developer & Software Engineer";
const description =
  "Rakesh NV is a Flutter developer and software engineer who designs, builds and ships Android apps: Arrow Escape, Nekar Okkoota Matrimony and Quick Doc.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://rakeshnv.dev"),
  alternates: { canonical: "/" },
  authors: [{ name: "Rakesh NV" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Rakesh NV",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  keywords: [
    "Rakesh NV",
    "Flutter Developer",
    "Software Engineer",
    "Mobile App Developer",
    "Dart",
    "Firebase",
    "Supabase",
    "RevenueCat",
    "Arrow Escape",
    "Nekar Okkoota Matrimony",
    "Quick Doc",
  ],
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="backdrop" aria-hidden="true">
          <div className="backdrop-glow backdrop-glow--warm" />
          <div className="backdrop-glow backdrop-glow--cool" />
          <div className="backdrop-grid" />
          <div className="backdrop-noise" />
        </div>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
