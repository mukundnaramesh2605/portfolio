export type DiagramNode = { title: string; note: string; optional?: boolean };
export type DiagramRow = {
  label: string;
  nodes: readonly DiagramNode[];
  /** How the row above feeds this one. A dashed link points at the given node. */
  from?: { node: number; dashed?: boolean };
  /** Draws a return arrow from the last node to the first. */
  loop?: string;
};
export type Diagram = { title: string; description: string; rows: readonly DiagramRow[] };

export const ragDiagram: Diagram = {
  title: "RAG pipeline and eval loop",
  description:
    "Upload goes to a loader that gives each file a status, then to the chunker, embeddings, and a FAISS index. A question searches FAISS, can pass through an optional re-ranker, then goes to the LLM, which returns an answer with sources. The eval loop runs a golden set, scores the answers with an LLM judge, checks them in a pytest gate, and repeats in GitHub Actions on every push.",
  rows: [
    {
      label: "Ingest",
      nodes: [
        { title: "Upload", note: "13 file types" },
        { title: "Loader", note: "one status per file" },
        { title: "Chunker", note: "800 chars, 150 overlap" },
        { title: "Embeddings", note: "MiniLM, 384 dims" },
      ],
    },
    {
      label: "Answer",
      from: { node: 0 },
      nodes: [
        { title: "FAISS", note: "cosine search, CPU" },
        { title: "Re-ranker", note: "optional, 10 down to 5", optional: true },
        { title: "LLM", note: "gpt-oss-120b on Groq" },
        { title: "Answer", note: "with cited sources" },
      ],
    },
    {
      label: "Eval loop",
      from: { node: 1, dashed: true },
      loop: "repeats on every push",
      nodes: [
        { title: "Golden set", note: "41 questions" },
        { title: "LLM judge", note: "gpt-oss-20b" },
        { title: "pytest gate", note: "fails below threshold" },
        { title: "GitHub Actions", note: "runs the gate" },
      ],
    },
  ],
};

export const polisherDiagram: Diagram = {
  title: "Repo Polisher flow",
  description:
    "A repo URL is cloned with a shallow git clone. Plain code loads the README, requirements, and eval summary. The LangChain agent then opens more files with its list and read tools and writes a draft. Output checks test the draft, and the user sees the review with any warnings.",
  rows: [
    {
      label: "Plain code, then agent",
      nodes: [
        { title: "Repo URL", note: "public GitHub repos" },
        { title: "Shallow clone", note: "git, no GitHub API" },
        { title: "Preload", note: "README, reqs, evals" },
        { title: "Agent", note: "list + read file tools" },
      ],
    },
    {
      label: "Checks",
      from: { node: 0 },
      nodes: [
        { title: "Draft", note: "gaps, blurb, bullets" },
        { title: "Output checks", note: "numbers, structure" },
        { title: "Review", note: "with any warnings" },
      ],
    },
  ],
};
