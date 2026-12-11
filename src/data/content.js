// Every fact here comes from Chirag's resume, his arXiv pages or his UWSpace thesis record.
// Fields marked `confirm` are waiting on Chirag before the site goes public.

export const person = {
  name: "Chirag Seth",
  first: "Chirag",
  tagline: ["I optimize supply chains", "and teach them to adapt."],
  now: ["PhD researcher, AI and", "Operations Research, Waterloo"],
  role: "PhD researcher in AI and Operations Research, University of Waterloo",
  email: "chirag30seth@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/chiragseth/" },
    { label: "GitHub", href: "https://github.com/chirag300" },
    { label: "arXiv", href: "https://arxiv.org/search/?searchtype=author&query=Seth%2C+Chirag" },
    { label: "Instagram", href: "https://www.instagram.com/chiragseth_/" },
  ],
};

export const papers = [
  {
    id: "tsl",
    short: "Reinforcement learning for fresh produce transport",
    title: "Hybrid intelligent transportation systems with reinforcement learning for fresh produce",
    venue: "TSL Conference, Seoul",
    year: "2025",
    note: "Accepted for the INFORMS Transportation Science proceedings",
    plate: "dqn",
    tags: ["Deep Q-learning", "IoT sensors", "TensorFlow"],
  },
  {
    id: "cors",
    short: "Adaptive optimization for produce logistics",
    title: "Adaptive optimization model for fresh produce logistics",
    venue: "66th CORS Conference, Edmonton",
    year: "2025",
    note: "Multi-stage adaptive optimization on IoT sensor data",
    plate: "adaptive",
    tags: ["Multi-stage optimization", "Gurobi", "Python"],
    links: [{ label: "Related preprint", href: "https://arxiv.org/abs/2511.05920" }],
  },
  {
    id: "thesis",
    short: "Hybrid learning and optimization, MASc thesis",
    title: "Intelligent IoT based supply chain for fresh produce: a hybrid reinforcement learning and optimization approach",
    venue: "MASc thesis, University of Waterloo",
    year: "2025",
    note: "Supervised by Mehrdad Pirnia and James Bookbinder",
    plate: "thesis",
    tags: ["Adaptive optimization", "Reinforcement learning", "OpenCV"],
    links: [
      { label: "Thesis record", href: "https://uwspace.uwaterloo.ca/items/534edd7a-e299-4cc0-86b4-7050b2982bed" },
      { label: "Simulation code", href: "https://github.com/chirag300/Simulation_IOT_Fresh_Produce" },
    ],
  },
  {
    id: "sql",
    short: "Lightweight transformers for text-to-SQL",
    title: "Lightweight transformers for zero-shot and fine-tuned text-to-SQL generation using Spider",
    venue: "arXiv, with Utkarsh Singh",
    year: "2025",
    note: "T5-Small, BART-Small and GPT-2 on the Spider benchmark",
    plate: "sql",
    tags: ["Transformers", "NLP", "Text-to-SQL"],
    links: [
      { label: "arXiv 2508.04623", href: "https://arxiv.org/abs/2508.04623" },
      { label: "Code", href: "https://github.com/chirag300/Seqt2SQL" },
    ],
  },
  {
    id: "sfc",
    short: "IoT-based logistics of fresh produce",
    title: "IoT-based logistics of fresh produce",
    venue: "Smart Freight Centre Symposium, McGill University",
    year: "2024",
    note: "Representing the University of Waterloo",
    plate: "sensors",
    tags: ["IoT sensors", "Optimization", "Data analytics"],
  },
  {
    id: "eye",
    short: "Event-based eye tracking",
    title: "A deep learning approach to track eye movements based on events",
    venue: "Research project",
    year: "2024",
    note: "CNN-LSTM on event-camera input, for VR and AR",
    plate: "eye",
    tags: ["CNN-LSTM", "Event cameras", "PyTorch"],
    links: [{ label: "Code", href: "https://github.com/chirag300/Event-Based-Eye-Tracking" }],
  },
  {
    id: "patent",
    short: "Wireless security system, patent",
    title: "An intelligent wireless communication system for solving real-world security issues",
    venue: "Indian patent application 202211029921",
    year: "2022",
    note: "Filed with IP India",
    plate: "patent",
    tags: ["OpenCV", "Classification", "Neural networks"],
  },
];

