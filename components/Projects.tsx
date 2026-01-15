"use client";

import { ExternalLink, Github, Lock } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export default function Projects({ profile, lang, t }: { profile: any; lang: Lang; t: any }) {
  const projects = profile.projects;

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-800">{t.projects.title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project: any, index: number) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
              <div className="relative overflow-hidden h-56">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                {/* {project.status === "coming-soon" && (
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-gray-700 flex items-center gap-1 shadow">
                    <Lock size={14} />
                    {t.projects.comingSoon}
                  </div>
                )} */}
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl mb-2 text-gray-800">{project.title}</h3>
                  <span className="text-sm text-gray-500">{project.year}</span>
                </div>

                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag: string, tagIndex: number) => (
                    <span key={tagIndex} className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.links?.github?.trim() ? (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <Github size={18} />
                      <span className="text-sm">Code</span>
                    </a>
                  ) : null}

                  {project.links?.demo?.trim() ? (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <ExternalLink size={18} />
                      <span className="text-sm">Demo</span>
                    </a>
                    
                  ) : null}
                </div>

                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
