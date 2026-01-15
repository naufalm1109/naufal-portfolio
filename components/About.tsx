"use client";

import { Award, Briefcase, Users } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export default function About({ profile, lang, t }: { profile: any; lang: Lang; t: any }) {
  const stats = [
    { icon: Briefcase, label: lang === "id" ? "Pengalaman" : "Experience", value: `${profile.experiences.length}+` },
    { icon: Users, label: lang === "id" ? "Proyek" : "Projects", value: `${profile.projects.length}+` },
    { icon: Award, label: lang === "id" ? "Sertifikasi" : "Certifications", value: "1+" },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-800">{t.about.title}</h2>

        <div className="max-w-3xl mx-auto mb-12">
          <p className="text-gray-600 text-lg mb-4">
            {lang === "id"
              ? "Saya tertarik membangun aplikasi web yang rapi, cepat, dan mudah digunakan. Saya terbiasa mengerjakan fullstack: dari desain database, implementasi API, sampai tampilan antarmuka."
              : "I enjoy building clean, fast, and user-friendly web applications. I’m comfortable working fullstack—from database design and APIs to polished user interfaces."}
          </p>
          <p className="text-gray-600 text-lg">
            {lang === "id"
              ? "Saat ini saya fokus pada ekosistem Laravel/PHP, dan juga terbuka untuk stack modern seperti React/Next.js."
              : "Currently I focus on Laravel/PHP ecosystem, and I’m also open to modern stacks such as React/Next.js."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Icon size={32} className="text-blue-600" />
                </div>
                <div className="text-3xl mb-2 text-gray-800">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
