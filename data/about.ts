/**
 * Isi section About (PRD 10.4).
 *
 * Konteks personal, preferensi kerja, dan dokumentasi event teknologi.
 */

export const about = {
  /** Ringkasan satu baris yang tampil sebagai intro di kolom kiri. */
  intro:
    "Brief background, developer community engagement, and tech conference & workshop documentation.",

  /** Paragraf utama. Tiap string = satu paragraf. */
  paragraphs: [
    "I am a Full-Stack Web Developer who not only loves crafting clean code, but is also passionate about continuous learning through tech communities and developer summits.",
    "I actively attend various tech conferences, seminars, and developer workshops—such as Qwen x buildclub.ai Summit, OpenClaw Meetup JKT #1, TiDB x Buildclub.ai Meetup, mem9 Build Night, Build with TRAE @Jakarta, and Claude Indonesia Community Launch—to stay at the forefront of AI, distributed data architecture, modern web performance, and software engineering best practices.",
    "For me, attending tech events is the best way to connect with industry practitioners, exchange ideas on problem-solving, and absorb best practices that I directly apply to production-grade applications.",
  ],

  /** Foto & dokumentasi event teknologi */
  events: [
    {
      title: "Qwen x buildclub.ai (Getting started with Qwen 2.5)",
      location: "Jakarta, Indonesia",
      category: "AI & LLM Workshop",
      images: [
        "/images/events/qwen/qwen1.png",
        "/images/events/qwen/qwen2.png",
        "/images/events/qwen/qwen3.png",
        "/images/events/qwen/qwen4.png",
      ],
      caption: "Exploration & integration workshop on Qwen 2.5 models with the buildclub.ai community.",
      id: { category: "Lokakarya AI & LLM", caption: "Lokakarya eksplorasi dan integrasi model Qwen 2.5 bersama komunitas buildclub.ai." },
    },
    {
      title: "OpenClaw Meetup JKT #1 🦞",
      location: "Jakarta, Indonesia",
      category: "Developer Meetup",
      images: [
        "/images/abni-photo.jpg",
        "/images/events/openclaw1/opencalw1.png",
        "/images/events/openclaw1/openclaw2.png",
        "/images/events/openclaw1/openclaw3.png",
        "/images/events/openclaw1/openclaw4.png",
      ],
      caption: "Developer meetup and networking session at OpenClaw Meetup JKT #1 in Jakarta.",
      id: { category: "Temu Pengembang", caption: "Pertemuan dan sesi jejaring pengembang di OpenClaw Meetup JKT #1, Jakarta." },
    },
    {
      title: "TiDB x Buildclub.ai Meetup : Mastering Best Practices in Data & AI",
      location: "Jakarta, Indonesia",
      category: "Data & AI Meetup",
      images: [
        "/images/events/TIDB/tidb1.png",
        "/images/events/TIDB/tidb2.png",
        "/images/events/TIDB/tidb3.png",
        "/images/events/TIDB/tidb4.png",
        "/images/events/TIDB/tidb5.png",
        "/images/events/TIDB/tidb6.png",
      ],
      caption: "Learning best practices in TiDB distributed database architecture & AI integration with Buildclub.ai.",
      id: { category: "Temu Komunitas Data & AI", caption: "Mempelajari praktik terbaik arsitektur basis data terdistribusi TiDB dan integrasi AI bersama Buildclub.ai." },
    },
    {
      title: "Give Your AI a Forever Memory: mem9 Setup & Build Night",
      location: "Jakarta, Indonesia",
      category: "AI Build Night",
      images: [
        "/images/events/mem9/mem1.png",
        "/images/events/mem9/mem2.png",
        "/images/events/mem9/mem3.png",
        "/images/events/mem9/mem4.png",
      ],
      caption: "Hands-on setup session exploring long-term AI memory architectures during mem9 Build Night.",
      id: { category: "Sesi Praktik AI", caption: "Sesi praktik mempelajari arsitektur memori jangka panjang untuk AI di mem9 Build Night." },
    },
    {
      title: "Build with TRAE @Jakarta",
      location: "Jakarta, Indonesia",
      category: "AI IDE Workshop",
      images: [
        "/images/events/trae/trae1.png",
        "/images/events/trae/trae2.png",
        "/images/events/trae/trae3.png",
        "/images/events/trae/trae4.png",
      ],
      caption: "Workshop exploring AI-assisted software engineering features at Build with TRAE @Jakarta.",
      id: { category: "Lokakarya IDE Berbasis AI", caption: "Lokakarya tentang fitur rekayasa perangkat lunak berbantuan AI di Build with TRAE @Jakarta." },
    },
    {
      title: "Indonesia AI Community x Claude Indonesia Community: LAUNCH + AI Workshop",
      location: "Jakarta, Indonesia",
      category: "Claude AI Launch",
      images: [
        "/images/events/claude/claude1.png",
        "/images/events/claude/claude2.png",
        "/images/events/claude/claude3.png",
        "/images/events/claude/claude4.png",
        "/images/events/claude/claude5.png",
        "/images/events/claude/claude6.png",
        "/images/events/claude/claude7.png",
      ],
      caption: "Official launch & Claude AI integration workshop with Indonesia AI Community and Claude Indonesia Community.",
      id: { category: "Peluncuran Komunitas Claude AI", caption: "Peluncuran komunitas dan lokakarya integrasi Claude AI bersama Indonesia AI Community dan Claude Indonesia Community." },
    },
  ],

  /** Poin ringkas yang bisa dipindai cepat. */
  highlights: [
    {
      label: "Core Focus",
      value: "Full-Stack Web Dev",
      detail: "Laravel, Next.js, React, TypeScript, PHP & MySQL.",
    },
    {
      label: "Community & Events",
      value: "Tech Summits & Meetups",
      detail: "Regular attendee at AI & web developer conferences.",
    },
    {
      label: "Engineering Standards",
      value: "Clean Code & Performance",
      detail: "Modular system design and precision UI/UX.",
    },
    {
      label: "Availability",
      value: "Full-Time Roles",
      detail: "Open for On-site / Hybrid positions in Jakarta.",
    },
  ],
};
