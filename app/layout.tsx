import type { Metadata } from "next";
import { Domine, Inter, Roboto_Slab } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const domine = Domine({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-domine",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto-slab",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arnaugiro.com"),
  title: {
    default: "Arnau Giró – Product Leader building fintech in Africa",
    template: "%s – Arnau Giró",
  },
  description:
    "10+ years building fintech B2B and API products in Africa. Head of Product at AZA Finance. Expertise in cross-border payments, API strategy, and scaling product teams.",
  keywords: [
    "Arnau Giró",
    "Product Leader",
    "Fintech",
    "Africa",
    "B2B",
    "API",
    "AZA Finance",
    "Product Management",
    "Cross-border Payments",
  ],
  authors: [{ name: "Arnau Giró" }],
  creator: "Arnau Giró",
  openGraph: {
    title: "Arnau Giró – Product Leader building fintech in Africa",
    description:
      "10+ years building fintech B2B and API products in Africa. Head of Product at AZA Finance.",
    url: "https://arnaugiro.com",
    siteName: "Arnau Giró",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Arnau Giró – Product Leader building fintech in Africa",
    description:
      "10+ years building fintech B2B and API products in Africa. Head of Product at AZA Finance.",
    creator: "@arnaugiro",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${domine.variable} ${inter.variable} ${robotoSlab.variable}`}
    >
      <body className="min-h-screen">
        <GoogleAnalytics />
        <Header />
        <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
