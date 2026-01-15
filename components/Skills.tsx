"use client";

import type { Lang } from "@/lib/i18n";
import { Code, Database, Wrench, Layers } from "lucide-react";

const iconMap: Record<string, any> = { Code, Database, Wrench, Layers };

export default function Skills({ profile, lang, t }: { profile: any; lang: Lang; t: any }) {
  const categories = profile.skills.categories;

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-800">{t.skills.title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category: any, index: number) => {
            const Icon = iconMap[category.icon] ?? Code;
            return (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className={`inline-flex items-center justify-center w-14 h-14 ${category.color} rounded-lg mb-4`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl mb-4 text-gray-800">{category.title}</h3>
                <ul className="space-y-2">
                  {category.items.map((skill: string, skillIndex: number) => (
                    <li key={skillIndex} className="text-gray-600 flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
