"use client";

import { Heart } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export default function Footer({ name, lang, t }: { name: string; lang: Lang; t: any }) {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="flex items-center justify-center gap-2">
          {t.footer.madeWith} {lang === "id" ? "oleh" : "by"} {name}
        </p>
        <p className="text-gray-400 mt-2 text-sm">© 2026 {t.footer.rights}</p>
      </div>
    </footer>
  );
}
