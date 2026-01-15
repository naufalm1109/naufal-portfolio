export const profile = {
  name: "Muhammad Naufal Maulana",
  location: "Semarang, Jawa Tengah, Indonesia",
  phone: "+6285389768789",
  email: "naufalm653@gmail.com",
  linkedin: "https://linkedin.com/in/m-naufal-maulana",
  github: "https://github.com/naufalm1109", // TODO: ganti dengan akun kamu
  headline:
    "Fresh Graduate Informatics Engineering — Fullstack Web (Laravel/PHP) & Mobile (Kotlin/Flutter)",
  summary:
    "Fresh Graduate of Informatics Engineering from Dian Nuswantoro University (GPA 3.31/4.00). Experienced in Web Development (Laravel, React), Mobile Development (Kotlin & Flutter), and Machine Learning. Holds an official Web Developer certification (BNSP) and participated in Bangkit Academy as a Mobile Developer.",
  experiences: [
    {
      company:
        "Cabang Dinas Pendidikan Wilayah I Dinas Pendidikan dan Kebudayaan Provinsi Jawa Tengah",
      location: "Semarang, Indonesia",
      role: "Intern - Fullstack Development",
      period: "Sep 2024 - Oct 2024",
      bullets: [
        "Developed a CRUD-based website for data upload and management.",
        "Designed database structure and implemented user-friendly interfaces.",
        "Ensured proper functionality to support administrative workflows.",
      ],
    },
    {
      company: "PT DES Teknologi Informasi",
      location: "Semarang, Indonesia",
      role: "Associate Mobile Programmer",
      period: "Oct 2025 - Nov 2025",
      bullets: [
        "Created and developed mobile applications according to needs.",
        "Worked with multimedia application development and multiple languages.",
        "Monitored application performance to ensure stability.",
      ],
    },
  ],
  education: [
    {
      school: "Dian Nuswantoro University",
      degree: "Bachelor of Informatics Engineering",
      period: "Sep 2021 - Jul 2025",
      notes: [
        "GPA 3.31/4.00",
        "Thesis published in SINKRON (SINTA 3): Comparative Analysis of Ensembles for Diabetes Classification.",
        "Certified Web Developer (Laravel) — BNSP.",
        "Bangkit Academy (Mobile Development - Kotlin): built Animal Peek.",
      ],
    },
  ],
  skills: {
    categories: [
      { key: "frontend", title: "Frontend Development", items: ["React", "TypeScript", "Tailwind CSS", "Next.js"], color: "bg-blue-100 text-blue-600", icon: "Code" },
      { key: "backend", title: "Backend Development", items: ["Laravel", "PHP", "REST API", "MySQL"], color: "bg-green-100 text-green-600", icon: "Database" },
      { key: "tools", title: "Tools & Workflow", items: ["VS Code", "Postman", "Git", "Docker (basic)"], color: "bg-purple-100 text-purple-600", icon: "Wrench" },
      { key: "other", title: "Other", items: ["Flutter (basic)", "Kotlin (basic)", "Python (ML)"], color: "bg-orange-100 text-orange-600", icon: "Layers" },
    ] as const,
  },
  projects: [
    { title: "DoctorAppointmentSystem", year: "2025", description: "Appointment system built with Laravel.", tags: ["Laravel", "PHP", "MySQL"], image: "/policare.png", links: { github: "https://github.com/naufalm1109/PoliCare"}, status: "coming-soon" },
    { title: "CRUD Web for Data Upload & Verification", year: "2024", description: "CRUD web app for document upload & management (Native PHP).", tags: ["PHP", "CRUD", "MySQL"], image: "/magang.png", links: { github: ""},status: "coming-soon" },
  ],
} as const;
