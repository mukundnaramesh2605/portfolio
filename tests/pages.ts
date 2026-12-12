export const pages = [
  { name: "home", path: "/" },
  { name: "projects", path: "/projects" },
  { name: "RAG case study", path: "/projects/rag-assistant" },
  { name: "Repo Polisher case study", path: "/projects/repo-polisher" },
  { name: "writing", path: "/writing" },
  { name: "judge note", path: "/writing/test-the-judge" },
  { name: "scorer note", path: "/writing/the-attack-my-scorer-missed" },
  { name: "about", path: "/about" },
] as const;

export const ragPage = pages[2];
export const polisherPage = pages[3];

export const projectLinks = [
  {
    title: "Personal AI Knowledge Assistant",
    page: ragPage,
    demo: "https://personal-ai-knowledge-assistant-using-rag.streamlit.app/",
    repo: "https://github.com/mukundnaramesh2605/Personal-AI-Knowledge-Assistant-using-Retrieval-Augmented-Generation-RAG-",
  },
  {
    title: "Repo Polisher",
    page: polisherPage,
    demo: "https://repo-polisher-mukundanramesh26.streamlit.app/",
    repo: "https://github.com/mukundnaramesh2605/repo-polisher",
  },
] as const;
