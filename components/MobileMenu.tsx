"use client";

import Link from "next/link";

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

interface MobileMenuProps {
  isOpen: boolean;
  navItems: NavItem[];
  onClose: () => void;
}

export default function MobileMenu({
  isOpen,
  navItems,
  onClose,
}: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <nav className="absolute left-0 right-0 bg-white px-6 pb-6 shadow-md font-[family-name:var(--font-roboto-slab)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-center md:gap-6 gap-4">
        {navItems.map((item) =>
          item.external ? (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg"
              onClick={onClose}
            >
              {item.label}
            </a>
          ) : (
            <Link
              key={item.label}
              href={item.href}
              className="text-lg"
              onClick={onClose}
            >
              {item.label}
            </Link>
          )
        )}
      </div>
    </nav>
  );
}