export const roles = [
  {
    company: "Alert Labs",
    role: "Research Scientist",
    years: "2025",
    color: "#1f8a5b",
    lines: [
      "Fault detection for HVAC compressors and capacitors from IoT telemetry, 1,500+ units.",
      "Isolation Forest, Random Forest and LSTM autoencoders, explained with SHAP.",
    ],
    tags: ["Time series", "Anomaly detection", "SHAP", "MongoDB"],
    figure: "anomaly",
  },
  {
    company: "Dawn Energy",
    color: "#ff6a3d",
    role: "Details to follow",
    years: "2026",
    lines: ["Chirag to confirm title, dates and scope."],
    tags: [],
    confirm: true,
  },
  {
    company: "Samsung",
    color: "#1428a0",
    icon: "Samsung",
    role: "Software and ML Intern",
    years: "2023",
    lines: [
      "Spark, Jenkins and Selenium pipelines for distributed system testing and data ingestion.",
      "ML-based validation and defect detection in PyTorch and TensorFlow cut defect resolution time by 30%.",
    ],
    tags: ["Apache Spark", "PyTorch", "CI/CD"],
  },
  {
    company: "Urban Company",
    color: "#4a443e",
    role: "Data Intern",
    years: "2022 to 2023",
    lines: [
      "ETL on Azure Data Factory, Databricks and Spark across multi-country warehouse and inventory data.",
      "Clustering and optimization lifted logistics and fulfilment efficiency by 15%.",
    ],
    tags: ["Azure", "Databricks", "Tableau"],
  },
  {
    company: "BYJU’S",
    color: "#813588",
    icon: "Byju's",
    role: "Analyst Intern",
    years: "2022",
    lines: [
      "Fault-tolerant ETL on AWS S3 into Tableau and Databricks for financial reporting.",
      "Behavioural clustering models to improve customer retention.",
    ],
    tags: ["AWS S3", "Python", "Clustering"],
  },
];

export const courses = [
  { code: "MSE 271", title: "Advanced Calculus and Numerical Methods", prof: "Mehrdad Pirnia", year: "2024", did: "Tutorials, grading, exam questions, office hours" },
  { code: "MSE 446", title: "Introduction to Machine Learning", prof: "Mehrdad Pirnia", year: "2025", did: "Designed tutorials, project specs, exam moderation" },
  { code: "MSE 436", title: "Decision Support Systems", prof: "Mehrnaaz Fani", year: "2025", did: "Tutorials, rubrics, OR modelling feedback" },
  { code: "MSE 446/623", title: "Machine Learning", prof: "Fuat Can Beylunioğlu", year: "2025", did: "Supervised student ML projects, exam prep" },
  { code: "MSE 446", title: "Introduction to Machine Learning", prof: "Lukasz Golab", year: "2025", did: "Tutorials, labs, assignment design" },
];

export const people = [
  { name: "Mehrdad Pirnia", relation: "MASc supervisor", detail: "Co-author on the adaptive optimization work. TA for his MSE 271 and MSE 446.", group: "Supervision" },
  { name: "James H. Bookbinder", relation: "MASc co-supervisor", detail: "Co-author on the adaptive optimization preprint.", group: "Supervision" },
  { name: "Utkarsh Singh", relation: "Co-author", detail: "Lightweight transformers for text-to-SQL, arXiv 2025.", group: "Collaboration" },
  { name: "Mehrnaaz Fani", relation: "Course professor", detail: "TA for MSE 436, Decision Support Systems.", group: "Teaching" },
  { name: "Lukasz Golab", relation: "Course professor", detail: "TA for MSE 446, Introduction to Machine Learning.", group: "Teaching" },
  { name: "Fuat Can Beylunioğlu", relation: "Course professor", detail: "TA for MSE 446/623, Machine Learning.", group: "Teaching" },
];

export const intro =
  "I'm a PhD researcher in AI and Operations Research at the University of Waterloo. I build optimization and reinforcement learning models that keep fresh food fresher on its way to you, a path that runs from data internships in India and Samsung to conference stages in Montréal, Edmonton and Seoul.";

// Four tilted cards. `art` picks the shape cut into the ring artwork.
export const skills = [
  {
    title: ["Optimization &", "Operations Research"],
    art: "circle",
    from: "#0a3cff",
    to: "#0a9fe6",
    back: "Multi-stage adaptive models that re-plan delivery routes as sensor data arrives.",
    tags: ["Gurobi", "Stochastic programming", "Routing"],
  },
  {
    title: ["Reinforcement", "Learning"],
    art: "square",
    from: "#00a152",
    to: "#0a9cb8",
    back: "Deep Q-learning agents that learn when to reroute fresh produce before it spoils.",
    tags: ["Deep Q-learning", "TensorFlow", "Simulation"],
  },
  {
    title: ["Machine Learning", "& AI"],
    art: "triangle",
    from: "#ff2e93",
    to: "#ff6a3d",
    back: "Fault detection on IoT telemetry, transformers for text-to-SQL, vision on event cameras.",
    tags: ["PyTorch", "LSTM autoencoders", "Transformers"],
  },
  {
    title: ["Data Engineering", "& Analytics"],
    art: "diamond",
    from: "#ffd400",
    to: "#ff5f00",
    back: "Pipelines across Spark, Databricks and Azure for warehouse, finance and product data.",
    tags: ["Apache Spark", "Databricks", "Airflow"],
  },
];

