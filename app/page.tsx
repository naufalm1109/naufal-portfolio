"use client";

import { useMemo, useState } from "react";
import { profile } from "@/data/profile";
import type { Lang } from "@/lib/i18n";
import { copy } from "@/lib/i18n";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  const [lang, setLang] = useState<Lang>("id");
  const t = useMemo(() => copy[lang], [lang]);

  return (
    <div className="min-h-screen">
      <Header lang={lang} t={t} onToggleLang={() => setLang(lang === "id" ? "en" : "id")} />
      <Hero lang={lang} t={t} profile={profile} />
      <About lang={lang} t={t} profile={profile} />
      <Experience profile={profile} lang={lang} />
      <Education profile={profile} lang={lang} />
      <Skills lang={lang} t={t} profile={profile} />
      <Projects lang={lang} t={t} profile={profile} />
      <Contact lang={lang} t={t} profile={profile} />
      <Footer lang={lang} t={t} name={profile.name} />
    </div>
  );
}
