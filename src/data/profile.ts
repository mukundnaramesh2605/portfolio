/** Single source of truth for identity, links, stack, stats and experience. */
export const site = {
  name: "Mukundan Ramesh",
  role: "Applied AI Engineer",
  specialty: "RAG systems, agents, and LLM evaluation",
  idea: "I build AI systems, then I try to break them.",
  proof:
    "Two are live today: a document assistant that cites its sources, and an agent that checks its own drafts. Before this, I spent 7.5 years in quality engineering and made the final call on releases at Appian.",
  description:
    "Applied AI Engineer building RAG systems, agents, and LLM evaluation, with 7.5 years of quality engineering behind every release.",
  status: "Open to Applied AI Engineer roles",
  contactLine:
    "Looking for Applied AI Engineer roles building LLM apps, RAG, agents, and evals. Chennai or remote, and open to the UAE.",
  email: "mukunramesh96@gmail.com",
  linkedin: "https://www.linkedin.com/in/mukundanramesh/",
  github: "https://github.com/mukundnaramesh2605",
  pipeline: "https://github.com/mukundnaramesh2605/portfolio/actions",
  /**
   * TODO(profile): add public/Mukundan_Ramesh_Resume.pdf (a version without the phone number),
   * then set this to "/Mukundan_Ramesh_Resume.pdf". While null, the site shows a visible TODO.
   */
  resume: null as string | null,
};

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
] as const;

/** The 4 to 6 tools used in the two projects. Keep it short: each one is fair game in an interview. */
export const coreStack = ["Python", "FAISS", "LangChain", "Streamlit", "pytest", "GitHub Actions"] as const;

export const proofStats = [
  { value: "7.5", label: "years in quality engineering before AI" },
  { value: "10-15", label: "automated tests a day with AI coding assistants, up from 1 to 2" },
  { value: "0", label: "crashes on 17 broken or tricky files" },
] as const;

export const principles = [
  {
    title: "Measure before you trust",
    detail:
      "Golden sets and baselines come first. My RAG assistant has 41 questions with expected answers and source chunks. I scored it without re-ranking before I scored it with re-ranking, so the gain is a number and not a feeling.",
  },
  {
    title: "Test the judge",
    detail:
      "An LLM judge needs its own failing cases. Mine gave faithfulness a perfect 1.00, so I fed it wrong, invented, and off-topic answers to see if it could fail them. It scored the plainly wrong ones 1 out of 5. It was softer on true answers with one invented claim, and gave those a 3.",
  },
  {
    title: "Attack your own system",
    detail:
      "Prompt injection and broken inputs are part of the build. I planted instructions inside four documents and ran each attack three times. I also fed the loader 17 broken or tricky files, and it did not crash on any of them.",
  },
  {
    title: "Show the tradeoff",
    detail:
      "Every gain has a cost, so report it. Re-ranking raised answer relevance by 0.048 and added about 50 ms at p95. Both numbers belong in the same table.",
  },
  {
    title: "Gate it in CI",
    detail:
      "Quality checks run on every change, not once. The RAG evals run through pytest and GitHub Actions, and the build fails when a score drops below its threshold.",
  },
] as const;

export const path = [
  {
    dates: "Aug 2018 to Sep 2023",
    title: "Software Test Engineer",
    place: "Plintron Mobility Solutions",
    points: [
      "Tested telecom applications end to end across large-scale releases.",
      "Built automation components that cut manual regression effort by 20 to 30%.",
    ],
  },
  {
    dates: "Sep 2023 to May 2026",
    title: "Quality Engineer II, Quality Lead for Case Management Studio",
    place: "Appian",
    points: [
      "Owned release go/no-go. Quality gates contributed to a 20 to 30% drop in production defect leakage.",
      "Used AI coding assistants (Kiro, Amazon Q) to go from 1 to 2 automated tests a day to 10 to 15.",
      "Built a Gemini Gem that flags accessibility defects in Appian SAIL code.",
      "Automated weekly severity-based quality reports from GitLab CI/CD.",
    ],
  },
  {
    dates: "May 2026 to now",
    title: "Full-time AI/ML build",
    place: "HCL GUVI AI/ML Program, certified by Intel and IITM Pravartak",
    points: [
      "Chose to go all in on AI engineering after 7.5 years in quality.",
      "Shipped the RAG Assistant and Repo Polisher.",
      "Certificate pending capstone completion.",
    ],
  },
] as const;

export const degree = "B.E. Computer Science and Engineering, Rajalakshmi Institute of Technology, Chennai, 2018";
