"use client";

import { Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export default function Hero({ profile, lang, t }: { profile: any; lang: Lang; t: any }) {
  const whatsappLink = `https://wa.me/${profile.phone.replace(/[^0-9]/g, "")}`;

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-16">
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-64 h-64 rounded-full overflow-hidden shadow-2xl flex-shrink-0 bg-white">
            <img src="/profile.png" alt="Foto Profil" className="w-full h-full object-cover"/>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl mb-4 text-gray-800">
              {t.hero.hello} <span className="text-blue-600">{profile.name}</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-6">{profile.headline}</p>
            <p className="text-gray-600 mb-8 max-w-2xl">{profile.summary}</p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-8">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                <MessageCircle size={20} />
                {t.hero.ctaContact}
              </a>
              <a href="/cv.pdf" className="inline-flex items-center justify-center gap-2 bg-white text-gray-800 py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-shadow" download>
                <Download size={20} />
                {t.hero.ctaDownload}
              </a>
            </div>

            <div className="flex gap-4 justify-center md:justify-start">
              <a href={profile.github} target="_blank" rel="noreferrer" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow" aria-label="GitHub">
                <Github size={24} className="text-gray-700" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow" aria-label="LinkedIn">
                <Linkedin size={24} className="text-blue-600" />
              </a>
              <a href={`mailto:${profile.email}`} className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow" aria-label="Email">
                <Mail size={24} className="text-red-600" />
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow" aria-label="WhatsApp">
                <MessageCircle size={24} className="text-green-600" />
              </a>
            </div>

            <div className="mt-6 text-sm text-gray-500">{profile.location}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
