export const profile = {
  name: "Riddhi Patel",
  role: "AI/ML Engineer",
  tagline: "Building production RAG systems, AI agents & document intelligence",
  location: "Gujarat, India",
  github: "https://github.com/Riddhipatel8",
  linkedin: "https://linkedin.com/in/...", // apna LinkedIn URL daalo
  resumeUrl: "/resume.pdf",
};

export const about = [
  "Pehla paragraph: aap kaun ho, kya karti ho...",
  "Doosra paragraph: AI mein interest kaise aaya, kya pasand hai...",
];

export const experience = [
  {
    role: "Associate Software Engineer",
    company: "Inkey IT Solutions Pvt. Ltd.",
    location: "Surat, Gujarat",
    period: "Jul 2024 – Present",
    points: [
      "Built a LangGraph agent that ...",
      "...",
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
    problem: "Business users depend on developers for every data question.",
    highlights: [
      "Schema-aware context injection to reduce hallucinations",
      "Multi-database support (SQL Server & PostgreSQL) with query validation",
      "Summarizes raw query results into human-readable insights",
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
      "RAG with pgvector & embeddings across multiple LLMs",
      "Voice assistant with speech-to-text & text-to-speech",
      "Admin panel to switch LLM providers without code changes",
    ],
    metrics: [],
    stack: ["Python", "pgvector", "Azure OpenAI", "Deepgram"],
    client: true,
  },
  // TODO: Invoice Intelligence (Vision), AskYourDoq (RAG),
  //       Aaria (Agents & GenAI), Brain Tumor Detection (Vision)
];