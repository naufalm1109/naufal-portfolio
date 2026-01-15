"use client";

import { Mail, MapPin, Phone, Send, MessageCircle } from "lucide-react";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";

export default function Contact({ profile, lang, t }: { profile: any; lang: Lang; t: any }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const whatsappLink = `https://wa.me/${profile.phone.replace(/[^0-9]/g, "")}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = lang === "id" ? `Portfolio: pesan dari ${formData.name}` : `Portfolio: message from ${formData.name}`;
    const body = `${formData.message}\n\n—\n${formData.name}\n${formData.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    alert(t.contact.alert);
    setFormData({ name: "", email: "", message: "" });
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: profile.email },
    { icon: Phone, label: lang === "id" ? "Telepon" : "Phone", value: profile.phone },
    { icon: MapPin, label: lang === "id" ? "Lokasi" : "Location", value: profile.location },
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl text-center mb-12 text-gray-800">{t.contact.title}</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h3 className="text-2xl mb-6 text-gray-800">{t.contact.heading}</h3>
            <p className="text-gray-600 mb-8">{t.contact.desc}</p>

            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={24} className="text-blue-600" />
                    </div>
                    <div>
                      <div className="text-gray-800 mb-1">{info.label}</div>
                      <div className="text-gray-600">{info.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors">
                <MessageCircle size={20} />
                {t.contact.whatsapp}
              </a>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">{t.contact.form.name}</label>
                <input type="text" id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">{t.contact.form.email}</label>
                <input type="email" id="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2">{t.contact.form.message}</label>
                <textarea id="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" required></textarea>
              </div>

              <button type="submit" className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                <Send size={20} />
                {t.contact.form.send}
              </button>

              {/* <p className="text-xs text-gray-500 text-center">
                {lang === "id" ? "Form ini akan membuka email client (mailto) agar bisa deploy tanpa backend." : "This form uses mailto so you can deploy without a backend."}
              </p> */}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
