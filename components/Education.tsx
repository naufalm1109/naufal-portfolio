"use client";

import type { Lang } from "@/lib/i18n";

export default function Education({ profile, lang }: { profile: any; lang: Lang }) {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-800">
          {lang === "id" ? "Pendidikan" : "Education"}
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {profile.education.map((edu: any, idx: number) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                <div>
                  <h3 className="text-xl text-gray-800">{edu.school}</h3>
                  <div className="text-gray-600">{edu.degree}</div>
                </div>
                <div className="text-sm text-gray-500 md:text-right">{edu.period}</div>
              </div>

              <ul className="mt-4 space-y-2">
                {edu.notes.map((n: string, i: number) => (
                  <li key={i} className="text-gray-600 flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span>{n}</span>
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
