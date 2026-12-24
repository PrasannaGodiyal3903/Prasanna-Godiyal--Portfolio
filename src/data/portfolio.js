/*
 * Portfolio content grounded in Prasanna Godiyal's resume & verified repos.
 */

export const personalInfo = {
  name: "Prasanna Godiyal",
  shortName: "prasanna",
  wordmark: "prasannagodiyal",
  initials: "PG",
  avatar: "/avatar.jpg",
  handle: "@PrasannaGodiyal3903",
  title: "CS undergraduate · Backend & AI",
  email: "godiyalprasanna16@gmail.com",
  phone: "+91-8595475736",
  phoneHref: "tel:+918595475736",
  location: "Noida, India",
  timeZone: "Asia/Kolkata",
  placeLabel: "Noida",
  github: "https://github.com/PrasannaGodiyal3903",
  linkedin: "https://linkedin.com/in/prasanna-godiyal",
  leetcode: "https://leetcode.com/prasannagodiyal",
  portfolioUrl: "https://prasanna-godiyal-portfolio.vercel.app/",
  resumePath: "https://drive.google.com/file/d/15RbQJ26F2TMadotKXlPyirDc54Wp3s5f/view?usp=sharing",
};

export const work = [
  {
    id: "work-tp",
    role: "Student Coordinator",
    org: "Training & Placement Cell, JIIT",
    badge: "jiit",
    href: "https://www.jiit.ac.in/",
    description:
      "Coordinate scheduling and communication for campus placement drives and student engagement events.",
    when: "2026 – Present",
    year: 2026,
    months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    where: "Noida, India",
    category: "W",
  },
  {
    id: "work-bpmn",
    role: "Open source contributor",
    org: "bpmn-js",
    badge: "bpmn",
    href: "https://github.com/bpmn-io/bpmn-js",
    description:
      "Fixed a diagram label deletion bug, improved undo consistency, and added automated regression tests.",
    when: "2026",
    year: 2026,
    months: [3, 4],
    where: "GitHub",
    category: "W",
  },
];

