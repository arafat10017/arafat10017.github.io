export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  venueMeta: string;
  date: string;
  supervisor: string;
  doi: string;
  doiUrl: string;
  codeUrl?: string;
  abstract: string;
  highlights: string[];
  bibtex: string;
}

export interface OngoingResearchItem {
  title: string;
  period: string;
  summary: string;
  focusAreas: string[];
}

export const RESEARCH_INTERESTS = [
  "Computer Vision & Deep Learning",
  "Multimodal Machine Learning",
  "Representation & Metric Learning",
  "Document Intelligence & RAG",
  "Trustworthy & Applied AI",
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "cattle-monitoring-2026",
    title:
      "A Computer Vision Driven Ecosystem for Cattle Monitoring: Multi-Disease Classification with Severity Grading, Multi-View Individual Identification, and Weight Estimation",
    authors: "Abdur Rahman Arafat et al. (Co-Author)",
    venue: "Computers and Electronics in Agriculture (Elsevier)",
    venueMeta: "Q1 Journal · Impact Factor: 10.3",
    date: "June 2026",
    supervisor: "Supervised by Dr. Jannatun Noor Mukta",
    doi: "10.1016/j.compag.2026.112050",
    doiUrl: "https://doi.org/10.1016/j.compag.2026.112050",
    codeUrl: "https://github.com/Ranger-DRAX/thesis_code_cattle",
    abstract:
      "An end-to-end computer vision ecosystem for precision livestock monitoring integrating three tightly coupled tasks: multi-disease visual classification with severity grading, multi-view individual cattle re-identification using deep metric learning (ArcFace, supervised contrastive, and triplet objectives across ResNet-50 and ConvNeXt-Tiny backbones), and non-contact body weight estimation from YOLO-preprocessed imagery.",
    highlights: [
      "Evaluated ResNet-50 and ConvNeXt-Tiny embeddings across four individual re-identification protocols.",
      "Weight-estimation ensemble achieved validation R² ≈ 0.779 with reproducible preprocessing and evaluation pipelines.",
    ],
    bibtex: `@article{arafat2026cattle,
  title   = {A Computer Vision Driven Ecosystem for Cattle Monitoring: Multi-Disease Classification with Severity Grading, Multi-View Individual Identification, and Weight Estimation},
  journal = {Computers and Electronics in Agriculture},
  publisher = {Elsevier},
  year    = {2026},
  month   = {jun},
  doi     = {10.1016/j.compag.2026.112050},
  url     = {https://doi.org/10.1016/j.compag.2026.112050}
}`,
  },
];

export const ONGOING_RESEARCH: OngoingResearchItem[] = [
  {
    title: "Evaluation of Retrieval-Augmented Generation Systems",
    period: "2026 – Present",
    summary:
      "Conducting a systematic literature review and empirical study on RAG evaluation methodologies, with a focus on adopting RAGAS metrics across domain-specific legal and enterprise document collections.",
    focusAreas: [
      "Faithfulness & hallucination detection",
      "Answer relevancy scoring",
      "Context precision & context recall diagnostics",
      "Failure-mode taxonomy for chunking & retrieval",
    ],
  },
];
