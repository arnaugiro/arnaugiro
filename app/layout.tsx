import type { Metadata } from "next";
import { Domine, Inter } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Shell from "@/components/Shell";

const domine = Domine({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-domine",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const title = "Arnau Giró";
const description =
  "I build fintech products, mostly in Africa. Outside work, curiosity and randomness take me from one project to the next.";

export const metadata: Metadata = {
  metadataBase: new URL("https://arnaugiro.com"),
  title: { default: title, template: "%s – Arnau Giró" },
  description,
  authors: [{ name: "Arnau Giró" }],
  creator: "Arnau Giró",
  openGraph: {
    title,
    description,
    url: "https://arnaugiro.com",
    siteName: "Arnau Giró",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", creator: "@arnaugiro" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${domine.variable} ${inter.variable}`}>
      <body>
        <GoogleAnalytics />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