export const projects = [
  {
    id: "proj-insightflow",
    title: "InsightFlow AI",
    subtitle: "AI-Powered Business Intelligence Platform",
    description:
      "Upload CSV datasets and ask questions in plain language. Returns auto-generated Plotly charts, executive summaries, and grounded answers — cutting manual query time by 60%.",
    highlights: [
      "Engineered full-stack CSV upload & natural language analysis pipeline, cutting manual query time by 60%.",
      "Integrated Google Gemini with LangGraph for context-aware reasoning and executive summaries.",
      "Auto-generated interactive Plotly charts orchestrated by FastAPI, deployed on Vercel & Render.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "LangGraph", "Gemini", "Plotly"],
    github: "https://github.com/PrasannaGodiyal3903/InsightFlow-AI",
    live: "https://insight-flow-ai-five.vercel.app/",
    image: "/insightflow.png",
    year: 2026,
    months: [1, 2, 3],
    where: "Noida, India",
    metric: "60%",
    metricLabel: "faster queries",
    accent: "#a855f7",
  },
  {
    id: "proj-reviewai",
    title: "ReviewAI",
    subtitle: "AI-Powered Python Code Review",
    description:
      "Zero-execution Python code reviewer. Runs an 11-rule AST pass, blocks Zip-Slip, symlinks & ZIP bombs on 50 MB uploads, and falls back safely when model output fails validation.",
    highlights: [
      "Built a zero-execution Python AST analyzer (11 rules) and 50 MB ZIP ingestion pipeline blocking Zip-Slip, symlinks, and ZIP bombs.",
      "Integrated Gemini API via OpenAI SDK with Pydantic structured outputs, line/path validation, and automatic AST fallback.",
      "Shipped 7 React/TypeScript views backed by 9 FastAPI endpoints and PostgreSQL, verified by 52 automated tests.",
    ],
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Python AST", "Gemini"],
    github: "https://github.com/PrasannaGodiyal3903/ReviewAI-AI-Powered-Python-Code-Review",
    live: "",
    image: "",
    year: 2026,
    months: [9, 10, 11],
    where: "Noida, India",
    metric: "52",
    metricLabel: "automated tests",
    accent: "#38bdf8",
  },
  {
    id: "proj-airiq",
    title: "airIQ",
    subtitle: "Air Quality Analysis & Prediction Platform",
    description:
      "Flask REST API for real-time AQI prediction from four pollutant readings. Benchmarked four regressors — Gradient Boosting reached 97% R².",
    highlights: [
      "Built and deployed a Flask REST API for real-time AQI prediction using 4 key pollutant features.",
      "Trained and evaluated 4 regression models, achieving 97% R² with Gradient Boosting Regressor.",
      "Engineered preprocessing, outlier handling, scaling, 80:20 split, benchmarking, and dashboard integration.",
    ],
    stack: ["Python", "Flask", "Scikit-learn", "ML Pipeline"],
    github:
      "https://github.com/PrasannaGodiyal3903/AirIQ--Air-Quality-Analysis-and-Prediction-Platform",
    live: "",
    image: "/AirIQ.png",
    year: 2026,
    months: [4, 5],
    where: "Noida, India",
    metric: "97%",
    metricLabel: "R² score",
    accent: "#22d3ee",
  },
  {
    id: "proj-thinkboard",
    title: "Thinkboard",
    subtitle: "Full-Stack Rate-Limited Notes App",
    description:
      "Clean notes app with JWT auth, Redis rate limiting, and a responsive React interface. API and UI ship together on Render.",
    highlights: [
      "Implemented full CRUD note workflows backed by MongoDB and Express REST APIs.",
      "Added JWT authentication and Redis-powered rate limiting for resilient endpoints.",
      "Deployed end-to-end full-stack application on Render.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Redis"],
    github: "https://github.com/PrasannaGodiyal3903/mern-notetakingapp",
    live: "https://mern-notetakingapp-xpv6.onrender.com/",
    image: "/thinkboard.png",
    year: 2025,
    months: [8, 9],
    where: "Noida, India",
    metric: "MERN",
    metricLabel: "+ Redis limits",
    accent: "#22c55e",
  },
];

export const education = [
  {
    id: "edu-jiit",
    title: "B.Tech, Computer Science",
    org: "Jaypee Institute of Information Technology",
    badge: "jiit",
    href: "https://www.jiit.ac.in/",
    description: "CGPA 7.74 · Data Structures, Algorithms, DBMS & Backend Engineering",
    when: "Pursuing",
    year: 2026,
    months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    where: "Noida, India",
    category: "E",
  },
  {
    id: "edu-vbps-12",
    title: "Class XII",
    org: "Vikas Bharati Public School",
    badge: "vbps",
    href: "",
    description: "92.2% aggregate",
    when: "2022",
    year: 2022,
    months: [4],
    where: "Delhi, India",
    category: "E",
  },
  {
    id: "edu-vbps-10",
    title: "Class X",
    org: "Vikas Bharati Public School",
    badge: "vbps",
    href: "",
    description: "88.8% aggregate",
    when: "2020",
    year: 2020,
    months: [4],
    where: "Delhi, India",
    category: "E",
  },
];

export const skills = [
  {
    label: "Languages",
    items: ["C++", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    label: "Frameworks",
    items: ["React", "Express.js", "FastAPI", "Flask", "LangGraph", "REST APIs"],
  },
  {
    label: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Postman", "Render", "Vercel"],
  },
];

export const achievements = [
  {
    id: "ach-dsa",
    title: "400+ DSA problems solved",
    org: "LeetCode, CodeChef & GeeksforGeeks",
    badge: "code",
    detail: "Arrays, graphs, dynamic programming, trees, and greedy algorithms.",
    when: "Ongoing",
    year: 2026,
    months: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    where: "GitHub",
    category: "A",
  },
];

export const certifications = [
  {
    id: "cert-udemy",
    title: "Full Stack Web Development",
    org: "Udemy",
    badge: "udemy",
    when: "Certified",
    where: "Online",
  },
  {
    id: "cert-sql",
    title: "SQL — Intermediate",
    org: "HackerRank",
    badge: "hackerrank",
    when: "Certified",
    where: "Online",
  },
  {
    id: "cert-ps",
    title: "Problem Solving — Intermediate",
    org: "HackerRank",
    badge: "hackerrank",
    when: "Certified",
    where: "Online",
  },
];

export const engineeringStats = [
  { label: "DSA problems solved", value: 400, display: "400+", pct: 100, note: "LeetCode · CodeChef · GfG" },
  { label: "airIQ model R² score", value: 97, display: "97%", pct: 97, note: "Gradient Boosting Regressor" },
  { label: "InsightFlow query speedup", value: 60, display: "60%", pct: 60, note: "vs manual CSV analysis" },
  { label: "ReviewAI automated tests", value: 52, display: "52", pct: 74, note: "7 views · 9 FastAPI routes" },
  { label: "ReviewAI AST rules", value: 11, display: "11", pct: 55, note: "zero-execution Python pass" },
];

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
];

export const themes = [
  { id: "dark", label: "Dark", hint: "Default charcoal" },
  { id: "light", label: "Light", hint: "Crisp daylight" },
  { id: "sunny", label: "Sunny", hint: "Warm dappled light" },
  { id: "night", label: "Night", hint: "Moonlit blinds" },
];

export const aiSummaryLinks = [
  {
    id: "chatgpt",
    label: "ChatGPT",
    href: `https://chatgpt.com/?q=${encodeURIComponent(
      `Tell me about Prasanna Godiyal, a CS undergraduate at JIIT Noida who built InsightFlow AI, ReviewAI, airIQ, and Thinkboard. Portfolio: ${personalInfo.portfolioUrl}`
    )}`,
  },
  {
    id: "claude",
    label: "Claude",
    href: `https://claude.ai/new?q=${encodeURIComponent(
      `Summarize Prasanna Godiyal's software engineering background and projects (InsightFlow AI, ReviewAI, airIQ, Thinkboard). Portfolio: ${personalInfo.portfolioUrl}`
    )}`,
  },
  {
    id: "perplexity",
    label: "Perplexity",
    href: `https://www.perplexity.ai/search?q=${encodeURIComponent(
      `Prasanna Godiyal JIIT Noida software engineer projects GitHub`
    )}`,
  },
];

/* Combined timeline entries for the interactive Timeline & Location modals */
export const allActivities = [
  ...work.map((w) => ({
    id: w.id,
    title: w.role,
    org: w.org,
    when: w.when,
    where: w.where,
    year: w.year,
    months: w.months,
    category: "W",
    description: w.description,
  })),
  ...projects.map((p) => ({
    id: p.id,
    title: p.title,
    org: p.subtitle,
    when: `${p.year}`,
    where: p.where,
    year: p.year,
    months: p.months,
    category: "P",
    description: p.description,
  })),
  ...education.map((e) => ({
    id: e.id,
    title: e.title,
    org: e.org,
    when: e.when,
    where: e.where,
    year: e.year,
    months: e.months,
    category: "E",
    description: e.description,
  })),
  ...achievements.map((a) => ({
    id: a.id,
    title: a.title,
    org: a.org,
    when: a.when,
    where: a.where,
    year: a.year,
    months: a.months,
    category: "A",
    description: a.detail,
  })),
];
