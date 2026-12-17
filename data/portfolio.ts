import { Bot, Sparkles, Eye, Brain, Server, Database, Cloud, type LucideIcon } from "lucide-react";

export const profile = {
  name: "Riddhi Patel",
  role: "AI Engineer",
  tagline: "I work closely with clients to understand their problems and turn them into AI-powered solutions, from first conversation to production deployment.",
  location: "Gujarat, India",
  email: "riddhipatel8780@gmail.com",
  github: "https://github.com/Riddhipatel8",
  linkedin: "https://linkedin.com/in/...", // apna LinkedIn URL daalo
  resumeUrl: "/resume.pdf",
};

export const about = [
  "I'm an AI Engineer with 2.5+ years of experience building AI-powered systems that go beyond demos and into production: RAG pipelines, autonomous agents, voice assistants and document intelligence.",
  "I care about making AI trustworthy: grounded in real data, validated and fast. Being close to clients means I see what actually matters in production, and I build for that.",
  "Currently, I'm deepening my ML foundations through Scaler's AI/ML program and exploring agentic systems and the Model Context Protocol (MCP). Along the way, I've also mentored interns on RAG and LLM fundamentals.",
];

export const experience = [
  {
    role: "Associate Software Engineer",
    company: "Inkey IT Solutions Pvt. Ltd.",
    location: "Surat, Gujarat",
    period: "Jul 2024 – Present",
    points: [
      "Built agentic AI assistants with LangGraph that keep long-term context, plan multi-step tasks and choose tools based on user intent.",
      "Designed RAG pipelines over structured and unstructured enterprise data using embeddings and pgvector for grounded, accurate answers.",
      "Integrated multiple LLM providers (OpenAI, Azure OpenAI, Gemini, Claude, Groq) and Deepgram speech-to-text / text-to-speech into production features.",
      "Improved output reliability through prompt refinement, response validation and evaluating new models for accuracy and latency.",
      "Worked directly with clients to gather requirements and deliver customized AI solutions, from prototype to production deployment.",
      "Mentored interns on RAG, LangChain and production AI practices.",
    ],
  },
];

export type Project = {
  title: string;
  subtitle: string;
  category: "Agents & GenAI" | "RAG" | "Vision";
  problem: string;
  highlights: string[];
  metrics: string[];   // real numbers milne tak [] khaali rakho
  stack: string[];
  github?: string;     // ? = optional
  demo?: string;
  client?: boolean;    // true = company/NDA project
};

export const projects: Project[] = [
  {
    title: "AskYourDB",
    subtitle: "Natural Language to SQL Query Engine",
    category: "Agents & GenAI",
    problem: "Non-technical teams wait on developers for every data question.",
    highlights: [
      "Schema-aware context injection grounds the LLM in the real database structure, reducing hallucinated tables and columns",
      "Works with both SQL Server and PostgreSQL, with query validation before execution",
      "Turns raw query results into short, human-readable insights",
    ],
    metrics: [],
    stack: ["Python", "LangChain", "FastAPI", "PostgreSQL", "SQL Server"],
  },
  {
    title: "Ignite Intellichat",
    subtitle: "Enterprise AI Knowledge Assistant",
    category: "RAG",
    problem: "Employees waste time searching across scattered company documents.",
    highlights: [
      "Contextual Q&A over enterprise documents using embeddings, pgvector and multiple LLMs",
      "Voice-enabled assistant with speech-to-text and text-to-speech for hands-free use",
      "Admin panel to switch and manage LLM providers without code changes",
    ],
    metrics: [],
    stack: ["Python", "pgvector", "Azure OpenAI", "Deepgram"],
    client: true,
  },
  {
    title: "Invoice Intelligence",
    subtitle: "Vision & VLM-Based Invoice Processing",
    category: "Vision",
    problem: "Invoices arrive in endless layouts, scans and handwriting, making manual data entry slow and error-prone.",
    highlights: [
      "Extracts structured data from scanned and handwritten invoices using computer vision and VLMs",
      "Template-agnostic pipeline that handles diverse layouts and noisy inputs",
    ],
    metrics: [],
    stack: ["Python", "VLMs", "OCR", "OpenCV"],
  },
  {
    title: "AskYourDoq",
    subtitle: "Multimodal RAG System",
    category: "RAG",
    problem: "Finding answers inside long documents and books means endless scrolling and searching.",
    highlights: [
      "Answers questions from uploaded documents and books",
      "Text- and image-aware retrieval with semantic search",
      "Document-agnostic architecture, reusable across domains",
    ],
    metrics: [],
    stack: ["Python", "LangChain", "Embeddings", "Vector DB"],
  },
  {
    title: "Aaria",
    subtitle: "AI-Powered Conversational Assistant",
    category: "Agents & GenAI",
    problem: "Simple chatbots forget context and can't act on multi-step requests.",
    highlights: [
      "Agent-based assistant with dynamic tool use and multi-step reasoning",
      "Context-aware conversations using memory and interaction history",
      "Reliable execution through structured logging and state management",
    ],
    metrics: [],
    stack: ["Python", "LangGraph", "LangChain"],
  },
  {
    title: "Brain Tumor Detection",
    subtitle: "Medical Object Detection · Academic Project",
    category: "Vision",
    problem: "Spotting tumors in MRI scans manually is slow and needs expert attention.",
    highlights: [
      "Fine-tuned YOLOX on MRI datasets to localize brain tumors",
      "Preprocessing and annotation tuning to reduce false positives",
      "Evaluated with standard detection metrics in an automated pipeline",
    ],
    metrics: [],
    stack: ["Python", "YOLOX", "PyTorch", "OpenCV"],
  },
];

export const skills: { title: string; icon: LucideIcon; items: string[] }[] = [
  {
    title: "Generative AI & Agents",
    icon: Bot,
    items: ["LangChain", "LangGraph", "AutoGen", "CrewAI", "LlamaIndex", "RAG", "Function Calling", "Prompt Engineering", "MCP"],
  },
  {
    title: "LLM Providers",
    icon: Sparkles,
    items: ["OpenAI", "Azure OpenAI", "Gemini", "Claude", "Groq", "Together AI", "Hugging Face", "Deepgram"],
  },
  {
    title: "Vision & Multimodal",
    icon: Eye,
    items: ["VLMs", "Document Intelligence", "OCR (PaddleOCR, docTR)", "YOLOX", "OpenCV"],
  },
  {
    title: "Core ML & NLP",
    icon: Brain,
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "NLP", "Embeddings", "Semantic Search"],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    items: ["Python", "FastAPI", "Flask", "REST APIs", "Pydantic", "PyTest"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["PostgreSQL", "pgvector", "SQL Server", "MongoDB", "ChromaDB", "FAISS"],
  },
  {
    title: "Cloud & MLOps",
    icon: Cloud,
    items: ["Azure AI Foundry", "Azure ML", "Azure Data Factory", "GCP", "Git", "Copilot Studio"],
  },
];

export const certifications = [
  {
    name: "Azure AI Engineer Associate",
    issuer: "Microsoft",
    validTill: "Jul 2027",
    link: "", // Microsoft Learn ka verify link
  },
  {
    name: "SQL AI Developer Associate",
    issuer: "Microsoft",
    validTill: "Jul 2027",
    link: "",
  },
];

export const learning = [
  {
    name: "AI & Machine Learning Program",
    issuer: "Scaler",
    expected: "Month Year", // kab tak complete hoga
    focus: ["Classical ML", "Deep Learning", "MLOps"],
  },
];