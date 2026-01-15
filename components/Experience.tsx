"use client";

import type { Lang } from "@/lib/i18n";

export default function Experience({ profile, lang }: { profile: any; lang: Lang }) {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-800">
          {lang === "id" ? "Pengalaman" : "Experience"}
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {profile.experiences.map((exp: any, idx: number) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div>
                  <h3 className="text-xl text-gray-800">{exp.role}</h3>
                  <div className="text-gray-600">{exp.company}</div>
                  <div className="text-gray-500 text-sm">{exp.location}</div>
                </div>
                <div className="text-sm text-gray-500 md:text-right">{exp.period}</div>
              </div>

              <ul className="mt-4 space-y-2">
                {exp.bullets.map((b: string, i: number) => (
                  <li key={i} className="text-gray-600 flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
