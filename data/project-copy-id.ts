import type { ProjectCopy } from "@/types";

export const projectCopyId = {
  kulkasBerisi: {
    title: "Kulkas Berisi",
    summary:
      "Aplikasi web berbasis AI yang mengolah bahan sisa di kulkas menjadi resep sebelum kedaluwarsa, untuk mengurangi limbah makanan.",
    type: "Aplikasi Web Berbasis AI",
    role: "Pengembang Full-Stack · Mandiri",
    timeline: "Jan – Feb 2025",
    context: [
      "Banyak rumah tangga dan mahasiswa membuang bahan sisa di kulkas karena tidak tahu mau memasaknya menjadi apa.",
      "Kulkas Berisi dirancang untuk mengurangi limbah makanan dengan menyarankan resep langkah demi langkah berdasarkan bahan yang tersedia.",
    ],
    problem: [
      "Limbah makanan rumah tangga mencapai berton-ton setiap bulan, antara lain karena kurangnya ide resep yang cepat dan praktis.",
      "Aplikasi resep konvensional mengharuskan pencarian manual dan jarang bisa menyesuaikan resep dengan kombinasi bahan yang terbatas atau tidak biasa.",
    ],
    solution: [
      "Membangun generator resep berbasis AI yang mengubah daftar bahan dari kulkas menjadi petunjuk memasak langkah demi langkah.",
      "Merancang halaman utama dan antarmuka aplikasi yang intuitif dan responsif, dilengkapi metrik pengurangan limbah makanan.",
    ],
    contribution: [
      "Membangun arsitektur aplikasi serta merancang antarmuka dan alur pembuatan resep dengan AI.",
      "Mengintegrasikan API untuk menghasilkan resep dan menampilkan statistik penggunaan secara langsung.",
    ],
    technicalDecisions: [
      {
        heading: "Next.js App Router & Rekayasa Prompt",
        body: [
          "Menggunakan Next.js Server Actions untuk memproses prompt AI di server tanpa mengekspos kunci API ke browser.",
          "Menerapkan skema JSON yang ketat pada respons model agar dapat diproses secara konsisten di browser.",
        ],
      },
      {
        heading: "Antarmuka Editorial & Responsif dengan Tailwind CSS",
        body: [
          "Merancang halaman utama bertema terang dengan kartu interaktif yang memperagakan pembuatan resep, misalnya dari telur, ayam, dan wortel.",
        ],
      },
    ],
    challenges: [
      {
        heading: "Mempercepat Pembuatan Resep dengan AI",
        body: [
          "Respons model awalnya memakan waktu beberapa detik. Saya menambahkan indikator pemuatan dan menyimpan hasil populer di cache agar respons berikutnya jauh lebih cepat.",
        ],
      },
    ],
    results: [
      "Lebih dari 10,4 ribu pengguna aktif dan 51 ribu resep dihasilkan.",
      "Diperkirakan 1,9 ton limbah makanan berhasil dicegah, dengan penilaian pengguna 4,8 dari 5.",
      "Repositori sumber terbuka di GitHub: github.com/abnibsth/kulkasberisi.",
    ],
  },
  ngopiGo: {
    title: "NgopiGo",
    summary:
      "Platform pemesanan kopi daring yang membantu pelanggan menghindari antrean panjang saat kedai ramai.",
    type: "Aplikasi Web",
    role: "Pengembang Full-Stack · Mandiri",
    timeline: "2025",
    context: [
      "Antrean panjang di kedai kopi membuat pelanggan enggan memesan saat jam sibuk.",
      "NgopiGo menyediakan portal pemesanan daring agar pelanggan bisa memilih menu dan memesan sebelum tiba di kedai.",
    ],
    problem: [
      "Pemesanan manual di kasir memperlambat layanan dan membuat waktu tunggu sulit diperkirakan.",
      "Menu cetak sering kali tidak menampilkan pilihan penyesuaian pesanan dengan jelas.",
    ],
    solution: [
      "Mengembangkan platform pemesanan kopi berbasis web dengan kategori kopi, nonkopi, dan pastri.",
      "Menambahkan pilihan tingkat kemanisan, es, dan ukuran, serta keranjang interaktif yang menghitung harga secara langsung.",
    ],
    contribution: [
      "Mengembangkan seluruh aplikasi secara mandiri, mulai dari arsitektur backend dan basis data MySQL hingga antarmuka pengguna.",
      "Merancang alur pemesanan responsif yang mengutamakan pengalaman pengguna ponsel.",
    ],
    technicalDecisions: [
      {
        heading: "Pengelolaan Status Keranjang Belanja",
        body: [
          "Mengelola status keranjang secara lokal agar perubahan item dan harga untuk tiap variasi langsung terlihat tanpa menunggu server.",
        ],
      },
      {
        heading: "Desain yang Mengutamakan Ponsel dengan Tailwind CSS",
        body: [
          "Menggunakan Tailwind CSS untuk membuat antarmuka pemesanan dengan area sentuh yang luas dan navigasi antarkategori yang jelas.",
        ],
      },
    ],
    challenges: [
      {
        heading: "Menangani Ragam Penyesuaian Minuman",
        body: [
          "Setiap minuman punya pilihan yang berbeda. Saya merancang skema tabel yang fleksibel agar pilihan tersebut bisa disimpan tanpa mengganggu penghitungan harga.",
        ],
      },
    ],
    results: [
      "Alur pemesanan kopi digital lebih ringkas.",
      "Penyelesaian pesanan lebih cepat dengan navigasi yang mudah dipahami.",
      "Repositori sumber terbuka di GitHub: github.com/abnibsth/ngopi-go.",
    ],
  },
  cekApi: {
    title: "Cek API — Pemantau Kunci API",
    summary:
      "Aplikasi web untuk memeriksa status kunci API, pemakaian kuota, batas permintaan, dan latensi secara langsung.",
    type: "Alat Pengembang / Aplikasi Web",
    role: "Pengembang Full-Stack · Mandiri",
    timeline: "2025",
    context: [
      "Pengembang sering mengalami galat saat aplikasi berjalan karena kunci API kedaluwarsa atau kuotanya habis.",
      "Cek API dibuat agar pengembang dapat memeriksa kunci API dari OpenAI, Anthropic, Google, dan penyedia lain tanpa membuka dasbor masing-masing.",
    ],
    problem: [
      "Memeriksa sisa kredit di beberapa penyedia memerlukan login terpisah dan permintaan manual yang menyita waktu.",
      "Kunci API yang kedaluwarsa tanpa pemberitahuan dapat menyebabkan gangguan pada aplikasi produksi.",
    ],
    solution: [
      "Membangun aplikasi web yang memeriksa kunci API secara aman dan menampilkan status, kuota, serta batas permintaan.",
      "Merancang antarmuka dengan indikator status, pemantauan latensi, dan log verifikasi yang langsung tampil.",
    ],
    contribution: [
      "Membangun aplikasi web dan mekanisme pengujian endpoint API dari awal, lalu merilisnya di Vercel.",
      "Menjalankan verifikasi kunci API di lingkungan serverless edge tanpa menyimpan kredensial pengguna.",
    ],
    technicalDecisions: [
      {
        heading: "Keamanan Kredensial di Lingkungan Serverless Edge",
        body: [
          "Memproses pemeriksaan melalui API Routes Next.js tanpa menyimpan kunci API ke basis data atau log server.",
        ],
      },
      {
        heading: "Penanganan CORS & Batas Waktu",
        body: [
          "Mengirim permintaan verifikasi ke penyedia API melalui server agar pemeriksaan tidak terhambat oleh pembatasan CORS di browser.",
        ],
      },
    ],
    challenges: [
      {
        heading: "Menyeragamkan Respons dari Berbagai Penyedia API",
        body: [
          "Setiap penyedia memiliki struktur galat dan header batas permintaan yang berbeda. Saya membuat lapisan normalisasi agar hasilnya memiliki format status yang seragam.",
        ],
      },
    ],
    results: [
      "Dapat digunakan secara gratis di https://cek-api.vercel.app/.",
      "Verifikasi kunci API dengan latensi di bawah 300 ms.",
      "Repositori sumber terbuka di GitHub: github.com/abnibsth/cek-api.",
    ],
  },
  pelitaHati: {
    title: "Pelita Hati — Posyandu Digital",
    summary:
      "Platform kesehatan terpadu untuk mendigitalkan rekam kesehatan, memantau tumbuh kembang anak, dan mendukung pencegahan stunting.",
    type: "Teknologi Kesehatan / Aplikasi Web",
    role: "Pengembang Full-Stack · Mandiri",
    timeline: "2025",
    context: [
      "Posyandu sering mencatat riwayat imunisasi dan kurva pertumbuhan pada Kartu Menuju Sehat (KMS) fisik yang rentan rusak atau hilang.",
      "Pelita Hati dibuat untuk mendigitalkan catatan kesehatan balita, jadwal imunisasi, dan deteksi dini risiko stunting.",
    ],
    problem: [
      "Pencatatan gizi dan imunisasi di atas kertas menyita waktu tenaga kesehatan dan menyulitkan analisis data secara akurat.",
      "Orang tua belum memiliki portal untuk memeriksa kurva pertumbuhan anak secara mandiri dan langsung.",
    ],
    solution: [
      "Mengembangkan platform web terpadu dengan modul rekam medis anak, kurva pertumbuhan sesuai standar WHO dan Kementerian Kesehatan, serta portal publik.",
      "Merancang antarmuka yang mudah diakses dengan visualisasi data untuk tenaga kesehatan dan orang tua.",
    ],
    contribution: [
      "Membangun sistem dari arsitektur basis data MySQL dan logika perhitungan skor-Z hingga antarmuka pengguna.",
      "Menambahkan ekspor PDF otomatis untuk ringkasan kesehatan dan jadwal imunisasi.",
    ],
    technicalDecisions: [
      {
        heading: "Backend Laravel & Arsitektur Basis Data MySQL",
        body: [
          "Menggunakan Laravel untuk autentikasi admin Posyandu, kader kesehatan, dan orang tua sesuai perannya masing-masing.",
          "Merancang skema MySQL agar pencarian catatan imunisasi dan data pertumbuhan berjalan cepat.",
        ],
      },
      {
        heading: "Desain Antarmuka yang Inklusif & Responsif",
        body: [
          "Menggunakan Tailwind CSS untuk merancang antarmuka bertema kesehatan yang nyaman digunakan di ponsel maupun komputer.",
        ],
      },
    ],
    challenges: [
      {
        heading: "Menghitung Indeks Pertumbuhan Anak Secara Otomatis",
        body: [
          "Menerapkan rumus standar antropometri WHO dan Kementerian Kesehatan agar indikator status gizi langsung dihitung saat data dimasukkan.",
        ],
      },
    ],
    results: [
      "Catatan Posyandu terdigitalisasi dan menggantikan buku pencatatan fisik.",
      "Jadwal imunisasi dan kurva pertumbuhan dapat diakses secara langsung.",
      "Repositori sumber terbuka di GitHub: github.com/abnibsth/pelita-hati.",
    ],
  },
} satisfies Record<string, ProjectCopy>;
