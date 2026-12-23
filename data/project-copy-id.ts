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
      "Platform manajemen kedai kopi berbasis web yang mengintegrasikan pemesanan melalui QR meja, pembayaran digital, operasional kasir, pengelolaan pesanan dapur, dan analitik penjualan dalam satu sistem.",
    type: "Platform Pemesanan & POS Kedai Kopi",
    role: "Pengembang Full-Stack Mandiri",
    timeline: "2025",
    context: [
      "Banyak kedai kopi skala kecil hingga menengah masih memisahkan pencatatan pesanan meja, konfirmasi pembayaran, tiket dapur, dan rekap penjualan harian secara manual atau di alat yang berbeda.",
      "NgopiGo menyatukan pemesanan mandiri dari meja, operasional kasir (POS), tampilan antrean dapur, dan analitik penjualan dalam satu aplikasi web Laravel dengan empat peran pengguna yang terpisah.",
    ],
    problem: [
      "Antrean di kasir sering menumpuk saat jam sibuk ketika seluruh pelanggan harus melihat menu, memesan, dan membayar di satu titik.",
      "Tanpa status pesanan yang terhubung antara kasir dan dapur, pesanan yang belum dibayar berisiko masuk antrean produksi dan staf kesulitan memantau progres pesanan per meja.",
    ],
    solution: [
      "Membangun platform web terpadu di mana pelanggan cukup memindai QR meja untuk memesan dari katalog kategori menu dan memilih pembayaran online melalui Midtrans Snap atau tunai (COD) dengan verifikasi QR di kasir.",
      "Memisahkan antarmuka operasional sesuai peran: kasir memiliki pemindai QR berbasis kamera browser, form pesanan walk-in, dan cetak struk; dapur melihat antrean khusus pesanan lunas; admin mengelola katalog produk serta analitik Chart.js.",
    ],
    contribution: [
      "Merancang dan membangun seluruh aplikasi secara mandiri, mulai dari arsitektur MVC Laravel 13, skema basis data relasional, integrasi layanan Midtrans Snap, kontrol akses berbasis peran, hingga antarmuka Blade responsif.",
      "Mengimplementasikan verifikasi pembayaran daring (webhook bertanda tangan SHA-512 beserta fallback Status API) dan verifikasi QR kasir agar seluruh pesanan berjalan dalam satu siklus hidup yang konsisten.",
    ],
    roleFeatures: [
      {
        role: "Pelanggan (Customer)",
        access: "Publik · /pesan/{tableNumber}",
        summary:
          "Pemesanan langsung dari meja melalui tautan QR tanpa perlu membuat akun atau login.",
        features: [
          {
            title: "Pemesanan Berbasis QR Meja",
            description:
              "Rute khusus meja (/pesan/{tableNumber}) otomatis mengisi nomor meja pelanggan pada formulir checkout.",
          },
          {
            title: "Katalog Produk & Catatan Penyesuaian",
            description:
              "Menampilkan menu yang tersedia (is_available = true) pada kategori Coffee, Non-Coffee, Food, dan Snacks lengkap dengan harga diskon, kontrol jumlah, serta kolom catatan pesanan (seperti tingkat manis atau es).",
          },
          {
            title: "Keranjang Belanja & Checkout",
            description:
              "Ringkasan keranjang mengambang di sisi klien menghitung jumlah item dan total harga secara langsung sebelum membuka modal checkout untuk data pelanggan dan pemilihan metode pembayaran.",
          },
          {
            title: "Integrasi Midtrans & Pelacakan Pesanan",
            description:
              "Mendukung popup Midtrans Snap (dengan tautan redirect cadangan) atau QR pesanan COD (QRCode.js), nomor antrean harian, serta polling status pembayaran AJAX di halaman konfirmasi.",
          },
        ],
      },
      {
        role: "Kasir (Cashier)",
        access: "auth:admin · role:admin,cashier",
        summary:
          "Operasional kasir untuk memverifikasi pembayaran tunai lewat pemindaian QR, mencatat pesanan walk-in, dan mencetak struk.",
        features: [
          {
            title: "POS Kasir & Verifikasi Pembayaran QR",
            description:
              "Pemindai kamera di browser (html5-qrcode) membaca QR pesanan pelanggan (/kasir/scan/{orderNumber}) agar kasir dapat mengonfirmasi pelunasan tunai dengan satu klik.",
          },
          {
            title: "Pesanan Walk-in & Manajemen Pembayaran",
            description:
              "Formulir walkthrough (/admin/walkthrough) untuk pesanan langsung di kasir (meja 1–20), pembaruan status bayar manual, serta sinkronisasi otomatis pesanan Midtrans terbaru yang belum lunas.",
          },
          {
            title: "Cetak Struk (Receipt Printing)",
            description:
              "Tampilan struk bergaya termal (/admin/orders/{id}/receipt) dengan aturan @media print untuk cetak langsung dari browser memuat nomor antrean, kode item, dan ringkasan pembayaran.",
          },
          {
            title: "Manajemen Status & Riwayat Pesanan",
            description:
              "Memantau antrean pesanan per meja, memperbarui status pengerjaan, dan mengakses riwayat pesanan selesai atau dibatalkan.",
          },
        ],
      },
      {
        role: "Dapur (Kitchen)",
        access: "auth:admin · role:admin,kitchen",
        summary:
          "Papan antrean produksi khusus untuk pesanan yang pembayarannya sudah terverifikasi lunas.",
        features: [
          {
            title: "Kitchen Display System",
            description:
              "Tampilan pesanan aktif (/admin/kitchen) yang hanya memuat pesanan berstatus payment_status = paid pada tahap pending, preparing, dan ready lengkap dengan nomor meja, jumlah item, serta catatan pelanggan.",
          },
          {
            title: "Manajemen Status Pesanan",
            description:
              "Tombol progres satu klik memindahkan status pesanan dari pending → preparing → ready → completed melalui permintaan HTTP PUT ke server, dilengkapi tombol Refresh manual.",
          },
        ],
      },
      {
        role: "Admin",
        access: "auth:admin · role:admin",
        summary:
          "Kontrol penuh atas analitik penjualan, pengelolaan katalog menu, dan pembatasan hak akses staf.",
        features: [
          {
            title: "Dashboard Admin & Analitik Penjualan",
            description:
              "Dashboard berbasis Chart.js menampilkan grafik pendapatan 7 hari terakhir, diagram donat penjualan per kategori, Top 5 & Top 10 produk terlaris dengan filter periode 1, 3, 6, atau 12 bulan, serta rincian metode pembayaran.",
          },
          {
            title: "Manajemen Katalog Produk & Pesanan",
            description:
              "CRUD lengkap (/admin/products) untuk harga, foto, dan status ketersediaan menu, serta hak administrasi penuh termasuk penghapusan pesanan.",
          },
          {
            title: "Autentikasi Multi-Role",
            description:
              "Guard autentikasi admin dan RoleMiddleware membatasi akses rute maupun tampilan navigasi secara terpisah untuk akun Admin, Kasir, dan Dapur.",
          },
        ],
      },
    ],
    architecture: {
      summary:
        "NgopiGo dibangun dengan arsitektur monolitik MVC Laravel 13 yang menyajikan tampilan Blade sesuai peran, terhubung ke basis data MySQL dan Midtrans Payment Gateway. Seluruh perubahan status pesanan dikelola melalui controller Laravel dan transaksi basis data.",
      nodes: [
        {
          id: "customer",
          label: "Antarmuka Pelanggan",
          sublabel: "Blade · JS · QRCode.js",
          detail: "QR meja, keranjang, polling AJAX",
          layer: "client",
        },
        {
          id: "cashier",
          label: "POS Kasir",
          sublabel: "Blade · html5-qrcode",
          detail: "Scan QR bayar, POS & struk",
          layer: "client",
        },
        {
          id: "kitchen",
          label: "Kitchen Display",
          sublabel: "Blade · HTTP PUT",
          detail: "Antrean lunas & refresh manual",
          layer: "client",
        },
        {
          id: "admin",
          label: "Dashboard Admin",
          sublabel: "Blade · Chart.js",
          detail: "Analitik & CRUD produk",
          layer: "client",
        },
        {
          id: "laravel",
          label: "Aplikasi Laravel 13",
          sublabel: "OrderController · DashboardController · ProductController · MidtransService · RoleMiddleware",
          detail: "Validasi, guard RBAC (auth:admin), transaksi DB, verifikasi webhook",
          layer: "server",
        },
        {
          id: "mysql",
          label: "Basis Data MySQL",
          sublabel: "orders · order_items · products · admins",
          detail: "Relasi Eloquent, snapshot harga & agregasi SQL",
          layer: "external",
        },
        {
          id: "midtrans",
          label: "Midtrans Payment Gateway",
          sublabel: "Snap API · Status API · Webhook",
          detail: "Snap token, webhook SHA-512 & sync cadangan",
          layer: "external",
        },
      ],
      flows: [
        {
          from: "Antarmuka Pelanggan",
          to: "Laravel 13",
          protocol: "HTTP GET/POST · Polling AJAX (5 dtk / 10 dtk)",
          note: "Mengirim pesanan melalui POST /pesan dan melakukan polling ke GET /pesanan/{orderNumber}/status-bayar untuk mendeteksi pelunasan otomatis.",
        },
        {
          from: "POS Kasir",
          to: "Laravel 13",
          protocol: "HTTP Terautentikasi · html5-qrcode",
          note: "Memindai QR COD pelanggan ke /kasir/scan/{orderNumber} lalu mengonfirmasi pembayaran tunai lewat POST /kasir/konfirmasi/{orderNumber}.",
        },
        {
          from: "Kitchen Display",
          to: "Laravel 13",
          protocol: "Blade Server-Rendered · HTTP PUT",
          note: "Menampilkan pesanan lunas di /admin/kitchen, memperbarui status lewat PUT /admin/orders/{id}, dan memuat ulang antrean melalui tombol Refresh manual.",
        },
        {
          from: "Dashboard Admin",
          to: "Laravel 13",
          protocol: "HTTP Terautentikasi · JSON Chart.js",
          note: "Agregasi SQL di DashboardController diserialisasi lewat Blade @json untuk dirender oleh Chart.js.",
        },
        {
          from: "Laravel 13",
          to: "Basis Data MySQL",
          protocol: "Eloquent ORM · Transaksi DB",
          note: "Data pesanan dan order_items disimpan secara atomik dalam DB::beginTransaction() dengan rollback saat terjadi kegagalan.",
        },
        {
          from: "Laravel 13",
          to: "Midtrans Gateway",
          protocol: "REST API (Guzzle/HTTP) · Webhook POST",
          note: "Meminta Snap token (/snap/v1/transactions), menerima callback bertanda tangan SHA-512 (/midtrans/callback), dan mengecek /v2/{orderId}/status sebagai cadangan.",
        },
      ],
      syncNote:
        "Catatan sinkronisasi: NgopiGo tidak menggunakan WebSocket atau server broadcast. Pembaruan pembayaran memanfaatkan webhook Midtrans, sinkronisasi cadangan Status API, serta polling AJAX berkala (5 detik untuk online, 10 detik untuk COD) di halaman pelanggan; sedangkan Kitchen Display diperbarui melalui pengiriman form HTTP dan refresh manual.",
    },
    workflow: {
      summary:
        "Setiap pesanan mengikuti satu alur terstruktur dari pemindaian QR meja hingga penyelesaian di dapur, dengan dua jalur verifikasi pembayaran sesuai metode yang dipilih pelanggan.",
      steps: [
        {
          step: "01",
          title: "Scan QR Meja",
          detail: "Pelanggan memindai QR di meja yang membuka /pesan/{tableNumber} dengan nomor meja terisi otomatis.",
        },
        {
          step: "02",
          title: "Pilih Menu",
          detail: "Menjelajahi katalog produk yang tersedia, menentukan jumlah item, dan menambahkan catatan pesanan.",
        },
        {
          step: "03",
          title: "Checkout",
          detail: "Mengisi nama dan nomor WhatsApp, memilih pembayaran Online atau COD, lalu menyimpan pesanan dalam transaksi DB.",
        },
        {
          step: "04",
          title: "Pembayaran",
          detail: "Menyelesaikan transaksi via popup/redirect Midtrans Snap atau menunjukkan QR pesanan COD ke kasir.",
        },
        {
          step: "05",
          title: "Verifikasi Pesanan",
          detail: "Webhook/Status API Midtrans atau scan QR kasir mengubah payment_status = paid dan status = preparing.",
        },
        {
          step: "06",
          title: "Kitchen Display",
          detail: "Pesanan lunas tampil di /admin/kitchen agar tim dapur memperbarui progres ke preparing dan ready.",
        },
        {
          step: "07",
          title: "Pesanan Selesai",
          detail: "Staf menandai pesanan completed; data masuk ke Riwayat Pesanan, cetak struk, dan Analitik Admin.",
        },
      ],
      paymentBranchesTitle: "Dua Jalur Verifikasi Pembayaran",
      paymentBranches: [
        {
          name: "Pembayaran Online Midtrans",
          tag: "Snap API · Webhook + Fallback",
          steps: [
            "OrderController membuat pesanan dan meminta Snap token melalui MidtransService (/snap/v1/transactions).",
            "Pelanggan membayar lewat popup Midtrans Snap (QRIS, GoPay, ShopeePay, Virtual Account, atau Kartu) maupun tautan redirect cadangan.",
            "POST /midtrans/callback memverifikasi signature_key SHA-512; jika webhook tidak terjangkau di lingkungan lokal, polling AJAX tiap 5 detik memicu sinkronisasi Status API.",
            "Transaksi settlement otomatis mengubah payment_status = paid dan status = preparing sehingga pesanan langsung masuk Kitchen Display.",
          ],
        },
        {
          name: "Pembayaran Kasir QR / COD",
          tag: "QRCode.js · html5-qrcode",
          steps: [
            "Pesanan disimpan dengan payment_status = pending dan status = pending lalu diarahkan ke /pesanan/{orderNumber}.",
            "Halaman konfirmasi membuat QR unik mengarah ke /kasir/scan/{orderNumber} dan melakukan polling status pembayaran setiap 10 detik.",
            "Kasir memindai QR pelanggan melalui modal html5-qrcode di browser dan menerima pembayaran tunai.",
            "Kasir mengonfirmasi via POST /kasir/konfirmasi/{orderNumber}, mengubah payment_status = paid dan status = preparing.",
          ],
        },
      ],
    },
    technicalDecisions: [
      {
        heading: "Arsitektur MVC Laravel 13 & Pemisahan Service",
        body: [
          "Dibangun dengan pola MVC Laravel 13 (OrderController, DashboardController, ProductController, AdminAuthController) bersama template Blade dan Tailwind CSS v4 yang dibundel dengan Vite.",
          "Seluruh komunikasi HTTP ke Midtrans (pembuatan Snap token, pemetaan detail item, dan pengecekan status transaksi) dipisahkan ke kelas App\\Services\\MidtransService agar controller tetap fokus pada alur pesanan.",
        ],
      },
      {
        heading: "Relasi Basis Data & Integritas Transaksi",
        body: [
          "Entitas utama dimodelkan pada tabel products, orders, order_items, dan admins dengan relasi Eloquent (Order hasMany OrderItem; OrderItem belongsTo Order dan Product).",
          "Pembuatan header pesanan dan seluruh order_items dibungkus dalam DB::beginTransaction() dengan rollback otomatis jika terjadi galat, serta menyimpan snapshot harga dan subtotal per item agar perubahan harga menu di masa depan tidak mengubah total historis.",
        ],
      },
      {
        heading: "Kontrol Akses Berbasis Peran (RBAC)",
        body: [
          "Menggunakan guard autentikasi admin terpisah pada model Admin dengan konstanta peran eksplisit (admin, cashier, kitchen) beserta metode pengecekan izin.",
          "Otorisasi ditegakkan di tingkat rute melalui RoleMiddleware kustom (seperti middleware(['auth:admin', 'role:admin,cashier'])) sekaligus menyaring menu navigasi dan tombol aksi di layout Blade sesuai peran.",
        ],
      },
      {
        heading: "Integrasi Midtrans Payment Gateway & Sinkronisasi Cadangan",
        body: [
          "Snap token dibuat di sisi server dan disimpan di session lengkap dengan URL redirect cadangan apabila popup Snap gagal terbuka di browser pelanggan.",
          "Endpoint /midtrans/callback dikecualikan dari validasi CSRF di bootstrap/app.php untuk pengiriman server-to-server, diverifikasi menggunakan SHA-512 signature_key lewat hash_equals(), dan dilengkapi fallback syncMidtransPaymentIfNeeded() ke Midtrans Status API agar status tetap tersinkron di lingkungan lokal.",
        ],
      },
      {
        heading: "Manajemen Siklus Hidup Pesanan",
        body: [
          "Memisahkan payment_status (pending, paid) dari status pengerjaan (pending, preparing, ready, completed, cancelled) untuk mencegah dapur memproses pesanan yang belum dibayar.",
          "Query Kitchen Display memfilter ketat payment_status = 'paid' dan status aktif, sementara halaman Riwayat memisahkan pesanan selesai dan dibatalkan agar audit tetap rapi.",
        ],
      },
      {
        heading: "Validasi Input & Keamanan Transaksi",
        body: [
          "Setiap permintaan pesanan divalidasi di sisi server mencakup data pelanggan, metode pembayaran yang diizinkan (in:cod,online), validitas produk (exists:products,id), dan kuantitas bilangan bulat positif (integer|min:1).",
          "Total pembayaran selalu dihitung ulang di server dari harga produk pada basis data (tidak mempercayai perhitungan browser); kata sandi staf di-hash otomatis melalui cast model, dan pemindai QR kasir memvalidasi pola URL /kasir/scan/ sebelum mengarahkan halaman.",
        ],
      },
      {
        heading: "Sinkronisasi Dapur & Polling Status Pelanggan",
        body: [
          "Alih-alih menambah infrastruktur server WebSocket untuk skala satu kedai, sinkronisasi menggunakan mekanisme HTTP yang ringan: halaman konfirmasi pelanggan melakukan polling ke GET /pesanan/{orderNumber}/status-bayar tiap 5 detik untuk pembayaran online dan tiap 10 detik untuk COD.",
          "Daftar pesanan kasir menyinkronkan otomatis hingga 5 pesanan online belum lunas terbaru saat halaman dimuat, sementara Kitchen Display menampilkan antrean lunas dari MySQL dengan transisi form HTTP PUT dan tombol Refresh manual.",
        ],
      },
    ],
    challenges: [
      {
        heading: "Sinkronisasi Pembayaran Online Saat Webhook Tidak Menjangkau Localhost",
        body: [
          "Pada lingkungan pengembangan atau deployment non-publik, callback server-to-server Midtrans tidak dapat mencapai server lokal. Masalah ini diatasi dengan menggabungkan webhook berverifikasi SHA-512 dan fallback Status API (syncMidtransPaymentIfNeeded) yang dipicu saat polling AJAX pelanggan dan pemuatan daftar pesanan kasir.",
        ],
      },
      {
        heading: "Mencegah Pesanan Belum Lunas Masuk ke Antrean Dapur",
        body: [
          "Mendukung pembayaran online instan dan COD di kasir secara bersamaan menimbulkan risiko dapur menyiapkan pesanan yang belum dibayar. Pemisahan kolom payment_status dengan status produksi serta penyaringan /admin/kitchen khusus payment_status = 'paid' menjaga konsistensi di kedua alur pembayaran.",
        ],
      },
    ],
    results: [
      "Menyatukan empat peran operasional (Pelanggan, Kasir, Dapur, Admin) dalam satu aplikasi web Laravel 13 + MySQL.",
      "Mengimplementasikan dua jalur verifikasi pembayaran: Midtrans Snap online (dengan webhook SHA-512 dan fallback Status API) serta verifikasi QR/COD di kasir menggunakan html5-qrcode.",
      "Menyediakan pengelolaan siklus hidup pesanan menyeluruh (pending → preparing → ready → completed / cancelled) lengkap dengan nomor antrean harian, cetak struk termal, dan riwayat pesanan.",
      "Membangun dashboard analitik penjualan Chart.js berisi tren pendapatan 7 hari, distribusi kategori, dan peringkat 10 produk terlaris dengan filter periode 1, 3, 6, atau 12 bulan.",
      "Kode sumber terbuka tersedia di GitHub (github.com/abnibsth/ngopi-go) beserta presentasi 3 halaman Interactive Project Showcase di Figma.",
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
      "Platform manajemen Posyandu digital berjenjang (SiPosyandu Jakarta) yang mengintegrasikan administrasi wilayah, pemantauan tumbuh kembang balita dengan perhitungan Z-Score WHO, pencatatan imunisasi, rujukan Puskesmas, pelaporan SKDN, dan portal orangtua dalam enam peran pengguna.",
    type: "Platform Informasi Kesehatan & Posyandu Digital",
    role: "Pengembang Full-Stack Mandiri",
    timeline: "2025",
    context: [
      "Layanan Posyandu di tingkat masyarakat umumnya masih mencatat penimbangan balita, riwayat imunisasi, dan kehadiran pada buku KMS kertas serta catatan manual, sehingga rekap wilayah lambat dan tindak lanjut stunting sulit terkoordinasi.",
      "Pelita Hati (SiPosyandu Jakarta) mendigitalkan seluruh hierarki Posyandu—mulai dari tingkat kota/Dinkes, kecamatan, kelurahan, puskesmas, posyandu, hingga orangtua—dalam satu aplikasi web Laravel 13.",
    ],
    problem: [
      "Pencatatan pertumbuhan dan imunisasi secara manual memperlambat kegiatan Posyandu bulanan serta meningkatkan risiko kekeliruan saat mengklasifikasikan status gizi atau mendeteksi stunting sejak dini.",
      "Dinas kesehatan dan tenaga kesehatan puskesmas belum memiliki pemantauan terpusat lintas wilayah, sementara orangtua belum memiliki portal digital mandiri untuk melihat riwayat kesehatan anaknya.",
    ],
    solution: [
      "Membangun platform web enam peran dengan pembatasan data wilayah berjenjang (Kecamatan → Kelurahan → Posyandu / Puskesmas → Balita) serta jalur masuk terpisah untuk orangtua (/login) dan petugas (/petugas/login).",
      "Mengembangkan service domain khusus di Laravel: GiziCalculator untuk perhitungan otomatis Z-Score WHO 2005 metode LMS (BB/U, TB/U, BB/TB) serta ReportGenerator untuk rekap SKDN, pemantauan stunting, dan analitik wilayah berbasis Chart.js.",
    ],
    contribution: [
      "Merancang dan membangun seluruh sistem full-stack secara mandiri—mencakup 12 tabel relasional MySQL, enam grup rute berbasis peran, policy otorisasi, service kalkulasi antropometri WHO, mesin laporan SKDN, dan dashboard Blade + Tailwind CSS v4.",
      "Menyusun batasan akses wilayah dan keluarga secara ketat agar setiap peran hanya mengakses kecamatan, kelurahan, posyandu, puskesmas, atau anak sesuai kewenangannya.",
    ],
    roleFeatures: [
      {
        role: "Admin Kota (Dinas Kesehatan)",
        access: "auth · role:admin_kota · /admin-kota/*",
        summary:
          "Pengawasan penuh tingkat kota DKI Jakarta atas seluruh kecamatan, kelurahan, posyandu, tenaga kesehatan, dan balita.",
        features: [
          {
            title: "Tata Kelola Wilayah & Pengguna Lintas Kota",
            description:
              "CRUD lengkap atas Kecamatan, Kelurahan, Posyandu, User (dengan toggle aktif/nonaktif), Balita, dan Catatan Pertumbuhan di seluruh wilayah.",
          },
          {
            title: "Dashboard Eksekutif Stunting & SKDN",
            description:
              "Grafik batang Chart.js menampilkan tingkat stunting per kecamatan dengan garis ambang intervensi 20%, grafik tren kunjungan 6 bulan, dan daftar prioritas balita gizi buruk.",
          },
        ],
      },
      {
        role: "Admin Kecamatan & Admin Kelurahan",
        access: "auth · role:admin_kecamatan / admin_kelurahan",
        summary:
          "Administrasi wilayah terlingkup yang otomatis dibatasi pada kecamatan_id atau kelurahan_id masing-masing petugas.",
        features: [
          {
            title: "Pengelolaan Wilayah & Akun Petugas",
            description:
              "Admin Kecamatan mengelola kelurahan, posyandu, serta petugas di kecamatannya; Admin Kelurahan mengelola posyandu dan kader pada kelurahannya.",
          },
          {
            title: "Monitoring SKDN, Imunisasi & Jadwal",
            description:
              "Memantau capaian SKDN bulanan, rekap imunisasi, kasus gizi buruk, serta pengingat jadwal kegiatan Posyandu 7 hari ke depan sesuai wilayah kerja.",
          },
        ],
      },
      {
        role: "Nakes Puskesmas",
        access: "auth · role:nakes_puskesmas · /nakes/*",
        summary:
          "Tenaga kesehatan puskesmas yang berfokus pada rujukan balita gizi buruk, imunisasi, dan tindak lanjut klinis di area kerjanya.",
        features: [
          {
            title: "Manajemen Rujukan Gizi Buruk",
            description:
              "Membuat dan memperbarui status rujukan balita (Dirujuk → Diteruskan → Selesai) melalui NakesRujukanController tanpa rute hapus demi menjaga jejak audit klinis.",
          },
          {
            title: "Pencatatan Imunisasi & Pertumbuhan Klinis",
            description:
              "Mencatat dan mengubah data imunisasi dari puskesmas (jenis vaksin, nomor batch, tanggal, lokasi), menambah pemeriksaan pertumbuhan, dan memantau kasus gizi buruk.",
          },
        ],
      },
      {
        role: "Kader Posyandu",
        access: "auth · role:kader · /kader/*",
        summary:
          "Petugas lapangan Posyandu dengan akses terbatas pada posyandu_id tempat ia ditugaskan untuk layanan bulanan.",
        features: [
          {
            title: "Kehadiran, Data Balita & Penimbangan",
            description:
              "Mengelola profil posyandu dan data balita, mencatat kehadiran bulanan (Kehadiran), serta menginput pengukuran antropometri yang langsung dihitung oleh GiziCalculator.",
          },
          {
            title: "Imunisasi Posyandu & Rekap SKDN",
            description:
              "Mencatat pemberian imunisasi saat kegiatan posyandu serta memantau capaian SKDN bulanan, rata-rata kehadiran, dan peringatan gizi buruk di posyandunya.",
          },
        ],
      },
      {
        role: "Orangtua",
        access: "auth · role:orangtua · /orangtua/*",
        summary:
          "Portal keluarga bersifat baca-saja (read-only) yang dibatasi khusus pada balita yang terhubung dengan user_id orangtua.",
        features: [
          {
            title: "Registrasi Mandiri & Riwayat Tumbuh Kembang",
            description:
              "Orangtua dapat mendaftar melalui /register untuk memantau profil anak, posyandu asal, riwayat berat/tinggi badan, serta status gizi hasil pemeriksaan.",
          },
          {
            title: "Riwayat Imunisasi & Pengaturan Profil",
            description:
              "Melihat riwayat imunisasi anak secara lengkap dan memperbarui profil pribadi tanpa hak ubah terhadap data medis.",
          },
        ],
      },
    ],
    architecture: {
      summary:
        "Pelita Hati dibangun dengan arsitektur monolitik MVC Laravel 13 di atas basis data MySQL dengan pengelompokan rute berdasarkan 6 peran, policy otorisasi Laravel, serta service terpisah untuk perhitungan gizi dan pelaporan.",
      nodes: [
        {
          id: "admins",
          label: "Admin Wilayah",
          sublabel: "Blade · Chart.js",
          detail: "SKDN Kota, Kec & Kel",
          layer: "client",
        },
        {
          id: "nakes",
          label: "Nakes Puskesmas",
          sublabel: "Blade · Rujukan",
          detail: "Rujukan & imunisasi",
          layer: "client",
        },
        {
          id: "kader",
          label: "Kader Posyandu",
          sublabel: "Blade · Input Lapangan",
          detail: "Timbang & kehadiran",
          layer: "client",
        },
        {
          id: "orangtua",
          label: "Portal Orangtua",
          sublabel: "Blade · Read-Only",
          detail: "Riwayat anak sendiri",
          layer: "client",
        },
        {
          id: "laravel",
          label: "Aplikasi Laravel 13",
          sublabel: "CheckRole · Policies · GiziCalculator · ReportGenerator · DashboardController",
          detail: "RBAC berjenjang (6 peran), login ganda (/login, /petugas/login), CSRF & validasi",
          layer: "server",
        },
        {
          id: "mysql",
          label: "Basis Data MySQL",
          sublabel: "12 tabel · wilayah · balitas · rekam medis",
          detail: "Hierarki wilayah, catatan klinis & audit_logs",
          layer: "external",
        },
        {
          id: "analytics",
          label: "Service Domain & Grafik",
          sublabel: "GiziCalculator · ReportGenerator · Chart.js",
          detail: "Z-Score WHO 2005 LMS & rekap SKDN",
          layer: "external",
        },
      ],
      flows: [
        {
          from: "Admin Wilayah",
          to: "Laravel 13",
          protocol: "HTTP Terautentikasi · JSON Chart.js",
          note: "Admin Kota, Kecamatan, dan Kelurahan mengakses dashboard sesuai cakupan wilayah, CRUD wilayah, dan grafik stunting serta kunjungan Chart.js.",
        },
        {
          from: "Nakes Puskesmas",
          to: "Laravel 13",
          protocol: "HTTP Terautentikasi · role:nakes_puskesmas",
          note: "Mengelola rujukan balita gizi buruk (tanpa fitur hapus) serta pencatatan imunisasi dan pertumbuhan di wilayah puskesmasnya.",
        },
        {
          from: "Kader Posyandu",
          to: "Laravel 13",
          protocol: "HTTP Terautentikasi · role:kader",
          note: "Menginput kehadiran sesi posyandu, data balita, penimbangan pertumbuhan, dan imunisasi yang dibatasi pada posyandu_id miliknya.",
        },
        {
          from: "Portal Orangtua",
          to: "Laravel 13",
          protocol: "HTTP Terautentikasi · role:orangtua",
          note: "Mengakses profil anak, riwayat pertumbuhan, dan riwayat imunisasi melalui rute read-only yang dilindungi policy otorisasi Balita.",
        },
        {
          from: "Laravel 13",
          to: "Basis Data MySQL",
          protocol: "Eloquent ORM · Query Wilayah Terlingkup",
          note: "Menyimpan tabel hierarki wilayah, catatan klinis balita (pertumbuhan, imunisasi, vitamin, kehadiran, rujukan), dan audit_logs.",
        },
        {
          from: "Laravel 13",
          to: "Service Domain",
          protocol: "PHP Service In-Process · Blade @json",
          note: "PertumbuhanController memanggil GiziCalculator di setiap simpan/ubah data; DashboardController memanggil ReportGenerator untuk SKDN dan dataset Chart.js.",
        },
      ],
      syncNote:
        "Catatan arsitektur: Pelita Hati adalah aplikasi Laravel 13 server-rendered dengan alur HTTP request-response sinkron ke MySQL (tidak menggunakan server WebSocket maupun paket ekspor PDF otomatis). Seluruh dashboard dan laporan SKDN menyajikan data terkini dari basis data saat halaman dimuat.",
    },
    workflow: {
      sectionTitle: "Alur Layanan Posyandu & Rujukan",
      summary:
        "Kegiatan Posyandu bulanan menghubungkan pencatatan kehadiran dan penimbangan di lapangan langsung ke klasifikasi status gizi otomatis, rujukan klinis Puskesmas, laporan SKDN wilayah, dan pemantauan orangtua.",
      steps: [
        {
          step: "01",
          title: "Login Sesuai Peran",
          detail: "Orangtua masuk lewat /login dan petugas lewat /petugas/login; /dashboard mengarahkan otomatis ke salah satu dari 6 dashboard peran.",
        },
        {
          step: "02",
          title: "Pendataan Wilayah & Balita",
          detail: "Admin mengelola Kecamatan, Kelurahan, dan Posyandu; Kader/Admin mendaftarkan balita serta menautkan akun orangtua.",
        },
        {
          step: "03",
          title: "Pencatatan Kehadiran",
          detail: "Saat hari kegiatan Posyandu, Kader mencatat kehadiran balita (Kehadiran) sebagai dasar metrik partisipasi bulanan.",
        },
        {
          step: "04",
          title: "Pengukuran & Z-Score",
          detail: "Kader atau Nakes menginput berat, tinggi, dan lingkar tubuh; GiziCalculator menghitung Z-Score LMS WHO 2005 dan status gizi.",
        },
        {
          step: "05",
          title: "Pencatatan Imunisasi",
          detail: "Kader atau Nakes mencatat jenis vaksin (HB-0 hingga Campak-Rubella), tanggal pemberian, nomor batch, dan lokasi.",
        },
        {
          step: "06",
          title: "Tindak Lanjut Rujukan",
          detail: "Peringatan gizi buruk dan stunting tampil di dashboard Nakes untuk pencatatan rujukan Puskesmas (Dirujuk → Diteruskan → Selesai).",
        },
        {
          step: "07",
          title: "Laporan SKDN & Orangtua",
          detail: "ReportGenerator menyusun capaian S/K/D/N dan grafik stunting per wilayah sementara orangtua melihat riwayat anak secara read-only.",
        },
      ],
      paymentBranchesTitle: "Jalur Pemantauan Lapangan vs. Eskalasi Klinis",
      paymentBranches: [
        {
          name: "Pemantauan Rutin Posyandu",
          tag: "Kader Posyandu · Orangtua",
          steps: [
            "Kader memantau jadwal Posyandu berikutnya dan mencatat daftar kehadiran balita pada bulan berjalan.",
            "Kader menginput pengukuran antropometri; GiziCalculator mengklasifikasikan normal, kurang, lebih, gizi_buruk, atau stunting.",
            "Imunisasi yang diberikan pada sesi posyandu dicatat lengkap dengan nomor batch dan keterangan.",
            "Riwayat terbaru langsung tampil di portal Orangtua terkait serta memperbarui rekap SKDN bulanan Posyandu.",
          ],
        },
        {
          name: "Rujukan Klinis & Pengawasan Wilayah",
          tag: "Nakes Puskesmas · Admin Wilayah",
          steps: [
            "Balita berstatus gizi_buruk (Z < -3) atau stunting (TB/U < -2) otomatis masuk daftar prioritas intervensi.",
            "Nakes Puskesmas membuat catatan rujukan berisi jenis keluhan, status gizi, dan rencana tindak lanjut medis.",
            "Nakes memantau progres rujukan dari Dirujuk → Diteruskan → Selesai tanpa izin hapus demi menjaga catatan klinis.",
            "Dashboard Admin Kelurahan, Kecamatan, dan Kota mengagregasi SKDN serta menandai kecamatan di atas ambang stunting 20%.",
          ],
        },
      ],
    },
    technicalDecisions: [
      {
        heading: "RBAC Berjenjang 6 Peran & Jalur Login Ganda",
        body: [
          "Mengimplementasikan middleware kustom CheckRole (alias role di bootstrap/app.php) yang melindungi enam prefix rute (/admin-kota, /admin-kecamatan, /admin-kelurahan, /nakes, /kader, /orangtua) bersama Laravel Gate policy pada data balita.",
          "Memisahkan halaman login orangtua (/login, /register) dari login petugas (/petugas/login) sambil berbagi satu AuthController dan mekanisme redirect /dashboard berbasis peran.",
        ],
      },
      {
        heading: "Skema Relasional 12 Tabel Wilayah & Klinis",
        body: [
          "Memodelkan struktur wilayah secara terstruktur di MySQL (kecamatans → kelurahans → posyandus → balitas, serta puskesmas per kecamatan) yang terhubung ke tabel klinis (pertumbuhan_records, imunisasi_records, vitamin_records, kehadirans, rujukans) dan audit_logs.",
          "Foreign key cakupan pada users (kecamatan_id, kelurahan_id, posyandu_id, puskesmas_id) dan balitas (user_id) memastikan isolasi data antarwilayah sejak tingkat query.",
        ],
      },
      {
        heading: "Service Antropometri WHO 2005 LMS (GiziCalculator)",
        body: [
          "Mengenkapsulasi perhitungan Z-Score di kelas App\\Services\\GiziCalculator menggunakan rumus Lambda-Mu-Sigma WHO 2005 Z = [(X/M)^L - 1] / (L * S) untuk indeks BB/U, TB/U, dan BB/TB berdasarkan jenis kelamin serta titik acuan umur/tinggi terdekat.",
          "PertumbuhanController menjalankan GiziCalculator secara otomatis saat penambahan maupun pembaruan data, lalu menyimpan nilai Z-Score dan status_gizi di tabel pertumbuhan_records agar query dashboard tetap cepat.",
        ],
      },
      {
        heading: "Mesin Laporan SKDN & Analitik Kesehatan (ReportGenerator)",
        body: [
          "Membangun App\\Services\\ReportGenerator untuk menghitung indikator standar SKDN Posyandu (Sasaran 0–59 bulan, Kunjungan, Diberi/ditimbang, Nutrisi/gizi buruk, serta persentase cakupan) di level Posyandu, Kelurahan, dan Kecamatan.",
          "Menyediakan agregasi 11 jenis imunisasi (HB-0 hingga Campak-Rubella), distribusi status gizi terbaru, serta data tren pertumbuhan 12 bulan untuk dashboard Blade dan grafik Chart.js.",
        ],
      },
      {
        heading: "Validasi Server-Side & Integritas Data Klinis",
        body: [
          "Menerapkan validasi batas fisiologis pada PertumbuhanController (tanggal ukur <= hari ini, berat 0–50 kg, tinggi 30–150 cm, lingkar kepala 20–80 cm, dan lingkar lengan 5–50 cm) bersamaan dengan Gate::authorize('update', $balita).",
          "Melindungi riwayat rujukan dengan mengecualikan aksi destroy pada NakesRujukanController, membatasi akun orangtua hanya pada rute baca-saja, serta menyediakan tabel audit_logs untuk pelacakan aktivitas penting.",
        ],
      },
    ],
    challenges: [
      {
        heading: "Menjaga Isolasi Data di Enam Peran dengan Cakupan Bertingkat",
        body: [
          "Berbagai peran mengakses model Balita dan Pertumbuhan yang sama namun dengan batas wilayah berbeda (kota, kecamatan, kelurahan, puskesmas, posyandu, hingga satu keluarga). Kombinasi middleware rute per peran, Gate policy, dan filter foreign key wilayah mencegah kebocoran data lintas wilayah sambil tetap memakai controller yang sama.",
        ],
      },
      {
        heading: "Konsistensi Klasifikasi Gizi Saat Data Diedit & Direkap",
        body: [
          "Menghitung Z-Score WHO secara langsung di tampilan berisiko memperlambat rekap wilayah dan memicu inkonsistensi status. Dengan menghitung ulang dan menyimpan z_score_bbu, z_score_tbu, z_score_bbtb, serta status_gizi lewat GiziCalculator di setiap operasi tulis, agregasi tingkat kota tetap cepat dan seragam.",
        ],
      },
    ],
    results: [
      "Membangun sistem informasi Posyandu berjenjang dengan enam peran (Admin Kota, Admin Kecamatan, Admin Kelurahan, Nakes Puskesmas, Kader Posyandu, Orangtua) dalam satu codebase Laravel 13 + MySQL.",
      "Mengotomatisasi perhitungan Z-Score WHO 2005 metode LMS (BB/U, TB/U, BB/TB) dan klasifikasi 5 status gizi melalui service GiziCalculator.",
      "Menyediakan pelaporan SKDN multi-level, pencatatan 11 jenis imunisasi, pengelolaan rujukan gizi buruk Puskesmas, serta analitik grafik stunting dan kunjungan berbasis Chart.js melalui ReportGenerator.",
      "Merancang skema relasional 12 tabel dengan isolasi wilayah berbasis foreign key, policy otorisasi, dan pencatatan audit_logs.",
      "Kode sumber terbuka tersedia di GitHub (github.com/abnibsth/pelita-hati) beserta Interactive Project Showcase di Figma.",
    ],
  },

  /* Produk perusahaan yang dikerjakan selama magang di PT Bintang Pitu Global. */
  karaja: {
    title: "Karaja — Platform Manajemen HR",
    summary:
      "Platform HR produksi yang menyatukan data karyawan, absensi, cuti, lembur, dan penggajian dalam satu sistem terintegrasi untuk bisnis di Indonesia.",
    type: "Platform SaaS Manajemen HR",
    role: "Full Stack Developer Intern · PT Bintang Pitu Global",
    timeline: "Agu 2026 — Feb 2027",
    context: [
      "Banyak perusahaan di Indonesia masih memecah pekerjaan HR ke alat yang berbeda-beda: absensi di satu aplikasi, pengajuan cuti lewat chat, dan penggajian di spreadsheet.",
      "Karaja menyatukan presensi lapangan, pengelolaan shift dan lembur, otomatisasi payroll, serta analitik ketenagakerjaan dalam satu platform.",
    ],
    problem: [
      "Ketika tiap fungsi HR punya alatnya sendiri, data karyawan yang sama dimasukkan berulang kali — memakan jam kerja administrasi dan memunculkan kesalahan yang baru ketahuan saat penggajian.",
      "Tanpa satu sumber data bersama, manajemen tidak punya dasar yang bisa dipercaya untuk mengambil keputusan soal SDM.",
    ],
    solution: [
      "Membangun platform terpadu yang mencakup empat area: presensi dan operasional lapangan, pengelolaan shift, izin, dan lembur, otomatisasi payroll beserta aturan kepatuhannya, serta pusat data SDM untuk manajemen.",
      "Merancang antarmuka karyawan di sekitar alur absensi mobile dengan pemeriksaan jam operasional dan radius kantor, sehingga presensi divalidasi saat dicatat, bukan dikoreksi belakangan.",
    ],
    contribution: [
      "Bekerja bersama tim engineering menggarap antarmuka web platform dan integrasinya dengan backend Laravel melalui Inertia.js.",
      "Mengimplementasikan tata letak halaman yang responsif serta komponen antarmuka yang dipakai ulang di seluruh modul HR.",
    ],
    technicalDecisions: [],
    challenges: [],
    results: [
      "Tayang di produksi pada karaja.icu sebagai salah satu lini produk PITUONE milik PT Bintang Pitu Global.",
    ],
  },
  indokerja: {
    title: "IndoKerja — Platform Karier Berbasis AI",
    summary:
      "Ekosistem karier dan rekrutmen yang memadukan lowongan kerja, freelancer terverifikasi dengan escrow project, serta pembuat CV berbasis AI dengan pencocokan karier.",
    type: "Platform Karier & Rekrutmen",
    role: "Full Stack Developer Intern · PT Bintang Pitu Global",
    timeline: "Agu 2026 — Feb 2027",
    context: [
      "Pencari kerja di Indonesia biasanya berpindah-pindah antara layanan yang tidak saling terhubung: satu situs untuk lowongan, satu lagi untuk kerja freelance, dan alat terpisah untuk menyusun CV yang terbaca sistem ATS.",
      "IndoKerja menyatukan lowongan kerja, project freelance, direktori perusahaan, dan penyusunan CV berbantuan AI dalam satu ekosistem.",
    ],
    problem: [
      "Lamaran gugur sebelum dibaca manusia karena CV-nya tidak berformat ATS, dan pelamar tidak pernah tahu alasannya.",
      "Kerja freelance menyimpan risiko pembayaran di kedua sisi selama tidak ada pihak netral yang menahan dananya.",
    ],
    solution: [
      "Membangun pembuat CV berbasis AI yang membaca PDF lama, menyusun ulang isinya ke template standar ATS, lalu memberi skor kecocokan terhadap lowongan tertentu.",
      "Menyediakan direktori freelancer terverifikasi dengan escrow project—dana ditahan sampai pekerjaan yang disepakati selesai—beserta jalur penyelesaian sengketa bila tidak.",
    ],
    contribution: [
      "Bekerja bersama tim engineering menggarap front-end Next.js dan integrasinya dengan REST API platform.",
      "Membangun komponen antarmuka responsif untuk alur daftar lowongan, direktori perusahaan, dan pencarian freelancer.",
    ],
    technicalDecisions: [],
    challenges: [],
    results: [
      "Tayang di produksi pada indokerja.id dengan lowongan aktif dari perusahaan mitra.",
    ],
  },
  bintangPituGlobal: {
    title: "PT Bintang Pitu Global — Situs Perusahaan",
    summary:
      "Situs perusahaan sekaligus etalase produk untuk vendor perangkat lunak bisnis, menyajikan lini produk ERP, HR, CRM, dan POS kepada calon klien.",
    type: "Situs Perusahaan & Etalase Produk",
    role: "Full Stack Developer Intern · PT Bintang Pitu Global",
    timeline: "Agu 2026 — Feb 2027",
    context: [
      "PT Bintang Pitu Global menjual sistem bisnis multi-modul — ERP, HR, CRM, POS, dan tiket — kepada perusahaan yang umumnya datang membawa satu masalah operasional tertentu, bukan niat mengganti semuanya.",
      "Situsnya harus menyajikan lini produk yang luas tanpa membuat pengunjung yang hanya ingin membereskan satu hal merasa kewalahan.",
    ],
    problem: [
      "Katalog produk yang disajikan sebagai daftar datar memaksa calon klien menebak sendiri modul mana yang menjawab masalahnya, dan kebanyakan memilih pergi.",
      "Halaman perangkat lunak enterprise cenderung menjelaskan fitur, bukan kerepotan operasional yang hilang karena fitur itu.",
    ],
    solution: [
      "Menyusun halaman berdasarkan masalah, bukan katalog—“pilih modul sesuai bagian yang berantakan”—sehingga pengunjung masuk lewat situasinya sendiri lalu sampai ke produk yang relevan.",
      "Membangun menu navigasi yang menjelaskan tiap produk dalam satu baris, serta formulir permintaan konsultasi sebagai jalur konversi utama.",
    ],
    contribution: [
      "Bekerja bersama tim engineering menggarap situs Next.js, membangun section halaman, navigasi produk, dan tata letak responsifnya.",
      "Mengimplementasikan antarmuka dwibahasa dan alur permintaan konsultasi.",
    ],
    technicalDecisions: [],
    challenges: [],
    results: [
      "Tayang di produksi pada bintangpituglobal.com sebagai kanal penjualan utama perusahaan.",
    ],
  },
} satisfies Record<string, ProjectCopy>;
