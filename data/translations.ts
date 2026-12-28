export type Language = "en" | "id";

export interface TranslationSchema {
  ui: {
    skipLink: string;
    mainNav: string;
    navigation: string;
    menu: string;
    close: string;
    opensNewTab: string;
    switchLanguage: string;
    lightTheme: string;
    darkTheme: string;
    showNextPhoto: string;
    eventPhoto: string;
    coreSkill: string;
    verifiedProfile: string;
    profilePhoto: string;
    knightAvatar: string;
    toggleProfile: string;
    breakKnight: string;
    breakKnightHint: string;
    technologiesAt: (organization: string) => string;
    page: (number: number) => string;
    notFound: string;
    notFoundDescription: string;
  };
  site: {
    role: string;
    tagline: string;
    location: string;
    workPreference: string;
    availabilityLabel: string;
    availabilityDetail: string;
    resumeUpdatedAt: string;
  };
  nav: {
    work: string;
    about: string;
    skills: string;
    experience: string;
    github: string;
    contact: string;
  };
  hero: {
    badge: string;
    viewWork: string;
    viewResume: string;
    github: string;
    contactMe: string;
    locationLabel: string;
    preferenceLabel: string;
    statusLabel: string;
  };
  selectedWork: {
    label: string;
    heading: string;
    intro: string;
    viewAll: string;
  };
  about: {
    label: string;
    heading: string;
    intro: string;
    p1: string;
    p2: string;
    p3: string;
    eventsLabel: string;
    eventsHeading: string;
    eventsIntro: string;
    next: string;
    highlights: {
      h1: { label: string; value: string; detail: string };
      h2: { label: string; value: string; detail: string };
      h3: { label: string; value: string; detail: string };
      h4: { label: string; value: string; detail: string };
    };
  };
  skills: {
    label: string;
    heading: string;
    intro: string;
    example: string;
    legend: string;
    groupTitles: Record<string, string>;
    groups: {
      frontend: string;
      backend: string;
      database: string;
      mobile: string;
      tools: string;
    };
  };
  experience: {
    label: string;
    heading: string;
    intro: string;
    /** Label untuk daftar produk yang tayang dari sebuah peran. */
    shipped: string;
    items: Array<{
      role: string;
      kind: string;
      period: string;
      summary: string;
      achievements: string[];
    }>;
  };
  github: {
    label: string;
    heading: string;
    introLive: string;
    introStatic: string;
    openProfile: string;
    publicRepos: string;
    followers: string;
    following: string;
    featured: string;
    recent: string;
    notice: string;
    avatarAlt: (name: string) => string;
    chartAlt: (name: string) => string;
    contributionCount: (count: number) => string;
    contributionSummary: (name: string) => string;
    primaryLanguage: string;
    stars: string;
    forks: string;
    updated: string;
    liveDemo: string;
  };
  contact: {
    label: string;
    heading: string;
    intro: string;
    downloadCv: string;
    cvUpdated: string;
    allLinks: string;
  };
  footer: {
    quote: string;
    copyright: string;
    visits: (count: string) => string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    ui: {
      skipLink: "Skip to main content",
      mainNav: "Main Navigation",
      navigation: "Navigation",
      menu: "Menu",
      close: "Close",
      opensNewTab: "(opens in new tab)",
      switchLanguage: "Switch to Bahasa Indonesia",
      lightTheme: "Switch to light theme",
      darkTheme: "Switch to dark theme",
      showNextPhoto: "Show next photo",
      eventPhoto: "Event photo",
      coreSkill: "core skill",
      verifiedProfile: "Verified profile",
      profilePhoto: "Profile photo",
      knightAvatar: "Jousting knight avatar",
      toggleProfile: "Toggle profile view",
      breakKnight: "Break the 3D chess knight apart",
      breakKnightHint: "Click to break",
      technologiesAt: (organization) => `Technologies at ${organization}`,
      page: (number) => `Page ${number}`,
      notFound: "Page not found",
      notFoundDescription: "The link may be incorrect, or the page may have moved. You can browse all projects in the archive.",
    },
    site: {
      role: "Full-Stack Web Developer",
      tagline:
        "I'm a full-stack web developer building web applications and backend systems with Laravel, Next.js, CodeIgniter, and MySQL, with practical experience in building production HR systems and mentoring student developers.",
      location: "Jakarta, Indonesia",
      workPreference: "On-site / Hybrid",
      availabilityLabel: "Available for opportunities",
      availabilityDetail: "Full-time · Junior to Mid-level",
      resumeUpdatedAt: "August 2026",
    },
    nav: {
      work: "Work",
      about: "About",
      skills: "Skills",
      experience: "Experience",
      github: "GitHub",
      contact: "Contact",
    },
    hero: {
      badge: "Portfolio · Full-Stack Web Developer",
      viewWork: "View Selected Work",
      viewResume: "View Resume",
      github: "GitHub",
      contactMe: "Contact Me",
      locationLabel: "Location",
      preferenceLabel: "Preference",
      statusLabel: "Status",
    },
    selectedWork: {
      label: "Selected Work",
      heading: "Selected projects I've built",
      intro: "Each project features a detailed case study explaining the context, engineering decisions, and technical implementation details.",
      viewAll: "View all projects",
    },
    about: {
      label: "About Me",
      heading: "Background & Engineering Focus",
      intro: "Brief background, developer community engagement, and tech conference & workshop documentation.",
      p1: "I am a Full-Stack Web Developer who not only loves crafting clean code, but is also passionate about continuous learning through tech communities and developer summits.",
      p2: "I actively attend various tech conferences, seminars, and developer workshops—such as Qwen x buildclub.ai Summit, OpenClaw Meetup JKT #1, TiDB x Buildclub.ai Meetup, mem9 Build Night, Build with TRAE @Jakarta, and Claude Indonesia Community Launch—to stay at the forefront of AI, distributed data architecture, modern web performance, and software engineering best practices.",
      p3: "For me, attending tech events is the best way to connect with industry practitioners, exchange ideas on problem-solving, and absorb best practices that I directly apply to production-grade applications.",
      eventsLabel: "Tech Events",
      eventsHeading: "Tech Conferences & Summits",
      eventsIntro: "Expanding software engineering perspectives through active presence at tech summits, AI workshops, and developer meetups. Click the photo deck to cycle through photos.",
      next: "Next",
      highlights: {
        h1: { label: "Core Focus", value: "Full-Stack Web Dev", detail: "Laravel, Next.js, React, TypeScript, PHP & MySQL." },
        h2: { label: "Community & Events", value: "Tech Summits & Meetups", detail: "Regular attendee at AI & web developer conferences." },
        h3: { label: "Engineering Standards", value: "Clean Code & Performance", detail: "Modular system design and precision UI/UX." },
        h4: { label: "Availability", value: "Full-Time Roles", detail: "Open for On-site / Hybrid positions in Jakarta." },
      },
    },
    skills: {
      label: "Skills & Stack",
      heading: "Technologies & Engineering Tools",
      intro: "Technologies used across production systems and real-world applications.",
      example: "Example",
      legend: "= core skills & primary tech stack.",
      groupTitles: {},
      groups: {
        frontend: "Crafting clean, responsive, and high-performance UI from scratch and modern frameworks.",
        backend: "Production experience across PHP and Node.js ecosystems—building REST APIs and server-side architectures.",
        database: "Designing relational schemas, complex queries, and integrating cloud BaaS solutions.",
        mobile: "Building cross-platform and native mobile applications.",
        tools: "Daily toolkit for version control, API testing, dev environments, deployment, and workflow automation.",
      },
    },
    experience: {
      label: "Experience",
      heading: "Work & Engineering History",
      intro: "Ordered chronologically. Demonstrating measurable impact, production delivery, and technical growth.",
      shipped: "Live work",
      items: [
        {
          role: "Full Stack Developer Intern",
          kind: "Internship",
          period: "Aug 2026 — Feb 2027",
          summary:
            "Contributed to the development and optimization of web-based enterprise ecosystems and digital career platforms under IndoKerja.id (PT Bintang Pitu Global).",
          achievements: [
            "Developed and maintained responsive web applications and company platform interfaces, covering B2B SaaS modules (Enterprise ERP, HRIS, Smart CRM, and Omni-channel POS).",
            "Built and integrated RESTful APIs, database schemas, and front-end components using modern web technologies (React, Next.js, TypeScript, Tailwind CSS, and PostgreSQL).",
            "Collaborated closely with the engineering team to translate operational business requirements into clean, scalable, and user-friendly web solutions.",
          ],
        },
        {
          role: "IT Instructor",
          kind: "Internship",
          period: "Oct 2025 — Jan 2026",
          summary: "Taught core computer science concepts and web development to vocational high school students for a full semester—from algorithm fundamentals to building end-to-end applications.",
          achievements: [
            "Mentored students in building functional web applications with Laravel 11, covering CRUD, authentication, routing, migrations, and relational database design following industry standards.",
            "Designed a structured curriculum and learning path from scratch combining fundamental logic, data structures, and hands-on coding exercises.",
            "Facilitated intensive debugging & pair programming sessions to cultivate algorithmic problem-solving mindsets.",
          ],
        },
        {
          role: "Junior Web Developer",
          kind: "Full-time",
          period: "Jul — Oct 2025",
          summary: "Developed a production HR attendance and employee management system from scratch, transforming manual administrative processes into an automated, centralized digital platform.",
          achievements: [
            "Architected and deployed a web-based HR system (CodeIgniter 3 + MySQL + jQuery) for daily attendance tracking and employee records.",
            "Automated monthly attendance report generation previously handled manually—reducing HR administrative workload by 80% (from hours to minutes).",
            "Implemented onboarding modules, employee profiles, and real-time reporting dashboards with zero downtime.",
          ],
        },
      ],
    },
    github: {
      label: "Building in Public",
      heading: "GitHub Activity",
      introLive: "Fetched directly from GitHub API and refreshed automatically every few hours.",
      introStatic: "Featured open source repositories showcasing development practices.",
      openProfile: "Open Profile",
      publicRepos: "Public Repositories",
      followers: "Followers",
      following: "Following",
      featured: "Featured Repositories",
      recent: "Recently Updated",
      notice: "Private repository contributions are excluded. Showing public activity on ",
      avatarAlt: (name) => `GitHub profile picture for ${name}`,
      chartAlt: (name) => `GitHub contribution graph for ${name} over the last 12 months`,
      contributionCount: (count) => `${count.toLocaleString("en-US")} ${count === 1 ? "contribution" : "contributions"} in the last year`,
      contributionSummary: (name) => `Contributions in the last year on github.com/${name}`,
      primaryLanguage: "Primary language",
      stars: "Stars",
      forks: "Forks",
      updated: "Updated",
      liveDemo: "Live Demo",
    },
    contact: {
      label: "Contact",
      heading: "Have an open role, project, or collaboration? Let's talk.",
      intro: "The fastest way to reach me is via email—I usually reply within 24 hours. Feel free to check out my LinkedIn and CV for background details.",
      downloadCv: "Download CV",
      cvUpdated: "CV updated",
      allLinks: "All Links",
    },
    footer: {
      quote: "Repetition until it becomes technique.",
      copyright: "Built with Next.js & Tailwind CSS",
      visits: (count) => `Visits: ${count}`,
    },
  },
  id: {
    ui: {
      skipLink: "Lompat ke konten utama",
      mainNav: "Navigasi Utama",
      navigation: "Navigasi",
      menu: "Menu",
      close: "Tutup",
      opensNewTab: "(terbuka di tab baru)",
      switchLanguage: "Ganti ke bahasa Inggris",
      lightTheme: "Ganti ke tema terang",
      darkTheme: "Ganti ke tema gelap",
      showNextPhoto: "Tampilkan foto berikutnya",
      eventPhoto: "Foto acara",
      coreSkill: "keahlian inti",
      verifiedProfile: "Profil terverifikasi",
      profilePhoto: "Foto profil",
      knightAvatar: "Avatar ksatria bertombak",
      toggleProfile: "Ganti tampilan profil",
      breakKnight: "Pecahkan kuda catur 3D",
      breakKnightHint: "Klik untuk memecah",
      technologiesAt: (organization) => `Teknologi yang digunakan di ${organization}`,
      page: (number) => `Halaman ${number}`,
      notFound: "Halaman tidak ditemukan",
      notFoundDescription: "Tautannya mungkin salah atau halamannya sudah dipindahkan. Kamu bisa melihat semua proyek di arsip.",
    },
    site: {
      role: "Full-Stack Web Developer",
      tagline:
        "Saya seorang full-stack web developer yang membangun aplikasi web dan sistem backend dengan Laravel, Next.js, CodeIgniter, dan MySQL, dengan pengalaman praktis membangun sistem HR produksi dan membimbing siswa pengembang.",
      location: "Jakarta, Indonesia",
      workPreference: "On-site / Hybrid",
      availabilityLabel: "Tersedia untuk peluang kerja",
      availabilityDetail: "Full-time · Junior hingga Mid-level",
      resumeUpdatedAt: "Agustus 2026",
    },
    nav: {
      work: "Karya",
      about: "Tentang",
      skills: "Keahlian",
      experience: "Pengalaman",
      github: "GitHub",
      contact: "Kontak",
    },
    hero: {
      badge: "Portfolio · Full-Stack Web Developer",
      viewWork: "Lihat Karya Pilihan",
      viewResume: "Lihat Resume",
      github: "GitHub",
      contactMe: "Hubungi Saya",
      locationLabel: "Lokasi",
      preferenceLabel: "Preferensi",
      statusLabel: "Status",
    },
    selectedWork: {
      label: "Karya Pilihan",
      heading: "Beberapa hal yang saya bangun",
      intro: "Setiap proyek memiliki halaman studi kasus lengkap yang menjelaskan konteks, keputusan teknis, dan detail implementasinya.",
      viewAll: "Lihat semua proyek",
    },
    about: {
      label: "Tentang Saya",
      heading: "Latar Belakang & Fokus Rekayasa",
      intro: "Latar belakang singkat, keterlibatan komunitas pengembang, dan dokumentasi konferensi & workshop teknologi.",
      p1: "Saya adalah seorang Full-Stack Web Developer yang tidak hanya aktif menulis kode bersih, tetapi juga bersemangat untuk terus berkembang lewat komunitas dan event teknologi.",
      p2: "Saya rutin mengikuti berbagai tech conference, seminar, dan workshop pengembang—seperti Qwen x buildclub.ai Summit, OpenClaw Meetup JKT #1, TiDB x Buildclub.ai Meetup, mem9 Build Night, Build with TRAE @Jakarta, dan Claude Indonesia Community Launch—untuk memperluas wawasan mengenai AI, arsitektur data terdistribusi, performa web modern, dan tren rekayasa perangkat lunak terbaru.",
      p3: "Bagi saya, menghadiri event teknologi adalah cara terbaik untuk berdiskusi dengan praktisi industri, bertukar pikiran tentang problem-solving, serta menyerap praktik terbaik yang langsung saya terapkan pada proyek-proyek produksi yang saya bangun.",
      eventsLabel: "Dokumentasi Event",
      eventsHeading: "Konferensi & Summit Teknologi",
      eventsIntro: "Meningkatkan keterampilan rekayasa perangkat lunak melalui kehadiran di berbagai tech summit, workshop AI, dan meetup developer. Klik tumpukan foto untuk melihat foto selanjutnya.",
      next: "Lanjut",
      highlights: {
        h1: { label: "Fokus Utama", value: "Full-Stack Web Dev", detail: "Laravel, Next.js, React, TypeScript, PHP & MySQL." },
        h2: { label: "Komunitas & Event", value: "Tech Summits & Meetups", detail: "Rutin menghadiri konferensi AI & web developer." },
        h3: { label: "Prinsip Kerja", value: "Kode Bersih & Performa", detail: "Struktur arsitektur modular dan UI/UX presisi." },
        h4: { label: "Status Ketersediaan", value: "Peran Full-Time", detail: "Terbuka untuk posisi On-site / Hybrid di Jakarta." },
      },
    },
    skills: {
      label: "Keahlian & Stack",
      heading: "Teknologi & Alat Rekayasa",
      intro: "Teknologi yang benar-benar pernah saya pakai di proyek nyata dan sistem produksi.",
      example: "Contoh",
      legend: "= keahlian inti dan teknologi utama.",
      groupTitles: {
        "Database & Cloud": "Basis Data & Cloud",
        Mobile: "Aplikasi Seluler",
        "Tools & Ecosystem": "Alat & Ekosistem",
      },
      groups: {
        frontend: "Nyaman membangun UI yang rapi, responsif, dan performan dari nol maupun dengan framework.",
        backend: "Pengalaman produksi di ekosistem PHP maupun Node.js—membangun REST API dan arsitektur server-side.",
        database: "Merancang skema relasional, query kompleks, serta integrasi layanan cloud BaaS.",
        mobile: "Membangun aplikasi mobile cross-platform dan native.",
        tools: "Alat sehari-hari untuk versioning, pengujian API, lingkungan pengembangan, deployment, dan otomatisasi.",
      },
    },
    experience: {
      label: "Pengalaman",
      heading: "Riwayat Kerja & Rekayasa",
      intro: "Diurutkan dari yang terbaru. Menunjukkan dampak terukur, pengiriman sistem produksi, dan pertumbuhan teknis.",
      shipped: "Hasil yang tayang",
      items: [
        {
          role: "Full Stack Developer Intern",
          kind: "Magang",
          period: "Agu 2026 — Feb 2027",
          summary:
            "Terlibat dalam pengembangan dan optimasi ekosistem enterprise berbasis web serta platform karier digital di bawah IndoKerja.id (PT Bintang Pitu Global).",
          achievements: [
            "Membangun dan merawat aplikasi web responsif beserta antarmuka platform perusahaan, mencakup modul B2B SaaS (Enterprise ERP, HRIS, Smart CRM, dan Omni-channel POS).",
            "Membangun dan mengintegrasikan RESTful API, skema basis data, serta komponen front-end dengan teknologi web modern (React, Next.js, TypeScript, Tailwind CSS, dan PostgreSQL).",
            "Bekerja erat dengan tim engineering untuk menerjemahkan kebutuhan operasional bisnis menjadi solusi web yang rapi, skalabel, dan mudah dipakai.",
          ],
        },
        {
          role: "IT Instructor",
          kind: "Magang",
          period: "Okt 2025 — Jan 2026",
          summary: "Mengajar dasar ilmu komputer dan pengembangan aplikasi web kepada siswa SMK selama satu semester penuh—dari teori algoritma hingga praktik membangun aplikasi utuh.",
          achievements: [
            "Membimbing siswa membangun aplikasi web fungsional menggunakan Laravel 11, mencakup CRUD, autentikasi, routing, migrasi, dan relasi database sesuai standar industri.",
            "Menyusun kurikulum dan materi ajar dari nol yang memadukan logika dasar, struktur data, dan latihan koding praktis.",
            "Mendampingi sesi debugging intensif & pair programming untuk membiasakan pola pikir problem-solving.",
          ],
        },
        {
          role: "Junior Web Developer",
          kind: "Purnawaktu",
          period: "Jul — Okt 2025",
          summary: "Mengembangkan sistem absensi HR dan manajemen data karyawan dari nol, mentransformasi proses administratif manual menjadi platform digital terpusat dan otomatis.",
          achievements: [
            "Merancang dan membangun sistem absensi HR berbasis web (CodeIgniter 3 + MySQL + jQuery) untuk pencatatan kehadiran dan data karyawan.",
            "Mengotomatisasi rekapitulasi laporan absensi bulanan manual—menghemat waktu kerja tim HR hingga 80% (dari hitungan jam menjadi hitungan menit).",
            "Mengimplementasikan modul onboarding, profil karyawan, dan dashboard rekapitulasi tanpa downtime.",
          ],
        },
      ],
    },
    github: {
      label: "Building in Public",
      heading: "Aktivitas GitHub",
      introLive: "Diambil langsung dari GitHub API dan disegarkan otomatis setiap beberapa jam.",
      introStatic: "Repository pilihan yang paling menggambarkan cara saya bekerja.",
      openProfile: "Buka Profil",
      publicRepos: "Repository Publik",
      followers: "Pengikut",
      following: "Mengikuti",
      featured: "Repository Unggulan",
      recent: "Baru Diperbarui",
      notice: "Kontribusi pada repositori privat tidak ditampilkan. Hanya aktivitas publik di ",
      avatarAlt: (name) => `Foto profil GitHub ${name}`,
      chartAlt: (name) => `Grafik kontribusi GitHub ${name} selama 12 bulan terakhir`,
      contributionCount: (count) => `${count.toLocaleString("id-ID")} kontribusi dalam setahun terakhir`,
      contributionSummary: (name) => `Kontribusi setahun terakhir di github.com/${name}`,
      primaryLanguage: "Bahasa utama",
      stars: "Bintang",
      forks: "Fork",
      updated: "Diperbarui",
      liveDemo: "Demo Langsung",
    },
    contact: {
      label: "Kontak",
      heading: "Ada posisi, proyek, atau kolaborasi? Mari bicara.",
      intro: "Cara paling cepat adalah lewat email—biasanya saya balas dalam 24 jam. Jangan ragu melihat LinkedIn dan CV saya untuk detail riwayat.",
      downloadCv: "Unduh CV",
      cvUpdated: "CV diperbarui",
      allLinks: "Semua Tautan",
    },
    footer: {
      quote: "Pengulangan sampai menjadi teknik.",
      copyright: "Dibangun dengan Next.js & Tailwind CSS",
      visits: (count) => `Kunjungan: ${count}`,
    },
  },
};
