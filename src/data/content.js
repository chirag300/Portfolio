// Every fact here comes from Chirag's resume, his arXiv pages or his UWSpace thesis record.
// Fields marked `confirm` are waiting on Chirag before the site goes public.

export const person = {
  name: "Chirag Seth",
  line: "Optimization and learning that adapt when plans meet reality.",
  role: "PhD researcher in AI and Operations Research, University of Waterloo",
  email: "chirag30seth@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/chiragseth/" },
    { label: "GitHub", href: "https://github.com/chirag300" },
    { label: "arXiv", href: "https://arxiv.org/search/?searchtype=author&query=Seth%2C+Chirag" },
    { label: "Instagram", href: "https://www.instagram.com/chiragseth_/" },
  ],
};

export const places = {
  delhi: { name: "New Delhi", lon: 77.21, lat: 28.61 },
  india: { name: "India", lon: 77.21, lat: 28.61 },
  waterloo: { name: "Waterloo, Ontario", lon: -80.52, lat: 43.46 },
  montreal: { name: "Montréal", lon: -73.58, lat: 45.5 },
  edmonton: { name: "Edmonton", lon: -113.49, lat: 53.55 },
  seoul: { name: "Seoul", lon: 126.98, lat: 37.57 },
};

export const chapters = [
  { year: "2019", place: "delhi", title: "Information Technology", text: "B.Tech at Guru Gobind Singh Indraprastha University, New Delhi." },
  { year: "2022", place: "india", title: "Data, in the field", text: "Analyst intern at BYJU’S, then data intern at Urban Company: pipelines, dashboards, logistics." },
  { year: "2022", place: "india", title: "A patent, filed", text: "A wireless system that detects offensive activity and alerts by missed call. Indian application 202211029921." },
  { year: "2023", place: "india", title: "Samsung", text: "Software and ML intern. Defect detection that cut resolution time by 30%." },
  { year: "2023", place: "waterloo", title: "Master of Applied Science", text: "Management Sciences at Waterloo, with Mehrdad Pirnia and James Bookbinder." },
  { year: "2024", place: "montreal", title: "Smart Freight Centre", text: "Presented IoT logistics for fresh produce at McGill, beside delegates from UPS and Siemens." },
  { year: "2024", place: "waterloo", title: "Teaching begins", text: "Teaching assistant in machine learning, numerical methods and decision support." },
  { year: "2025", place: "edmonton", title: "CORS, 66th conference", text: "An adaptive optimization model: 37% faster delivery than worst-case and stochastic planning." },
  { year: "2025", place: "seoul", title: "TSL Conference", text: "Reinforcement learning for fresh produce, accepted to the INFORMS Transportation Science proceedings." },
  { year: "2025", place: "waterloo", title: "Thesis, then Alert Labs", text: "Thesis defended. Then fault detection for HVAC compressors across 1,500+ connected units." },
  { year: "2026", place: "waterloo", title: "PhD begins", text: "AI and Operations Research: optimization, probabilistic models, algorithmic efficiency." },
];

export const finding = {
  value: "18",
  unit: "%",
  text: "longer average shelf life for fresh produce under my adaptive model, with 80% less freshness deviation.",
  source: "MASc thesis, University of Waterloo, 2025",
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
    lines: [
      "Fault detection for HVAC compressors and capacitors from IoT telemetry, 1,500+ units.",
      "Isolation Forest, Random Forest and LSTM autoencoders, explained with SHAP.",
    ],
    tags: ["Time series", "Anomaly detection", "SHAP", "MongoDB"],
    figure: "anomaly",
  },
  {
    company: "Dawn Energy",
    role: "Details to follow",
    years: "2026",
    lines: ["Chirag to confirm title, dates and scope."],
    tags: [],
    confirm: true,
  },
  {
    company: "Samsung",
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

export const venues = [
  { name: "University of Waterloo", detail: "MASc 2023 to 2025, PhD from 2026" },
  { name: "Smart Freight Centre", detail: "Symposium 2024, McGill University" },
  { name: "CORS", detail: "66th annual conference, Edmonton, 2025" },
  { name: "INFORMS TSL", detail: "TSL Conference, Seoul, 2025" },
  { name: "Alert Labs", detail: "Research scientist, 2025" },
  { name: "Samsung", detail: "Software and ML intern, 2023" },
];
