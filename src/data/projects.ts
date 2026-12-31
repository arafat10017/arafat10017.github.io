export type ProjectCategory = "ai-ml" | "systems";

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured: boolean;
  year: string;
  stack: string[];
  highlights: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "cattle-vision-tasks",
    title: "Cattle Vision Tasks",
    tagline:
      "Reproducible computer-vision pipelines for cattle disease classification, multi-view re-identification, and non-contact weight estimation.",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    featured: true,
    year: "2026",
    stack: ["PyTorch", "TensorFlow", "OpenCV", "Ultralytics", "Keras"],
    highlights: [
      "Benchmarked ResNet-50 and ConvNeXt-Tiny embeddings with ArcFace, supervised contrastive, triplet, and combined losses across four re-identification protocols.",
      "Built YOLO-based cropping, cross-validation, and weight-estimation ensembles reaching validation R² ≈ 0.779, supporting the Elsevier Q1 publication.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/thesis_code_cattle",
  },
  {
    slug: "invoice-document-intelligence",
    title: "Invoice Document Intelligence",
    tagline:
      "End-to-end AI invoice ingestion, evidence-verified structured extraction, arithmetic validation, human review UI, and Reciprocal Rank Fusion hybrid search.",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    featured: true,
    year: "2026",
    stack: ["FastAPI", "Next.js", "PostgreSQL", "ChromaDB", "Redis", "Celery", "Tesseract OCR", "PyMuPDF"],
    highlights: [
      "Ingests digital/scanned PDFs (PyMuPDF, Poppler + Tesseract OCR), preprocessed images (OpenCV CLAHE), and multi-sheet spreadsheets (XLSX/XLS/CSV) with null-first extraction and verbatim evidence verification.",
      "Validates line-item arithmetic, SHA-256/fuzzy duplicates, and indexes documents into PostgreSQL (tsvector) and ChromaDB for RRF hybrid search with a Next.js side-by-side review UI.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/invoice-document-intelligence",
  },
  {
    slug: "little-english-buddy",
    title: "Little English Buddy",
    tagline:
      "Child-safe English learning chatbot for ages 3–7 featuring a structured 33-activity curriculum, deterministic fallback, and math-gated parental controls.",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    featured: true,
    year: "2026",
    stack: ["FastAPI", "Next.js", "React", "Tailwind CSS", "SQLAlchemy", "PostgreSQL", "Groq"],
    highlights: [
      "Built with FastAPI (async SQLAlchemy) and Next.js 16, pairing a deterministic default provider and bounded Groq Llama-3.3-70b inference with a 5-tier child-safety ladder and PII redaction.",
      "Includes a 3-level curriculum (33 activities), an 8/10 progression engine, inline SVG mascot (Pip), and parental analytics—verified across 71 automated backend, frontend, and E2E tests.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/Little-English-Buddy",
    liveUrl: "https://brimsel-assesment.vercel.app/",
  },
  {
    slug: "onbajar-frontend",
    title: "Onbajar E-Commerce Frontend",
    tagline:
      "Typed Next.js App Router storefront with modular product, catalog, variant selection, SWR data fetching, and checkout flows.",
    category: "systems",
    categoryLabel: "Systems & SWE",
    featured: true,
    year: "2026",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "SWR"],
    highlights: [
      "Architected structured App Router routes across Home, Products, Product Details, and Checkout pages.",
      "Built a reusable UI component system for product cards, responsive grids, Framer Motion transitions, and persistent Zustand cart/quantity controls.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/onbajar-frontend",
    liveUrl: "https://onbajar-frontend.vercel.app/",
  },
  {
    slug: "asr-ocr-pipeline",
    title: "ASR-OCR Pipeline",
    tagline:
      "Dual-endpoint AI service for Bengali/English speech transcription and evidence-preserving medical lab report extraction.",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    featured: false,
    year: "2026",
    stack: ["FastAPI", "Faster-Whisper", "Mistral OCR", "Groq", "Pydantic"],
    highlights: [
      "Designed a two-stage language-routing pipeline with Groq detection and language-specific Faster-Whisper models for noisy bilingual audio.",
      "Implemented Clean Architecture Mistral OCR parsing with deterministic unit normalization across ~40 variants and conservative numeric validation.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/asr-ocr-pipeline",
  },
  {
    slug: "fintech-wallet-engine",
    title: "Fintech Wallet Engine",
    tagline:
      "Multi-tenant ledger and wallet REST API engineered for atomic transfers, strict concurrency safety, and double-spend prevention.",
    category: "systems",
    categoryLabel: "Systems & SWE",
    featured: false,
    year: "2026",
    stack: ["Django", "DRF", "PostgreSQL", "Docker"],
    highlights: [
      "Supported API-key tenant isolation, deposits, withdrawals, atomic transfers, and cursor-paginated transaction histories.",
      "Prevented double spends and deadlocks via idempotency keys (SHA-256 payload hashing), ordered SELECT FOR UPDATE row locks, and an append-only ledger verified by concurrency tests.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/fintech-wallet-engine",
  },
  {
    slug: "unibot",
    title: "UniBot",
    tagline:
      "RAG-powered university course assistant answering student queries from fragmented course materials without fine-tuning.",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    featured: false,
    year: "2026",
    stack: ["FastAPI", "Next.js", "ChromaDB", "LlamaIndex", "Groq"],
    highlights: [
      "Built multi-stage ingestion using Unstructured.io, overlap-aware chunking, automatic course-code detection, and all-MiniLM-L6-v2 embeddings.",
      "Paired ChromaDB vector retrieval with Groq Llama-3.3-70b generation behind a FastAPI and Next.js/Tailwind interface.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/AI-powered-chatbot",
  },
  {
    slug: "drone-traffic-analyzer",
    title: "Drone Traffic Analyzer",
    tagline:
      "Asynchronous aerial video analytics pipeline for vehicle detection, ByteTrack multi-object tracking, and traffic reporting.",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    featured: false,
    year: "2026",
    stack: ["FastAPI", "Next.js", "YOLO", "OpenCV", "PyTorch"],
    highlights: [
      "Mitigated double-counting under camera motion by combining YOLO vehicle detection with ByteTrack unique track-ID aggregation.",
      "Generated annotated MP4 outputs, CSV event logs, and JSON summary metrics through an async FastAPI + Next.js workflow.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/drone-traffic-analyzer",
    liveUrl: "https://drone-traffic-analyzer.vercel.app/",
  },
  {
    slug: "cropintel",
    title: "CropIntel",
    tagline:
      "Agricultural decision-support platform combining rice-yield forecasting, leaf disease detection, and fertilizer optimization.",
    category: "ai-ml",
    categoryLabel: "AI & ML",
    featured: false,
    year: "2025",
    stack: ["PyTorch", "XGBoost", "FastAPI", "Streamlit", "PuLP"],
    highlights: [
      "Evaluated Random Forest, XGBoost, and LightGBM on agro-climatic, NDVI, and irrigation data across Aman, Aus, and Boro seasons using LOYO and 5-fold CV.",
      "Selected-feature Random Forest reached MAE 0.254, RMSE 0.394, and R² 0.767, integrated with PuLP fertilizer allocation.",
    ],
    repoUrl: "https://github.com/uthsobcb/cropintel",
  },
  {
    slug: "movie-ticket-service",
    title: "Movie Ticket Service",
    tagline:
      "Web-based cinema ticketing service for browsing movies, managing showtimes, selecting seats, and booking tickets.",
    category: "systems",
    categoryLabel: "Systems & SWE",
    featured: false,
    year: "2025",
    stack: ["Python", "Flask", "MySQL", "HTML/Jinja2", "SQL"],
    highlights: [
      "Built server-rendered Flask routes and Jinja2 templates backed by a relational MySQL schema for user profiles, movie catalogs, and ticket reservations.",
      "Implemented showtime selection, seat reservation workflows, and session handling with SQL-backed persistence.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/Movie-Ticket-Service",
  },
  {
    slug: "vet-connect-medi-care",
    title: "Vet Connect Medi Care",
    tagline:
      "Full-stack veterinary healthcare and pet adoption platform with multi-role RBAC, payments, and PDF receipts.",
    category: "systems",
    categoryLabel: "Systems & SWE",
    featured: false,
    year: "2025",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Multer"],
    highlights: [
      "Implemented multi-role JWT + BCrypt authentication and RBAC across User, Shelter, and Admin portals.",
      "Built appointment scheduling, medical records, shelter bookings with Multer uploads, bKash/Nagad flows, PDF receipts, and an interactive vet assistant.",
    ],
    repoUrl: "https://github.com/Ranger-DRAX/Vet_Connect_Medi_Care",
  },
];
