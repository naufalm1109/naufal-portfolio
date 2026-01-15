"use client";

import { Menu, X, Languages } from "lucide-react";
import { useMemo, useState } from "react";
import type { Lang } from "@/lib/i18n";

export default function Header({
  lang,
  t,
  onToggleLang,
}: {
  lang: Lang;
  t: any;
  onToggleLang: () => void;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = useMemo(
    () => [
      { label: t.nav.home, href: "#home" },
      { label: t.nav.about, href: "#about" },
      { label: t.nav.skills, href: "#skills" },
      { label: t.nav.projects, href: "#projects" },
      { label: t.nav.contact, href: "#contact" },
    ],
    [t]
  );

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm shadow-sm z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="#home" className="text-2xl font-bold text-gray-800">
            Portfolio
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <ul className="flex items-center gap-8">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-gray-600 hover:text-gray-900 transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Language Toggle */}
            <button
              onClick={onToggleLang}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors"
              aria-label="Toggle language"
            >
              <Languages size={18} />
              <span className="text-sm">{lang === "id" ? "ID" : "EN"}</span>
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onToggleLang}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors"
              aria-label="Toggle language"
            >
              <Languages size={18} />
            </button>

            <button
              className="text-gray-600 hover:text-gray-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4">
            <ul className="space-y-4">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block text-gray-600 hover:text-gray-900 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 text-sm text-gray-500">
              {lang === "id" ? "Bahasa" : "Language"}:{" "}
              <span className="font-medium text-gray-700">{lang === "id" ? "Indonesia" : "English"}</span>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
