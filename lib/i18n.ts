export type Lang = "id" | "en";

export const copy = {
  id: {
    nav: { home: "Beranda", about: "Tentang", skills: "Keahlian", projects: "Proyek", contact: "Kontak" },
    hero: { hello: "Halo, Saya", ctaContact: "Hubungi", ctaDownload: "Download CV" },
    about: { title: "Tentang Saya" },
    skills: { title: "Keahlian" },
    projects: { title: "Proyek Terbaru", comingSoon: "Coming soon" },
    contact: {
      title: "Hubungi Saya",
      heading: "Mari Bekerja Sama",
      desc: "Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang kolaborasi.",
      form: { name: "Nama", email: "Email", message: "Pesan", send: "Kirim Pesan" },
      alert: "Terima kasih! Pesan Anda telah dikirim.",
      whatsapp: "WhatsApp",
    },
    footer: { madeWith: "Dibuat ", rights: "All rights reserved." },
  },
  en: {
    nav: { home: "Home", about: "About", skills: "Skills", projects: "Projects", contact: "Contact" },
    hero: { hello: "Hi, I'm", ctaContact: "Contact", ctaDownload: "Download CV" },
    about: { title: "About Me" },
    skills: { title: "Skills" },
    projects: { title: "Featured Projects", comingSoon: "Coming soon" },
    contact: {
      title: "Get in Touch",
      heading: "Let's Work Together",
      desc: "I'm open to discussing new projects, creative ideas, or collaboration opportunities.",
      form: { name: "Name", email: "Email", message: "Message", send: "Send Message" },
      alert: "Thanks! Your message has been sent.",
      whatsapp: "WhatsApp",
    },
    footer: { madeWith: "Made", rights: "All rights reserved." },
  },
} as const;
