import { projectCopyId } from "@/data/project-copy-id";
import type { Project, ProjectCardData } from "@/types";

/** English project copy and shared assets. Each entry links its Indonesian copy. */
export const projects: Project[] = [
  {
    slug: "kulkas-berisi",
    id: projectCopyId.kulkasBerisi,
    title: "Kulkas Berisi",
    summary:
      "Zero-Waste AI web application that transforms leftover fridge ingredients into delicious recipes before expiry.",
    year: "2025",
    type: "AI Web Application",
    role: "Full-Stack Developer · Solo",
    timeline: "Jan – Feb 2025",
    status: "Not Deployed",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI API", "Vercel"],
    preview: {
      type: "figma",
      url: "https://www.figma.com/proto/HoFAXlniuvF5wmyuoXhG3c/kulkas-berisi?scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=14-259",
    },
    repoUrl: "https://github.com/abnibsth/kulkasberisi",
    category: "ai",
    order: 3,
    featured: true,
    cover: {
      src: "/images/kulkasberisi.png",
      alt: "Kulkas Berisi landing page featuring AI Recipe Generator",
      altId: "Halaman utama Kulkas Berisi dengan generator resep berbasis AI",
      width: 1600,
      height: 900,
    },
    context: [
      "Many households and students discard leftover fridge ingredients simply because they don't know what dish to cook with them.",
      "Kulkas Berisi was built as a smart Zero-Waste AI platform recommending step-by-step recipes tailored directly to available fridge items.",
    ],
    problem: [
      "Household food waste reaches tons every month due to a lack of quick and practical recipe ideas.",
      "Traditional recipe apps require manual search and rarely accommodate limited or random ingredient combinations.",
    ],
    solution: [
      "Engineered an AI-powered recipe generator that takes a list of fridge ingredients and instantly outputs structured step-by-step cooking instructions.",
      "Designed a modern, intuitive, and fully responsive landing page & app interface with zero-waste impact metrics.",
    ],
    contribution: [
      "Built the application architecture and designed the UI and AI recipe-generation workflow.",
      "Implemented real-time API integrations for recipe generation and usage statistics.",
    ],
    technicalDecisions: [
      {
        heading: "Next.js App Router & Prompt Engineering",
        body: [
          "Leveraged Next.js Server Actions to securely process AI prompts on the server without exposing API keys to the client.",
          "Enforced strict JSON schema output formatting on LLM responses to ensure reliable client-side parsing.",
        ],
      },
      {
        heading: "Editorial & Responsive UI with Tailwind CSS",
        body: [
          "Crafted an aesthetic light-theme landing page with interactive preview cards demonstrating recipe generation (e.g., Egg - Chicken - Carrot).",
        ],
      },
    ],
    challenges: [
      {
        heading: "Minimizing AI Recipe Generation Latency",
        body: [
          "Initial LLM response times took several seconds. I implemented loading states and popularity caching for near-instant responses.",
        ],
      },
    ],
    results: [
      "10.4K+ Active Users and 51K+ Recipes Generated.",
      "Estimated 1.9 Tons of Food Waste Prevented with 4.8/5.0 User Rating.",
      "Open Source Repository on GitHub: github.com/abnibsth/kulkasberisi.",
    ],
    gallery: [
      {
        src: "/images/kulkasberisi.png",
        alt: "Kulkas Berisi Landing Page & AI Recipe Generator",
        altId: "Halaman utama dan generator resep AI Kulkas Berisi",
        width: 1600,
        height: 900,
        caption: "Main interface of Kulkas Berisi — Zero-Waste AI application for leftover ingredients.",
        captionId: "Antarmuka utama Kulkas Berisi, aplikasi AI untuk memanfaatkan bahan makanan sisa.",
      },
    ],
  },
  {
    slug: "ngopi-go",
    id: projectCopyId.ngopiGo,
    title: "NgopiGo",
    summary:
      "A full-stack coffee shop management platform integrating QR-based table ordering, digital payments, cashier operations, kitchen order management, and sales analytics into a unified system.",
    year: "2025",
    type: "Coffee Shop Ordering & POS Platform",
    role: "Independent Full-Stack Developer",
    timeline: "2025",
    status: "Not Deployed",
    stack: [
      "Laravel 13",
      "PHP",
      "MySQL",
      "Tailwind CSS",
      "JavaScript",
      "Midtrans Snap API",
      "Chart.js",
      "HTML5 QR Scanner",
    ],
    preview: {
      type: "figma",
      kind: "showcase",
      url: "https://www.figma.com/proto/Nob1VDFU4VqQGbXVsdUKEt/ngopiGo?node-id=16-2&p=f&t=b6dtjcDV7laoH0Ah-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
    },
    repoUrl: "https://github.com/abnibsth/ngopi-go",
    category: "fullstack",
    order: 4,
    featured: true,
    cover: {
      src: "/images/ngopigo.png",
      alt: "NgopiGo coffee shop ordering and POS platform preview",
      altId: "Pratinjau antarmuka platform pemesanan dan POS kedai kopi NgopiGo",
      width: 1600,
      height: 900,
    },
    context: [
      "Small and mid-sized coffee shops often split table ordering, payment confirmation, kitchen tickets, and daily sales tracking across separate tools or manual paper slips.",
      "NgopiGo consolidates dine-in self-ordering, cashier point-of-sale verification, kitchen preparation tracking, and sales analytics inside a single Laravel web application with four distinct user roles.",
    ],
    problem: [
      "Counter queues build up during rush hours when every customer must queue to browse menus, place orders, and pay at a single register.",
      "Without a shared order state between cashier and kitchen, unpaid orders can accidentally enter preparation and staff lose visibility over active table queues.",
    ],
    solution: [
      "Built a unified web platform where dine-in guests scan a table QR URL to order from a categorized catalog and pay either online via Midtrans Snap or at the counter via a generated order QR code.",
      "Separated operational views by role—giving cashiers an in-browser QR scanner, walk-in POS, and receipt printing; giving kitchen staff a paid-only preparation board; and giving admins Chart.js sales analytics and menu management.",
    ],
    contribution: [
      "Designed and implemented the entire full-stack system independently—covering Laravel 13 MVC routing, relational database schema, Midtrans Snap service integration, role-based access control, and responsive Blade interfaces.",
      "Implemented both online payment verification (webhook signature checking plus Status API fallback) and in-store cashier QR verification so all orders follow one auditable lifecycle.",
    ],
    roleFeatures: [
      {
        role: "Customer",
        access: "Public · /pesan/{tableNumber}",
        summary:
          "Frictionless dine-in ordering accessible directly by scanning a table QR code without creating an account.",
        features: [
          {
            title: "QR-Based Table Ordering",
            description:
              "Table-specific routes (/pesan/{tableNumber}) pre-populate the customer's table number into the order submission form.",
          },
          {
            title: "Product Catalog & Customization Notes",
            description:
              "Displays available items (is_available = true) across Coffee, Non-Coffee, Food, and Snacks with discount pricing, quantity steppers, and per-order customization notes (e.g., sweetness or ice preferences).",
          },
          {
            title: "Shopping Cart & Checkout",
            description:
              "Client-side floating cart summary calculates item counts and totals live before opening the checkout modal for customer contact details and payment method selection.",
          },
          {
            title: "Midtrans Payment & Order Tracking",
            description:
              "Supports Midtrans Snap popup (with fallback redirect URL) or COD order QR generation (QRCode.js), daily queue numbering, and automatic AJAX payment-status polling on the confirmation page.",
          },
        ],
      },
      {
        role: "Cashier",
        access: "auth:admin · role:admin,cashier",
        summary:
          "Counter POS operations for verifying cash payments via camera scan, creating walk-in orders, and issuing receipts.",
        features: [
          {
            title: "Cashier POS & QR Payment Verification",
            description:
              "Built-in camera scanner (html5-qrcode) reads customer order QR codes (/kasir/scan/{orderNumber}) so cashiers can confirm COD payments in one click.",
          },
          {
            title: "Walk-in Order Entry & Payment Management",
            description:
              "Counter walkthrough form (/admin/walkthrough) creates table orders directly for tables 1–20, alongside manual payment updates and auto-sync of recent unpaid Midtrans orders.",
          },
          {
            title: "Receipt Printing",
            description:
              "Thermal-style print layout (/admin/orders/{id}/receipt) styled with @media print for browser printing with queue numbers, item codes, and payment summary.",
          },
          {
            title: "Order Status & History Access",
            description:
              "Monitor active orders across tables, update fulfillment statuses, and inspect completed or cancelled order history.",
          },
        ],
      },
      {
        role: "Kitchen",
        access: "auth:admin · role:admin,kitchen",
        summary:
          "Focused preparation queue showing only verified paid orders ready to be brewed and served.",
        features: [
          {
            title: "Kitchen Display System",
            description:
              "Dedicated active-order board (/admin/kitchen) queries exclusively paid orders in pending, preparing, or ready states with table numbers, quantities, and customer notes.",
          },
          {
            title: "Order Status Management",
            description:
              "One-click status progression buttons advance tickets through pending → preparing → ready → completed via server-side PUT updates, paired with a manual refresh trigger.",
          },
        ],
      },
      {
        role: "Admin",
        access: "auth:admin · role:admin",
        summary:
          "Centralized store oversight combining revenue analytics, catalog CRUD, and staff role boundaries.",
        features: [
          {
            title: "Admin & Sales Analytics",
            description:
              "Dashboard powered by Chart.js displaying 7-day sales revenue trends, category sales doughnut breakdowns, Top 5 & Top 10 best-selling products across selectable 1, 3, 6, or 12-month periods, and payment-method splits.",
          },
          {
            title: "Product Catalog & Order Governance",
            description:
              "Full CRUD management (/admin/products) for menu pricing, imagery, and availability toggles, plus full administrative order controls including deletion.",
          },
          {
            title: "Multi-Role Authentication",
            description:
              "Dedicated admin authentication guard and RoleMiddleware enforce route-level and navigation-level permissions across Admin, Cashier, and Kitchen accounts.",
          },
        ],
      },
    ],
    architecture: {
      summary:
        "NgopiGo uses a monolithic Laravel 13 MVC architecture serving role-specific Blade views backed by MySQL and integrated with Midtrans for online payments. Every state transition flows through Laravel controllers and database transactions.",
      nodes: [
        {
          id: "customer",
          label: "Customer Interface",
          sublabel: "Blade · JS · QRCode.js",
          detail: "Table QR, cart, AJAX polling",
          layer: "client",
        },
        {
          id: "cashier",
          label: "Cashier POS",
          sublabel: "Blade · html5-qrcode",
          detail: "QR payment scan & receipts",
          layer: "client",
        },
        {
          id: "kitchen",
          label: "Kitchen Display",
          sublabel: "Blade · HTTP PUT",
          detail: "Paid queue & manual refresh",
          layer: "client",
        },
        {
          id: "admin",
          label: "Admin Dashboard",
          sublabel: "Blade · Chart.js",
          detail: "Analytics & product CRUD",
          layer: "client",
        },
        {
          id: "laravel",
          label: "Laravel 13 Application",
          sublabel: "OrderController · DashboardController · ProductController · MidtransService · RoleMiddleware",
          detail: "Validation, RBAC guard (auth:admin), DB transactions, webhook verification",
          layer: "server",
        },
        {
          id: "mysql",
          label: "MySQL Database",
          sublabel: "orders · order_items · products · admins",
          detail: "Eloquent relations, price snapshots & SQL analytics",
          layer: "external",
        },
        {
          id: "midtrans",
          label: "Midtrans Payment Gateway",
          sublabel: "Snap API · Status API · Webhook",
          detail: "Snap tokens, SHA-512 webhook & fallback sync",
          layer: "external",
        },
      ],
      flows: [
        {
          from: "Customer Interface",
          to: "Laravel 13",
          protocol: "HTTP GET/POST · AJAX Polling (5s / 10s)",
          note: "Submits orders via POST /pesan and polls GET /pesanan/{orderNumber}/status-bayar to detect payment confirmation automatically.",
        },
        {
          from: "Cashier POS",
          to: "Laravel 13",
          protocol: "Authenticated HTTP · html5-qrcode",
          note: "Scans customer COD QR codes into /kasir/scan/{orderNumber} and confirms cash payment via POST /kasir/konfirmasi/{orderNumber}.",
        },
        {
          from: "Kitchen Display",
          to: "Laravel 13",
          protocol: "Server-Rendered Blade · HTTP PUT",
          note: "Displays paid orders from /admin/kitchen, updates order status via PUT /admin/orders/{id}, and reloads via a manual Refresh action.",
        },
        {
          from: "Admin Dashboard",
          to: "Laravel 13",
          protocol: "Authenticated HTTP · Chart.js JSON",
          note: "Server-side SQL aggregations in DashboardController serialize into Blade @json payloads rendered by Chart.js.",
        },
        {
          from: "Laravel 13",
          to: "MySQL Database",
          protocol: "Eloquent ORM · DB Transactions",
          note: "Order headers and order_items are committed atomically inside DB::beginTransaction() with rollback on failure.",
        },
        {
          from: "Laravel 13",
          to: "Midtrans Gateway",
          protocol: "REST API (Guzzle/HTTP) · POST Webhook",
          note: "Requests Snap tokens (/snap/v1/transactions), receives SHA-512 signed callbacks (/midtrans/callback), and queries /v2/{orderId}/status as fallback.",
        },
      ],
      syncNote:
        "Synchronization accuracy: NgopiGo does not use WebSockets or a broadcast server. Payment updates rely on Midtrans webhooks, server-side Status API fallback sync, and interval AJAX polling (5s online, 10s COD) on the customer tracking page; Kitchen Display updates via standard HTTP form submissions and manual refresh.",
    },
    workflow: {
      summary:
        "Orders follow a unified lifecycle from table QR scan through payment verification and kitchen fulfillment, branching cleanly between online Midtrans checkout and in-store Cashier QR/COD confirmation.",
      steps: [
        {
          step: "01",
          title: "Scan Table QR",
          detail: "Customer scans the table QR code opening /pesan/{tableNumber} with the table pre-assigned.",
        },
        {
          step: "02",
          title: "Select Menu",
          detail: "Browse categorized available products, adjust item quantities, and add optional preparation notes.",
        },
        {
          step: "03",
          title: "Checkout",
          detail: "Enter name and WhatsApp number, pick Online or COD payment, and submit order inside a DB transaction.",
        },
        {
          step: "04",
          title: "Payment",
          detail: "Complete payment via Midtrans Snap popup/redirect or present the generated COD QR code at the counter.",
        },
        {
          step: "05",
          title: "Order Verification",
          detail: "Midtrans webhook/status sync or Cashier QR scan marks payment_status = paid and status = preparing.",
        },
        {
          step: "06",
          title: "Kitchen Display",
          detail: "Paid orders appear in /admin/kitchen where baristas progress tickets through preparing and ready.",
        },
        {
          step: "07",
          title: "Order Completed",
          detail: "Staff marks the order completed; it moves to Order History, printable receipts, and Admin Analytics.",
        },
      ],
      paymentBranchesTitle: "Dual Payment Verification Paths",
      paymentBranches: [
        {
          name: "Midtrans Online Payment",
          tag: "Snap API · Webhook + Fallback",
          steps: [
            "OrderController creates the order and requests a Snap token via MidtransService (/snap/v1/transactions).",
            "Customer pays in Midtrans Snap popup (QRIS, GoPay, ShopeePay, Virtual Account, or Card) or fallback URL.",
            "POST /midtrans/callback verifies the SHA-512 signature_key; if unavailable locally, 5-second AJAX polling triggers Status API sync.",
            "Verified settlement automatically sets payment_status = paid and status = preparing so the order enters Kitchen Display.",
          ],
        },
        {
          name: "Cashier QR / COD Payment",
          tag: "QRCode.js · html5-qrcode",
          steps: [
            "Order is saved with payment_status = pending and status = pending, redirecting to /pesanan/{orderNumber}.",
            "Confirmation page renders a unique QR code pointing to /kasir/scan/{orderNumber} and polls payment status every 10 seconds.",
            "Cashier scans the customer's QR code using the in-browser html5-qrcode modal and collects cash payment.",
            "Cashier submits POST /kasir/konfirmasi/{orderNumber}, updating payment_status = paid and status = preparing.",
          ],
        },
      ],
    },
    technicalDecisions: [
      {
        heading: "Laravel 13 MVC Architecture & Service Isolation",
        body: [
          "Structured around standard Laravel 13 MVC controllers (OrderController, DashboardController, ProductController, AdminAuthController) paired with Blade views and Vite-bundled Tailwind CSS v4.",
          "Isolated all Midtrans HTTP communication (Snap token creation, item payload mapping, and transaction status checks) inside a dedicated App\\Services\\MidtransService class to keep controllers focused on order flow.",
        ],
      },
      {
        heading: "Relational Database Schema & Transactional Integrity",
        body: [
          "Modeled core entities across products, orders, order_items, and admins using Eloquent relationships (Order hasMany OrderItem; OrderItem belongsTo Order and Product).",
          "Wrapped order header and order_items insertion inside DB::beginTransaction() with automatic rollback on exception, and stored unit price and subtotal snapshots on each order item so future menu price edits never alter historical totals.",
        ],
      },
      {
        heading: "Role-Based Access Control (RBAC)",
        body: [
          "Configured a separate admin authentication guard on the Admin model with explicit role constants (admin, cashier, kitchen) and permission helper methods.",
          "Enforced access at the route layer via custom RoleMiddleware (e.g., middleware(['auth:admin', 'role:admin,cashier'])) while conditionally rendering navigation items and action buttons per role in Blade layouts.",
        ],
      },
      {
        heading: "Midtrans Payment Gateway Integration & Fallback Sync",
        body: [
          "Implemented server-side Snap token generation stored in session with a hosted redirection URL fallback if the client popup fails to initialize.",
          "Excluded /midtrans/callback from CSRF validation in bootstrap/app.php for server-to-server delivery, verified every callback with SHA-512 signature_key comparison via hash_equals(), and added a fallback syncMidtransPaymentIfNeeded() call against Midtrans Status API for environments where webhooks cannot reach localhost.",
        ],
      },
      {
        heading: "Order Lifecycle Management",
        body: [
          "Decoupled payment_status (pending, paid) from operational fulfillment status (pending, preparing, ready, completed, cancelled) to prevent premature food preparation.",
          "The Kitchen Display query filters strictly by payment_status = 'paid' and active fulfillment statuses, while Order History isolates completed and cancelled records for clean auditing.",
        ],
      },
      {
        heading: "Input Validation & Transaction Security",
        body: [
          "Every order request is validated server-side for required customer details, allowed payment methods (in:cod,online), valid product IDs (exists:products,id), and positive integer quantities (integer|min:1).",
          "Order totals are always recalculated on the server from database product records rather than trusting client-side cart totals; staff passwords use Laravel's hashed cast, and the cashier QR scanner validates the /kasir/scan/ URL pattern before redirecting.",
        ],
      },
      {
        heading: "Kitchen Synchronization & Client Payment Polling",
        body: [
          "Rather than introducing WebSocket server infrastructure for a single-venue app, synchronization uses lightweight HTTP patterns: the customer confirmation page polls GET /pesanan/{orderNumber}/status-bayar every 5 seconds for online orders and every 10 seconds for COD orders.",
          "The cashier order index automatically syncs up to 5 recent unpaid online orders on load, while the Kitchen Display renders paid orders directly from MySQL with server-side PUT form transitions and a manual Refresh button.",
        ],
      },
    ],
    challenges: [
      {
        heading: "Reconciling Online Payments When Webhooks Cannot Reach Localhost",
        body: [
          "During development and non-public deployments, Midtrans server-to-server callbacks cannot reach a local server. I paired the SHA-512 verified webhook endpoint with a server-side Status API fallback (syncMidtransPaymentIfNeeded) triggered by customer AJAX polling and cashier order listing loads.",
        ],
      },
      {
        heading: "Preventing Unpaid Orders from Cluttering the Kitchen Queue",
        body: [
          "Supporting both instant online payments and pay-at-counter COD created the risk of baristas preparing unpaid tickets. Separating payment_status from fulfillment status and gating /admin/kitchen strictly on payment_status = 'paid' resolved the ambiguity across both payment flows.",
        ],
      },
    ],
    results: [
      "Unified four operational user roles (Customer, Cashier, Kitchen, Admin) inside a single Laravel 13 + MySQL web application.",
      "Implemented two verified payment flows—Midtrans Snap online payments (with SHA-512 webhook and Status API fallback) and in-store Cashier QR/COD verification via html5-qrcode.",
      "Delivered end-to-end order lifecycle management (pending → preparing → ready → completed / cancelled) with daily queue numbering, thermal receipt printing, and order history.",
      "Built an interactive Chart.js sales analytics dashboard covering 7-day revenue trends, category breakdowns, and selectable 1/3/6/12-month Top 10 product performance.",
      "Open-source codebase on GitHub (github.com/abnibsth/ngopi-go) accompanied by a 3-page Interactive Project Showcase in Figma.",
    ],
    gallery: [],
  },
  {
    slug: "cek-api",
    id: projectCopyId.cekApi,
    title: "Cek API — API Key Monitor",
    summary:
      "Utility web application for validating status, quota usage, rate limits, and latency of API keys instantly.",
    year: "2025",
    type: "Developer Tool / Web App",
    role: "Full-Stack Developer · Solo",
    timeline: "2025",
    status: "Live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "Vercel"],
    demoUrl: "https://cek-api.vercel.app/",
    repoUrl: "https://github.com/abnibsth/cek-api",
    category: "tool",
    order: 2,
    featured: true,
    cover: {
      src: "/images/cekapi.png",
      alt: "Cek API dashboard interface — API Key Monitor",
      altId: "Dasbor Cek API untuk memantau kunci API",
      width: 1600,
      height: 900,
    },
    context: [
      "Developers frequently face sudden runtime errors when API keys expire or run out of quota during application execution.",
      "Cek API was built as a practical tool to inspect API Key health (OpenAI, Anthropic, Google, etc.) without opening individual provider dashboards.",
    ],
    problem: [
      "Checking remaining credits across multiple providers requires separate logins and time-consuming manual requests.",
      "High risk of production runtime failures if API keys expire unexpectedly.",
    ],
    solution: [
      "Engineered a high-speed web app that tests API keys securely, returning quota, rate limit, and status.",
      "Designed a modern UI with status indicators, latency tracking, and instant verification logs.",
    ],
    contribution: [
      "Built the web application and API endpoint testing mechanisms from scratch and deployed on Vercel.",
      "Ensured API key verification is executed securely at serverless edge locations without storing sensitive user credentials.",
    ],
    technicalDecisions: [
      {
        heading: "Edge Serverless Credential Security",
        body: [
          "Processed API Key checks through transient Next.js API Routes, ensuring credentials are never stored in databases or server logs.",
        ],
      },
      {
        heading: "CORS & Timeout Management",
        body: [
          "Implemented serverless proxy mechanisms to bypass CORS restrictions when pinging provider verification endpoints.",
        ],
      },
    ],
    challenges: [
      {
        heading: "Normalizing Diverse API Provider Responses",
        body: [
          "Different API providers use completely different error structures and rate-limit headers. I built a response normalization layer to output unified status payloads.",
        ],
      },
    ],
    results: [
      "Live deployment on https://cek-api.vercel.app/ available for free use.",
      "Instant API key verification with sub-300ms latency.",
      "Open Source Repository on GitHub: github.com/abnibsth/cek-api.",
    ],
    gallery: [
      {
        src: "/images/cekapi.png",
        alt: "Cek API main interface",
        altId: "Antarmuka utama Cek API",
        width: 1600,
        height: 900,
        caption: "Status monitoring and API key validation interface on Cek API.",
        captionId: "Tampilan pemantauan status dan validasi kunci API di Cek API.",
      },
    ],
  },
  {
    slug: "pelita-hati",
    id: projectCopyId.pelitaHati,
    title: "Pelita Hati — Digital Posyandu",
    summary:
      "A hierarchical digital Posyandu management platform (SiPosyandu Jakarta) integrating regional administration, toddler growth tracking with WHO Z-Score calculations, immunization logs, Puskesmas referrals, SKDN reporting, and a read-only parent portal across six user roles.",
    year: "2025",
    type: "Digital Posyandu & Health Information Platform",
    role: "Independent Full-Stack Developer",
    timeline: "2025",
    status: "Not Deployed",
    stack: [
      "Laravel 13",
      "PHP",
      "MySQL",
      "Tailwind CSS",
      "JavaScript",
      "Chart.js",
      "Vite",
    ],
    preview: {
      type: "figma",
      kind: "showcase",
      url: "https://www.figma.com/proto/P1yfFo7jmpXe1fz8h1sTRB/Pelita-Hati?node-id=6-23&p=f&t=6D5RdFsNRIsXd4DO-1&scaling=min-zoom&content-scaling=fixed&page-id=4%3A2",
    },
    repoUrl: "https://github.com/abnibsth/pelita-hati",
    category: "fullstack",
    order: 1,
    featured: true,
    cover: {
      src: "/images/pelita-hati.png",
      alt: "Pelita Hati landing page — Digital Posyandu Infrastructure",
      altId: "Halaman utama Pelita Hati, platform Posyandu digital",
      width: 1600,
      height: 900,
    },
    context: [
      "Community health posts (Posyandu) across Jakarta traditionally record toddler weighing, immunization histories, and attendance on paper KMS booklets and manual ledgers—making regional rollups slow and stunting follow-ups hard to coordinate.",
      "Pelita Hati (SiPosyandu Jakarta) digitizes the complete Posyandu hierarchy—from city health office down to districts, sub-districts, Puskesmas clinics, Posyandu posts, and parents—inside a single Laravel 13 web platform.",
    ],
    problem: [
      "Manual paper-based growth logging slows down monthly Posyandu sessions and increases calculation errors when classifying nutritional status or identifying stunting risks early.",
      "Health offices and Puskesmas clinicians lack centralized visibility across regions, while parents have no self-service digital access to track their own child's growth and immunization history.",
    ],
    solution: [
      "Built a six-role web platform with hierarchical regional data scoping (Kecamatan → Kelurahan → Posyandu / Puskesmas → Balita) and separate login paths for parents (/login) and field/government staff (/petugas/login).",
      "Implemented dedicated Laravel domain services—GiziCalculator for automated WHO 2005 LMS Z-Score classification (BB/U, TB/U, BB/TB) and ReportGenerator for SKDN coverage, stunting monitoring, and Chart.js regional analytics.",
    ],
    contribution: [
      "Architected and developed the entire full-stack system independently—including 12 relational MySQL tables, six role-scoped route groups, authorization policies, WHO anthropometric calculation service, SKDN report engine, and Blade + Tailwind CSS v4 dashboards.",
      "Structured strict regional and parental access boundaries so every role sees only the districts, Posyandu posts, clinics, or children within its authorized jurisdiction.",
    ],
    roleFeatures: [
      {
        role: "Admin Kota (City Health Office)",
        access: "auth · role:admin_kota · /admin-kota/*",
        summary:
          "Top-level provincial oversight across all DKI Jakarta districts, sub-districts, Posyandu posts, and staff.",
        features: [
          {
            title: "City-Wide Regional & User Governance",
            description:
              "Full CRUD over Kecamatan, Kelurahan, Posyandu, Users (with active/inactive status toggle), Balita, and Growth Records across all regions.",
          },
          {
            title: "Stunting & SKDN Executive Dashboard",
            description:
              "Chart.js bar chart plotting stunting rates per kecamatan against a 20% intervention threshold line, 6-month visit trend line chart, and city-wide malnutrition priority lists.",
          },
        ],
      },
      {
        role: "Admin Kecamatan & Admin Kelurahan",
        access: "auth · role:admin_kecamatan / admin_kelurahan",
        summary:
          "Scoped regional administration automatically restricted to each official's assigned kecamatan_id or kelurahan_id.",
        features: [
          {
            title: "Scoped Wilayah & Staff Administration",
            description:
              "Admin Kecamatan manages kelurahan, posyandu, and staff in its district; Admin Kelurahan manages posyandu and kader accounts within its sub-district.",
          },
          {
            title: "Regional SKDN, Immunization & Schedule Monitoring",
            description:
              "Tracks monthly SKDN coverage, immunization recaps, malnutrition cases, and 7-day upcoming Posyandu schedule reminders within each jurisdiction.",
          },
        ],
      },
      {
        role: "Nakes Puskesmas (Health Workers)",
        access: "auth · role:nakes_puskesmas · /nakes/*",
        summary:
          "Clinical staff focused on malnutrition referrals, Puskesmas immunizations, and medical follow-ups within their Puskesmas area.",
        features: [
          {
            title: "Malnutrition Referral Workflow",
            description:
              "Create, review, and update toddler referrals (Dirujuk → Diteruskan → Selesai) via NakesRujukanController with delete routes intentionally disabled for clinical audit preservation.",
          },
          {
            title: "Clinical Immunization & Growth Logging",
            description:
              "Record and update Puskesmas immunization entries (vaccine type, batch number, date, location), add growth checks, and monitor high-risk malnutrition cases.",
          },
        ],
      },
      {
        role: "Kader Posyandu (Field Volunteers)",
        access: "auth · role:kader · /kader/*",
        summary:
          "Frontline Posyandu operators scoped strictly to their assigned posyandu_id for monthly weighing sessions.",
        features: [
          {
            title: "Attendance, Toddler CRUD & Growth Weighing",
            description:
              "Manage Posyandu profile and toddler rosters, record monthly session attendance (Kehadiran), and input anthropometric measurements auto-scored by GiziCalculator.",
          },
          {
            title: "Posyandu Immunization & SKDN Recap",
            description:
              "Log immunizations administered during Posyandu sessions and track monthly Posyandu SKDN participation, attendance averages, and active malnutrition alerts.",
          },
        ],
      },
      {
        role: "Orangtua (Parents)",
        access: "auth · role:orangtua · /orangtua/*",
        summary:
          "Read-only family portal scoped exclusively to toddlers linked to the parent's user_id.",
        features: [
          {
            title: "Self-Registration & Child Growth History",
            description:
              "Parents register via /register and monitor linked children's profiles, Posyandu location, historical weight/height logs, and calculated nutritional status.",
          },
          {
            title: "Immunization History & Profile Control",
            description:
              "Review complete child immunization records and update personal contact details without write access to clinical records.",
          },
        ],
      },
    ],
    architecture: {
      summary:
        "Pelita Hati uses a monolithic Laravel 13 MVC architecture backed by MySQL with hierarchical role-based route groups, Laravel authorization policies, and dedicated calculation and reporting services.",
      nodes: [
        {
          id: "admins",
          label: "Regional Admins",
          sublabel: "Blade · Chart.js",
          detail: "Kota, Kec & Kel SKDN",
          layer: "client",
        },
        {
          id: "nakes",
          label: "Nakes Puskesmas",
          sublabel: "Blade · Referrals",
          detail: "Referrals & vaccines",
          layer: "client",
        },
        {
          id: "kader",
          label: "Kader Posyandu",
          sublabel: "Blade · Field Entry",
          detail: "Growth & attendance",
          layer: "client",
        },
        {
          id: "orangtua",
          label: "Parent Portal",
          sublabel: "Blade · Read-Only",
          detail: "Own child records",
          layer: "client",
        },
        {
          id: "laravel",
          label: "Laravel 13 Application",
          sublabel: "CheckRole · Policies · GiziCalculator · ReportGenerator · DashboardController",
          detail: "6-role hierarchical RBAC, dual login portals (/login, /petugas/login), CSRF & validation",
          layer: "server",
        },
        {
          id: "mysql",
          label: "MySQL Database",
          sublabel: "12 tables · regions · balitas · records",
          detail: "Wilayah hierarchy, clinical logs & audit_logs",
          layer: "external",
        },
        {
          id: "analytics",
          label: "Domain Services & Charts",
          sublabel: "GiziCalculator · ReportGenerator · Chart.js",
          detail: "WHO 2005 LMS Z-Score & SKDN rollups",
          layer: "external",
        },
      ],
      flows: [
        {
          from: "Regional Admins",
          to: "Laravel 13",
          protocol: "Authenticated HTTP · Chart.js JSON",
          note: "Admin Kota, Kecamatan, and Kelurahan access regionally filtered dashboards, wilayah CRUD, and Chart.js stunting/visit visualizations.",
        },
        {
          from: "Nakes Puskesmas",
          to: "Laravel 13",
          protocol: "Authenticated HTTP · role:nakes_puskesmas",
          note: "Manages malnutrition referrals (without delete route) and Puskesmas immunization/growth entries for toddlers in their Puskesmas scope.",
        },
        {
          from: "Kader Posyandu",
          to: "Laravel 13",
          protocol: "Authenticated HTTP · role:kader",
          note: "Submits session attendance, toddler registrations, weighing inputs, and Posyandu immunizations scoped strictly to posyandu_id.",
        },
        {
          from: "Parent Portal",
          to: "Laravel 13",
          protocol: "Authenticated HTTP · role:orangtua",
          note: "Reads linked child profiles, growth history, and immunization logs through read-only routes protected by Balita authorization policies.",
        },
        {
          from: "Laravel 13",
          to: "MySQL Database",
          protocol: "Eloquent ORM · Scoped SQL Queries",
          note: "Stores hierarchical wilayah tables, toddler clinical records (growth, immunization, vitamin, attendance, referrals), and audit_logs.",
        },
        {
          from: "Laravel 13",
          to: "Domain Services",
          protocol: "In-Process PHP Services · Blade @json",
          note: "PertumbuhanController invokes GiziCalculator on every save/update; DashboardController invokes ReportGenerator to compute SKDN and Chart.js datasets.",
        },
      ],
      syncNote:
        "Architecture note: Pelita Hati is a standard server-rendered Laravel 13 application using synchronous HTTP request-response flows and MySQL queries (no WebSocket server or automated PDF export package). All dashboards and SKDN reports reflect live database state on page load.",
    },
    workflow: {
      sectionTitle: "Posyandu Service & Referral Workflow",
      summary:
        "Monthly Posyandu operations connect field weighing and immunization logging directly to automated nutritional classification, clinical referrals, regional SKDN dashboards, and parent visibility.",
      steps: [
        {
          step: "01",
          title: "Role-Based Login",
          detail: "Parents sign in at /login and staff at /petugas/login; /dashboard redirects automatically to 1 of 6 role dashboards.",
        },
        {
          step: "02",
          title: "Wilayah & Toddler Setup",
          detail: "Admins maintain Kecamatan, Kelurahan, and Posyandu records; Kader/Admins register toddlers and link parent accounts.",
        },
        {
          step: "03",
          title: "Session Attendance",
          detail: "On Posyandu day, Kader records each toddler's attendance (Kehadiran) to feed monthly participation metrics.",
        },
        {
          step: "04",
          title: "Growth & Z-Score Check",
          detail: "Kader or Nakes inputs weight, height, and circumferences; GiziCalculator computes WHO 2005 LMS Z-Scores and nutritional status.",
        },
        {
          step: "05",
          title: "Immunization Logging",
          detail: "Kader or Nakes records vaccine type (HB-0 through Campak-Rubella), date, batch number, and administration site.",
        },
        {
          step: "06",
          title: "Referral Escalation",
          detail: "Malnutrition and stunting flags surface on Nakes dashboards for Puskesmas referral tracking (Dirujuk → Diteruskan → Selesai).",
        },
        {
          step: "07",
          title: "SKDN & Parent Review",
          detail: "ReportGenerator updates S/K/D/N coverage and stunting charts per region while parents review child records read-only.",
        },
      ],
      paymentBranchesTitle: "Field Monitoring vs. Clinical Escalation Paths",
      paymentBranches: [
        {
          name: "Routine Posyandu Monitoring",
          tag: "Kader Posyandu · Orangtua",
          steps: [
            "Kader checks upcoming Posyandu schedule and records toddler attendance for the current month.",
            "Kader enters anthropometric measurements; GiziCalculator classifies normal, kurang, lebih, gizi_buruk, or stunting.",
            "Any scheduled immunizations are logged with batch numbers and clinical notes.",
            "Updated history immediately appears in the linked Parent portal and Posyandu monthly SKDN totals.",
          ],
        },
        {
          name: "Clinical Referral & Regional Oversight",
          tag: "Nakes Puskesmas · Regional Admins",
          steps: [
            "Toddlers flagged with gizi_buruk (Z < -3) or stunting (TB/U < -2) appear in priority intervention lists.",
            "Nakes Puskesmas opens a referral record documenting complaint, nutritional status, and medical follow-up.",
            "Nakes tracks referral progression through Dirujuk → Diteruskan → Selesai without destructive delete permissions.",
            "Admin Kelurahan, Kecamatan, and Kota dashboards aggregate SKDN coverage and highlight districts above the 20% stunting threshold.",
          ],
        },
      ],
    },
    technicalDecisions: [
      {
        heading: "Six-Role Hierarchical RBAC & Dual Login Entrypoints",
        body: [
          "Implemented custom CheckRole middleware aliased as role in bootstrap/app.php protecting six dedicated route prefixes (/admin-kota, /admin-kecamatan, /admin-kelurahan, /nakes, /kader, /orangtua) alongside Laravel Gate policies on toddler records.",
          "Separated parent authentication (/login, /register) from staff authentication (/petugas/login) while sharing a unified AuthController and role-based /dashboard redirector.",
        ],
      },
      {
        heading: "12-Table Relational Wilayah & Clinical Schema",
        body: [
          "Modeled the administrative hierarchy cleanly in MySQL (kecamatans → kelurahans → posyandus → balitas, plus puskesmas per kecamatan) linked to clinical tables (pertumbuhan_records, imunisasi_records, vitamin_records, kehadirans, rujukans) and audit_logs.",
          "Scoping foreign keys on users (kecamatan_id, kelurahan_id, posyandu_id, puskesmas_id) and balitas (user_id) enforces multi-tenant-style regional isolation at the query layer.",
        ],
      },
      {
        heading: "WHO 2005 LMS Anthropometric Service (GiziCalculator)",
        body: [
          "Encapsulated Z-Score math inside App\\Services\\GiziCalculator using the WHO 2005 Lambda-Mu-Sigma formula Z = [(X/M)^L - 1] / (L * S) across BB/U, TB/U, and BB/TB indices stratified by child gender and closest age/height reference points.",
          "PertumbuhanController automatically runs GiziCalculator on both record creation and edits, storing rounded Z-Scores and derived status_gizi directly on pertumbuhan_records for fast dashboard querying.",
        ],
      },
      {
        heading: "Centralized SKDN & Health Analytics Engine (ReportGenerator)",
        body: [
          "Built App\\Services\\ReportGenerator to calculate standardized Posyandu SKDN indicators (Sasaran 0–59 months, Kunjungan, Diberi/weighed, Nutrisi/malnutrition, plus coverage percentage) across Posyandu, Kelurahan, and Kecamatan levels.",
          "Exposed immunization breakdowns (11 standard vaccines from HB-0 to Campak-Rubella), latest-record nutritional distributions, and 12-month growth trend arrays consumed by Blade dashboards and Chart.js visualizations.",
        ],
      },
      {
        heading: "Server-Side Validation & Clinical Data Integrity",
        body: [
          "Enforced strict physiological bounds in PertumbuhanController (measurement date <= today, weight 0–50 kg, height 30–150 cm, optional head 20–80 cm and arm 5–50 cm circumferences) combined with Gate::authorize('update', $balita).",
          "Protected referral records by excluding destroy from NakesRujukanController routes, restricted parent accounts strictly to read-only child endpoints, and included an audit_logs model/table to track sensitive changes.",
        ],
      },
    ],
    challenges: [
      {
        heading: "Enforcing Strict Data Isolation Across Six Overlapping Roles",
        body: [
          "Multiple roles interact with the same Balita and Pertumbuhan models at different geographic scopes (city, district, sub-district, clinic, post, or single family). Combining role-prefixed route middleware with Gate policies and regional foreign-key scoping prevented cross-region data leaks while reusing shared controllers.",
        ],
      },
      {
        heading: "Keeping Nutritional Classification Consistent Across Edits & Dashboards",
        body: [
          "Calculating WHO Z-Scores ad-hoc in views would slow regional dashboards and risk inconsistent classifications. Computing and persisting z_score_bbu, z_score_tbu, z_score_bbtb, and status_gizi through GiziCalculator on every write kept city-wide aggregations fast and consistent.",
        ],
      },
    ],
    results: [
      "Implemented a six-role hierarchical Posyandu information system (Admin Kota, Admin Kecamatan, Admin Kelurahan, Nakes Puskesmas, Kader Posyandu, Orangtua) inside one Laravel 13 + MySQL codebase.",
      "Automated WHO 2005 LMS Z-Score computation (BB/U, TB/U, BB/TB) and five-tier nutritional status classification via GiziCalculator.",
      "Built multi-level SKDN reporting, 11-vaccine immunization tracking, Puskesmas malnutrition referral management, and Chart.js stunting/visit analytics via ReportGenerator.",
      "Delivered a 12-table relational schema with regional foreign-key scoping, Gate policies, and audit_logs tracking.",
      "Open-source codebase on GitHub (github.com/abnibsth/pelita-hati) accompanied by an Interactive Project Showcase in Figma.",
    ],
    gallery: [],
  },

  /* --------------------------------------------------------------------------
   * Produk yang dikerjakan selama magang di PT Bintang Pitu Global.
   *
   * Ketiganya produk perusahaan, bukan proyek pribadi — `role` menyebutkan itu
   * secara eksplisit. Menyajikan kerja tim sebagai karya solo adalah hal
   * pertama yang akan ketahuan saat wawancara teknis.
   *
   * `featured: false` supaya homepage tetap menampilkan empat project pilihan;
   * ketiganya muncul di halaman arsip.
   * ----------------------------------------------------------------------- */
  {
    slug: "karaja",
    id: projectCopyId.karaja,
    title: "Karaja — HR Management Platform",
    summary:
      "Production HR platform that brings employee records, attendance, leave, overtime, and payroll into one integrated system for Indonesian businesses.",
    year: "2026",
    type: "HR Management SaaS Platform",
    role: "Full Stack Developer Intern · PT Bintang Pitu Global",
    timeline: "Aug 2026 — Feb 2027",
    status: "Live",
    stack: ["Laravel", "PHP", "Inertia.js", "Tailwind CSS", "PostgreSQL"],
    demoUrl: "https://karaja.icu/",
    category: "fullstack",
    featured: false,
    order: 5,
    cover: {
      src: "/images/projects/karaja.png",
      alt: "Karaja HR platform landing page showing the mobile attendance application",
      altId: "Halaman utama platform HR Karaja yang menampilkan aplikasi absensi mobile",
      width: 1600,
      height: 900,
    },
    context: [
      "Many Indonesian companies still spread HR work across separate tools: attendance in one app, leave requests over chat, and payroll in spreadsheets.",
      "Karaja consolidates field attendance, shift and overtime management, payroll automation, and workforce analytics into a single platform.",
    ],
    problem: [
      "When each HR function lives in its own tool, the same employee data is re-entered several times — which costs administrative hours and introduces errors that only surface at payroll time.",
      "Without one shared source of data, management has no reliable basis for workforce decisions.",
    ],
    solution: [
      "Built an integrated platform covering four areas: attendance and field operations, shift, leave and overtime management, payroll automation with compliance rules, and an executive HR data centre.",
      "Designed the employee-facing interface around a mobile attendance flow with operating-hour and office-radius checks, so clock-ins are validated at the point of entry rather than corrected later.",
    ],
    contribution: [
      "Worked within the engineering team on the platform's web interfaces and their integration with the Laravel backend through Inertia.js.",
      "Implemented responsive page layouts and reusable interface components used across the HR modules.",
    ],
    technicalDecisions: [],
    challenges: [],
    results: [
      "Live in production at karaja.icu as one of PT Bintang Pitu Global's PITUONE product line.",
    ],
    gallery: [],
  },
  {
    slug: "indokerja",
    id: projectCopyId.indokerja,
    title: "IndoKerja — AI Career Platform",
    summary:
      "Career and recruitment ecosystem combining job listings, verified freelancers with project escrow, and an AI CV builder with career matching.",
    year: "2026",
    type: "Career & Recruitment Platform",
    role: "Full Stack Developer Intern · PT Bintang Pitu Global",
    timeline: "Aug 2026 — Feb 2027",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API", "PostgreSQL"],
    demoUrl: "https://indokerja.id/",
    category: "ai",
    featured: false,
    order: 6,
    cover: {
      src: "/images/projects/indokerja.png",
      alt: "IndoKerja landing page showing job listings and the AI CV builder",
      altId: "Halaman utama IndoKerja dengan daftar lowongan dan pembuat CV berbasis AI",
      width: 1600,
      height: 900,
    },
    context: [
      "Job seekers in Indonesia typically juggle several disconnected services: one site for vacancies, another for freelance work, and a separate tool to write a CV that applicant tracking systems can actually read.",
      "IndoKerja brings job listings, freelance projects, company directories, and AI-assisted CV preparation into one ecosystem.",
    ],
    problem: [
      "Applications are rejected before a human reads them because CVs are not formatted for applicant tracking systems, and candidates get no feedback on why.",
      "Freelance work carries payment risk on both sides when there is no neutral party holding the funds.",
    ],
    solution: [
      "Built an AI CV builder that parses an existing PDF, refills it into an ATS-standard template, and scores how well it matches a given vacancy.",
      "Implemented a verified freelancer directory with project escrow, so funds are held until agreed work is delivered, plus a dispute path when it is not.",
    ],
    contribution: [
      "Worked within the engineering team on the Next.js front-end and its integration with the platform's REST API.",
      "Built responsive interface components for the job listing, company directory, and freelancer discovery flows.",
    ],
    technicalDecisions: [],
    challenges: [],
    results: [
      "Live in production at indokerja.id with active job listings from partner companies.",
    ],
    gallery: [],
  },
  {
    slug: "bintang-pitu-global",
    id: projectCopyId.bintangPituGlobal,
    title: "PT Bintang Pitu Global — Corporate Site",
    summary:
      "Company website and product showcase for a business software vendor, presenting its ERP, HR, CRM, and POS product line to prospective clients.",
    year: "2026",
    type: "Corporate Website & Product Showcase",
    role: "Full Stack Developer Intern · PT Bintang Pitu Global",
    timeline: "Aug 2026 — Feb 2027",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    demoUrl: "https://bintangpituglobal.com/",
    category: "web",
    featured: false,
    order: 7,
    cover: {
      src: "/images/projects/bintangpitu.png",
      alt: "PT Bintang Pitu Global corporate website landing page",
      altId: "Halaman utama situs perusahaan PT Bintang Pitu Global",
      width: 1600,
      height: 900,
    },
    context: [
      "PT Bintang Pitu Global sells a multi-module business system — ERP, HR, CRM, POS, and ticketing — to companies that usually arrive with one specific operational problem rather than a wish to replace everything.",
      "The site had to present a broad product line without overwhelming a visitor who only wants to fix one thing.",
    ],
    problem: [
      "A product catalogue presented as a flat list forces prospects to work out for themselves which module answers their problem, and most simply leave.",
      "Enterprise software pages tend to describe features rather than the operational pain those features remove.",
    ],
    solution: [
      "Structured the page around the problem rather than the catalogue — 'choose the module for the part that is messy' — so visitors enter through their own situation and reach the relevant product from there.",
      "Built a navigation menu that explains each product in one line, plus a consultation request form as the primary conversion path.",
    ],
    contribution: [
      "Worked within the engineering team on the Next.js site, building the page sections, product navigation, and responsive layout.",
      "Implemented the bilingual interface and the consultation request flow.",
    ],
    technicalDecisions: [],
    challenges: [],
    results: [
      "Live in production at bintangpituglobal.com as the company's primary sales channel.",
    ],
    gallery: [],
  },
];

/** Batas project yang tampil di homepage (PRD 10.2: 3–5 project). */
export const FEATURED_LIMIT = 4;

const byOrder = (a: Project, b: Project) => a.order - b.order;

/** Semua project, selalu urut sesuai `order`. Dipakai halaman arsip. */
export const orderedProjects = [...projects].sort(byOrder);

/**
 * Project yang tampil di homepage: hanya yang ditandai `featured`, urut sesuai
 * `order`, dan dipotong di FEATURED_LIMIT. Pemotongan dilakukan di sini, bukan
 * di komponen, supaya batasnya tidak bisa terlewat oleh pemanggil baru.
 */
export const featuredProjects = orderedProjects
  .filter((project) => project.featured)
  .slice(0, FEATURED_LIMIT);

export function toProjectCardData(project: Project): ProjectCardData {
  const { slug, title, summary, role, status, demoUrl, repoUrl, cover, stack, category, id } =
    project;
  return {
    slug, title, summary, role, status, demoUrl, repoUrl, cover, stack, category,
    id: { title: id.title, summary: id.summary, role: id.role },
  };
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };

  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
