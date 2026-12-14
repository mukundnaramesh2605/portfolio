const gh = "https://github.com/mukundnaramesh2605";

/** Smaller projects. Every number comes from the project's own repo. Each `limit` is shown next to the result on purpose. */
type MoreProject = {
  title: string;
  type: string;
  summary: string;
  result: string;
  limit: string;
  stack: readonly string[];
  /** Leave out when the project is not deployed. The demo link is then hidden. */
  demoUrl?: string;
  repoUrl: string;
};

export const moreProjects: readonly MoreProject[] = [
  {
    title: "Vectorless RAG AI System",
    type: "RAG",
    summary: "Ask questions about a PDF. It splits the PDF along its own headings, a language model picks the sections to read from their summaries, and it answers only from them, with no embeddings or vector database.",
    result: "All 27 golden questions passed on the real model, backed by 47 offline unit tests that need no API key.",
    limit: "No live demo: you run it on your own machine. No OCR for scanned PDFs, tables are read as plain text, and the prompt grows with the number of sections.",
    stack: ["Python", "LangChain", "pypdf", "Streamlit", "pytest"],
    repoUrl: `${gh}/vectorless_rag_ai_system`,
  },
  {
    title: "RecycleVision",
    type: "Computer vision",
    summary: "Sorts photos of waste into 12 types. I compared a small CNN built from scratch with MobileNetV2 and ResNet50, and deployed ResNet50.",
    result: "97.4% accuracy on 2,328 test images",
    limit: "77.5% on 120 photos from the web. It handles single objects well and struggles with cluttered scenes.",
    stack: ["PyTorch", "torchvision", "scikit-learn", "Streamlit"],
    demoUrl: "https://recyclevision-garbage-image-classification-using-deep-learning.streamlit.app/",
    repoUrl: `${gh}/RecycleVision--Garbage-Image-Classification-Using-Deep-Learning`,
  },
  {
    title: "Real Estate Investment Advisor",
    type: "Machine learning",
    summary: "Estimates a home's price in 5 years and whether it looks like a good investment. I compared seven algorithms on each task and tracked the runs in MLflow.",
    result: "LightGBM narrowly led on both tasks. It finds 83% of the good investments.",
    limit: "Fewer than half of its good-investment picks are right. The targets come from formulas, not real sales, so it shows the method and not market accuracy.",
    stack: ["LightGBM", "scikit-learn", "MLflow", "Streamlit"],
    demoUrl: "https://real-estate-investment-advisor-26.streamlit.app/",
    repoUrl: `${gh}/Real-Estate-Investment-Advisor---Predicting-Property-Profitability-Future-Value`,
  },
  {
    title: "Brand Visibility Dashboard",
    type: "Data analysis",
    summary: "Shows which brands and stores appear most in shopping results, and how price and ratings relate to search position.",
    result: "Two messy sources cleaned into one database, with six pages of filters and charts",
    limit: "Only 396 of the 1,676 listings have a search position, and part of the data is synthetic. It shows patterns, not market facts.",
    stack: ["pandas", "SQLite", "Plotly", "SerpApi", "Streamlit"],
    demoUrl: "https://brandvisibilityintelligencedashboard-fbeqxeh4gzkjqddteoey2v.streamlit.app/",
    repoUrl: `${gh}/brand_visibility_intelligence_dashboard`,
  },
];