// Life stages for the floating photo frames. `photo` is filled in once Chirag's uploads arrive.
export const journey = [
  { id: "delhi", year: "2019", place: "New Delhi", title: "B.Tech, Information Technology", tone: ["#ffb36b", "#ff7b00"] },
  { id: "byjus", year: "2022", place: "India", title: "Analyst intern, BYJU’S", tone: ["#c58bd6", "#813588"] },
  { id: "urban", year: "2022", place: "India", title: "Data intern, Urban Company", tone: ["#a6a6a6", "#4a443e"] },
  { id: "samsung", year: "2023", place: "India", title: "Software and ML intern, Samsung", tone: ["#6f8cff", "#1428a0"] },
  { id: "waterloo", year: "2023", place: "Waterloo", title: "MASc, Management Sciences", tone: ["#ffe27a", "#e0a800"] },
  { id: "mcgill", year: "2024", place: "Montréal", title: "Smart Freight Centre, McGill", tone: ["#ff8f8f", "#d6202a"] },
  { id: "edmonton", year: "2025", place: "Edmonton", title: "66th CORS Conference", tone: ["#7fd6ff", "#0a7bd6"] },
  { id: "seoul", year: "2025", place: "Seoul", title: "TSL Conference", tone: ["#9be7c4", "#16a06b"] },
  { id: "alert", year: "2025", place: "Waterloo", title: "Research scientist, Alert Labs", tone: ["#8fe0b4", "#1f8a5b"] },
  { id: "phd", year: "2026", place: "Waterloo", title: "PhD begins", tone: ["#ffd0a1", "#a4988b"] },
];

// Polaroid pile. `icon` names a simple-icons export; tools without one show a wordmark.
export const tools = [
  "Python", "PyTorch", "TensorFlow", "scikit-learn", "pandas", "NumPy", "Gurobi", "Jupyter",
  "Apache Spark", "Databricks", "Apache Airflow", "Docker", "PostgreSQL", "MongoDB", "Git",
  "OpenCV", "R", "Jenkins", "pytest", "Tableau",
];

export const talks = [
  { id: "mcgill", year: "2024", place: "McGill University, Montréal", title: "Smart Freight Centre Symposium", tone: ["#ff8f8f", "#d6202a"] },
  { id: "edmonton", year: "2025", place: "Edmonton", title: "66th CORS Conference", tone: ["#7fd6ff", "#0a7bd6"] },
  { id: "seoul", year: "2025", place: "Seoul", title: "INFORMS TSL Conference", tone: ["#9be7c4", "#16a06b"] },
  { id: "defence", year: "2025", place: "University of Waterloo", title: "MASc thesis defence", tone: ["#ffe27a", "#e0a800"] },
];

// Poster artwork for the research cards.
export const posters = {
  tsl: { big: ["Deep Q", "Routing"], from: "#007a40", to: "#0a6fc2" },
  cors: { big: ["Adaptive", "Optimization"], from: "#0a3cff", to: "#16c6ff", stat: "37% faster delivery" },
  thesis: { big: ["MASc", "Thesis"], from: "#ff7b00", to: "#ffcc00", stat: "18% longer shelf life" },
  sql: { big: ["Text", "to SQL"], from: "#6a2cff", to: "#ff2e93" },
  sfc: { big: ["IoT", "Logistics"], from: "#d6202a", to: "#ff8a3d" },
  eye: { big: ["Eye", "Tracking"], from: "#0f9fb0", to: "#7be0c8" },
  patent: { big: ["Patent", "Filed"], from: "#e0a800", to: "#ff5f00" },
};

export const contact = {
  heading: ["Let's Work", "Together."],
  line: ["Research collaborations, talks or a role on your team.", "My inbox is open."],
};

export const footer = {
  motto: ["Curious by nature.", "Rigorous by training.", "Practical by choice."],
  made: "Made in Waterloo, Canada",
};
