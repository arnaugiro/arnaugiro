import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Arnau Giró. Available for product consulting, speaking, and collaboration.",
  openGraph: {
    title: "Contact – Arnau Giró",
    description: "Get in touch with Arnau Giró for product consulting and collaboration.",
  },
};

export default function ContactPage() {
  return (
    <div className="text-center py-16">
      <span
        className="text-3xl font-bold font-[family-name:var(--font-heading)]"
        style={{ letterSpacing: "0.02em" }}
      >
        <span style={{ color: "#e8488b" }}>h</span>
        <span style={{ color: "#43acf1" }}>e</span>
        <span style={{ color: "#f3e941" }}>y</span>
        <span>@arnaugiro.com</span>
      </span>
    </div>
  );
}
