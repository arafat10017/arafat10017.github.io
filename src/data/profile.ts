export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  coursework: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  event: string;
  year: string;
}

export interface CvDocument {
  id: string;
  label: string;
  roleFocus: string;
  filename: string;
  href: string;
}

export const PROFILE = {
  name: "Abdur Rahman Arafat",
  shortName: "Arafat",
  handle: "Ranger-DRAX",
  headline: "Software Engineer, AI/ML Engineer & Researcher",
  status: "Open to SWE, AI/ML & Research roles",
  location: "Dhaka, Bangladesh",
  email: "abdurrahmanarafat10017@gmail.com",
  siteUrl: "https://arafat10017.github.io",
  photo: "/personalPhotos/Photo1.JPG",
  bio: "Building production AI systems, fault-tolerant backend architectures, and applied computer vision & retrieval research—spanning legal RAG pipelines, Bangla ASR services, and fintech data platforms.",
  socials: {
    github: "https://github.com/Ranger-DRAX",
    linkedin: "https://linkedin.com/in/arafat10017",
    scholar: "https://scholar.google.com/citations?user=x5zYMuUAAAAJ",
  },
  codingProfiles: [
    { label: "Codeforces", handle: "DRAX_10017", url: "https://codeforces.com/profile/DRAX_10017" },
    { label: "LeetCode", handle: "thunderarfat10017", url: "https://leetcode.com/u/thunderarfat10017/" },
    { label: "HackerRank", handle: "DRAX_10017", url: "https://www.hackerrank.com/profile/DRAX_10017" },
    { label: "Kaggle", handle: "rangerdrax", url: "https://www.kaggle.com/rangerdrax" },
  ],
  cvDocuments: [
    {
      id: "aiml",
      label: "AI / ML Engineer CV",
      roleFocus: "LLMs, RAG, Computer Vision, Speech & MLOps",
      filename: "Abdur-Rahman-Arafat-CV-AIML.pdf",
      href: "/cv/Abdur-Rahman-Arafat-CV-AIML.pdf",
    },
    {
      id: "swe",
      label: "Software Engineer CV",
      roleFocus: "Backend Systems, APIs, Full-Stack & Distributed Auth",
      filename: "Abdur-Rahman-Arafat-CV-SWE.pdf",
      href: "/cv/Abdur-Rahman-Arafat-CV-SWE.pdf",
    },
    {
      id: "academia",
      label: "Academic & Research CV",
      roleFocus: "Publications, Experiments, Methodology & References",
      filename: "Abdur-Rahman-Arafat-CV-Academia.pdf",
      href: "/cv/Abdur-Rahman-Arafat-CV-Academia.pdf",
    },
  ] satisfies CvDocument[],
  experience: [
    {
      role: "Research Engineer",
      organization: "AIMS Lab, United International University",
      location: "Dhaka, Bangladesh",
      period: "August 2026 – November 2026",
      highlights: [
        "Architecting Police GPT, a RAG-driven AI automation platform supervised by Dr. Khondaker Abdullah Al Mamun for semantic search and grounded legal document review using Unstructured.io, ChromaDB, and LangChain.",
        "Engineered a production-ready Bangla ASR service by benchmarking open-source speech recognition models and fine-tuning an in-house model on Bangladeshi audio datasets for low-latency transcription APIs.",
      ],
    },
    {
      role: "Software Engineer Intern (AI/ML)",
      organization: "Upay (UCB Fintech Limited)",
      location: "Dhaka, Bangladesh",
      period: "May 2026 – Aug 2026",
      highlights: [
        "Designed and shipped an end-to-end production RAG backend with FastAPI and ChromaDB ingesting 100+ PDF, DOCX, and PPTX documents; reduced average query latency by 25% via Redis caching and KV-cache token optimization.",
        "Eliminated 75% of downstream data warehouse sync discrepancies for NOC and BI teams via automated validation pipelines, delivered Django toll-fee backend features, and trained predictive models across 150+ bridges.",
      ],
    },
    {
      role: "Trainee Software Engineer",
      organization: "Phoenix Bits Ltd.",
      location: "New York, USA (Remote)",
      period: "Jan 2026 – Apr 2026",
      highlights: [
        "Engineered end-to-end web and mobile applications across enterprise ERP, healthcare, e-commerce, and ML workflows using React, Next.js, Tailwind CSS, React Native, and RESTful APIs.",
        "Translated Figma designs into accessible, reusable UI components and upheld CI/CD quality via structured PR workflows and peer code reviews.",
      ],
    },
    {
      role: "Undergraduate Researcher — Computer Vision & Deep Learning",
      organization: "BRAC University",
      location: "Dhaka, Bangladesh",
      period: "Feb 2025 – Feb 2026",
      highlights: [
        "Supervised by Dr. Jannatun Noor Mukta; investigated cattle disease classification, multi-view individual re-identification, and non-contact weight estimation using YOLO preprocessing and metric learning.",
        "Benchmarked ResNet-50 and ConvNeXt-Tiny across four re-identification protocols, achieved validation R² ≈ 0.779 for weight estimation, and co-authored an Elsevier Q1 journal publication.",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      degree: "B.Sc. in Computer Science and Engineering",
      institution: "BRAC University",
      location: "Dhaka, Bangladesh",
      period: "Feb 2022 – Feb 2026",
      coursework: [
        "Artificial Intelligence",
        "Machine Learning",
        "Computer Vision",
        "Natural Language Processing",
        "Data Structures & Algorithms",
        "System Design",
      ],
    },
  ] satisfies EducationItem[],
  skills: [
    {
      label: "LLM applications & retrieval",
      items: ["LangChain", "LangGraph", "LlamaIndex", "Unstructured", "ChromaDB", "FAISS", "Groq"],
    },
    {
      label: "LLM tracing & evaluation",
      items: ["LangSmith", "Ragas (currently exploring)"],
    },
    {
      label: "Machine learning & deep learning",
      items: [
        "PyTorch",
        "TensorFlow",
        "Keras",
        "scikit-learn",
        "XGBoost",
        "Hugging Face Transformers",
        "Sentence Transformers",
      ],
    },
    {
      label: "Computer vision, speech & Bangla NLP",
      items: ["OpenCV", "Ultralytics YOLO", "Mistral OCR", "faster-whisper", "bnlp-toolkit"],
    },
    {
      label: "Backend & APIs",
      items: ["FastAPI", "Pydantic", "Django REST Framework", "Flask", "ASP.NET Core", "Node.js", "Express"],
    },
    {
      label: "Databases & caching",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Redis"],
    },
    {
      label: "Data analysis",
      items: ["pandas", "NumPy", "Matplotlib", "Seaborn"],
    },
    {
      label: "MLOps & developer tools",
      items: ["MLflow", "Apache Airflow", "Docker", "Git"],
    },
    {
      label: "Web & mobile",
      items: ["React", "Next.js", "React Native", "Tailwind CSS", "Streamlit"],
    },
    {
      label: "Languages",
      items: ["Python", "C#", "SQL", "TypeScript", "JavaScript", "Java", "C"],
    },
  ] satisfies SkillGroup[],
  achievements: [
    { title: "Finalist, AI Category", event: "Blockchain Olympiad Bangladesh", year: "2025" },
    { title: "Participant", event: "AI Engineering Hackathon — BrainStation 23 + Poridhi.io", year: "2025" },
    { title: "5th Place", event: "National Data Science Summit, DIU", year: "2024" },
    { title: "3rd Place", event: "Solo Junior Intra Competitive Programming Contest", year: "2022" },
  ] satisfies AchievementItem[],
  certification: {
    title: "Machine Learning and Deep Learning",
    issuer: "SICIP, Ministry of Finance, Government of Bangladesh",
    url: "https://drive.google.com/file/d/1ePJhDCbBomalcg7UZzUss9hk8MnSbJcH/view?usp=sharing",
  },
} as const;
