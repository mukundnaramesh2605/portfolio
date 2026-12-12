export const site = {
  name: "Mukundan Ramesh",
  role: "Applied AI Engineer",
  idea: "I build AI systems, then I try to break them.",
  description:
    "Applied AI Engineer in Chennai. 7.5 years of quality engineering taught me to measure before I trust. Now I bring that to RAG, agents, and LLM evaluation.",
  status: ["Open to Applied AI Engineer roles", "Chennai", "Open to UAE"],
  contactLine:
    "Looking for Applied AI Engineer roles building LLM apps, RAG, agents, and evals. Chennai or remote, and open to the UAE.",
  email: "mukunramesh96@gmail.com",
  linkedin: "https://www.linkedin.com/in/mukundanramesh/",
  github: "https://github.com/mukundnaramesh2605",
  pipeline: "https://github.com/mukundnaramesh2605/portfolio/actions",
  /**
   * TODO: add public/Mukundan_Ramesh_Resume.pdf (a version without the phone number),
   * then set this to "/Mukundan_Ramesh_Resume.pdf". While null, the site shows a visible TODO.
   */
  resume: null as string | null,
};

export const sections = {
  work: { id: "work", number: "01", title: "Work", nav: "Work" },
  method: { id: "how-i-test-ai", number: "02", title: "How I test AI", nav: "Method" },
  path: { id: "path", number: "03", title: "Path", nav: "Path" },
  contact: { id: "contact", number: "04", title: "Contact", nav: "Contact" },
} as const;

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
