"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import MobileMenu from "./MobileMenu";

const navItems = [
  { label: "Stories", href: "/stories" },
  { label: "Work", href: "/work" },
  { label: "Projects", href: "/projects" },
  {
    label: "Consulting",
    href: "https://www.notion.so/Arnau-Gir-Product-Leader-2b3851ccc5858095a655c9810e6f2d32",
    external: true,
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full relative z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/">
          <Image
            src="/images/madly_favicon-300x300.png"
            alt="Arnau Giro"
            width={50}
            height={50}
          />
        </Link>

        <button
          className="flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-foreground transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-foreground transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-foreground transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      <MobileMenu
        isOpen={menuOpen}
        navItems={navItems}
        onClose={() => setMenuOpen(false)}
      />
    </header>
  );
}
