/* ============================================================================
   Mohamed Nabil S. — Portfolio Data (Verified from Brief + GitHub Audit)
   Easy, simple, friendly English + honest project details!
   ============================================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    firstName: "MOHAMED",
    mainName: "NABIL",
    fullName: "Mohamed Nabil S.",
    initials: "MN",
    taglineRoles: [
      "Java Full Stack Developer",
      "Backend Engineer",
      "AI & ML Builder"
    ],
    location: "Bengaluru, India",
    fullLocation: "Marathahalli, Bengaluru, Karnataka · Open to Relocation",
    timezone: "Asia/Kolkata",
    email: "mohamednabils2026@gmail.com",
    phone: "+91 90434 31844",
    whatsapp: "https://wa.me/919043431844",
    github: "https://github.com/Mohamednabil292638",
    linkedin: "https://www.linkedin.com/in/mohamed-nabil-s-950104308/",
    portfolio: "https://mohamed-nabil-portfolio-blond.vercel.app/",
    resumeUrl: "./resume/Mohamed_Nabil_Resume.pdf?v=20261223",
    greetings: [
      "Vanakkam, I'm",
      "Assalamu Alaikum, I'm",
      "Namaskara, I'm",
      "Hey friend, I'm"
    ],
    headBubbles: [
      "No bugs here! (okay, maybe 1)",
      "Powered by Java + Filter Coffee ☕",
      "Glasses = +10 coding skill 🤓",
      "Scroll down to watch me ride! 🏍️",
      "AI says I'm 99.44% hireable!",
      "Hire me, I'll fix your SQL joins!",
      "Warning: May talk about Spring Boot.",
      "Psst... try dragging the stickers! ✨",
      "Ctrl + K opens my secret menu ⌨️"
    ],
    bikeQuotes: [
      "BEEP BEEP! Coming to fix prod!",
      "NYOOOOM! Shipping REST APIs!",
      "VROOM! Zero NPEs today!",
      "Chai pit-stop in 2 km ☕",
      "Running on Spring Boot & vibes!"
    ],
    aboutSerious: [
      "I am a B.Tech graduate in Artificial Intelligence and Data Science from Sengunthar Engineering College (2022–2026, CGPA 7.50). I love building reliable backend systems, clean web apps, and useful AI tools.",
      "My work sits in two worlds: Java Full Stack & Backend (Spring Boot, REST APIs, JPA, MySQL, PostgreSQL, React) and AI & Machine Learning (Python, PyTorch, YOLO11, Computer Vision, NLP, and Generative AI).",
      "Through two internships and hands-on projects, I learned how to turn messy real-world problems into simple, well-structured software that actually works."
    ],
    aboutFunny: [
      "Short version: I drink filter coffee, write Java & Python, and ask AI why my code broke — then fix it myself anyway. 😎",
      "By day, I build Spring Boot APIs and clean databases that never lose your data. By night, I teach computers to spot broken factory bolts (99.44% accurate — better than me finding my own keys!).",
      "I keep things simple: easy code, clear design, real testing, and zero boring fluff. If we work together, you get a teammate who learns super fast and brings good energy!"
    ],
    approaches: [
      { emoji: "🧩", text: "Solve real problems first" },
      { emoji: "🧱", text: "Write clean, easy-to-read code" },
      { emoji: "🗄️", text: "Design strong database tables" },
      { emoji: "🤖", text: "Use AI to speed up boring work" },
      { emoji: "🐞", text: "Debug patiently until it works" },
      { emoji: "📚", text: "Learn something new every week" }
    ],
    stats: [
      { value: "5", label: "Top Showcase Builds", note: "AI · Java · Cloud", color: "yellow", rot: "-3deg" },
      { value: "2", label: "Tech Internships", note: "GenAI & Data", color: "pink", rot: "2.5deg" },
      { value: "7.50", label: "B.Tech CGPA / 10", note: "AI & DS · 2026", color: "green", rot: "-2deg" }
    ],
    rolesSeeking: [
      "Java Developer",
      "Java Full Stack Developer",
      "Backend Developer",
      "Software Engineer",
      "Associate Software Engineer",
      "Spring Boot Developer",
      "Python Developer",
      "AI / ML Developer",
      "Generative AI Developer",
      "Graduate Engineer Trainee",
      "Junior Data Engineer"
    ]
  },

  places: [
    { name: "Sengunthar Engg. College", target: "#education", color: "#fde68a", emoji: "🎓" },
    { name: "Zephyr Tech & Solutions", target: "#experience", color: "#fbcfe8", emoji: "✨" },
    { name: "Livestream Technologies", target: "#experience", color: "#bbf7d0", emoji: "📊" },
    { name: "QSpiders Bengaluru", target: "#certs", color: "#bfdbfe", emoji: "☕" },
    { name: "40+ GitHub Repos", href: "https://github.com/Mohamednabil292638?tab=repositories", color: "#ddd6fe", emoji: "🐙" }
  ],

  /* -------------------- TOP 5 FLAGSHIP PROJECTS -------------------- */
  featuredProjects: [
    {
      id: "ridac",
      num: "01",
      shortName: "RIDAC AI",
      title: "RIDAC — Industrial Defect Detection AI",
      badge: "AI & Computer Vision",
      category: "ai",
      accent: "#2563eb",
      accentSoft: "#dbeafe",
      tagline: "An AI factory inspector that spots damaged parts in real time — faster than blinking.",
      summary: "A two-step computer vision tool. First, YOLO11 finds and cuts out each factory item. Next, a smart MobileNetV3 model checks if the item is normal or damaged, and shows the result in an easy Gradio web app.",
      metrics: [
        { val: "99.44%", label: "Test Accuracy" },
        { val: "6,815", label: "Object Crops" },
        { val: "164.8 ms", label: "Avg Latency" },
        { val: "12", label: "Product Types" }
      ],
      highlights: [
        "Processed 360 full inspection images at 6.07 images/sec on GPU.",
        "MobileNetV3-Large (4.33M params) beat ResNet18 & EfficientNet-B0 on accuracy and F1 (91.85%).",
        "Built a ready-to-run Gradio interface — no retraining needed.",
        "Only 8 false alarms and 30 misses across 6,815 held-out crops."
      ],
      architecture: [
        "Factory Image",
        "YOLO11 Segment",
        "Crop Each Object",
        "MobileNetV3 Classify",
        "Normal / Defect",
        "Gradio Web UI"
      ],
      benchmark: [
        { model: "MobileNetV3-Large ★", params: "4.33M", acc: "99.44%", f1: "91.85%" },
        { model: "ResNet18", params: "11.64M", acc: "99.38%", f1: "91.03%" },
        { model: "EfficientNet-B0", params: "5.82M", acc: "99.38%", f1: "90.99%" }
      ],
      stack: ["Python", "PyTorch", "YOLO11", "MobileNetV3", "OpenCV", "Gradio", "NumPy", "Pandas"],
      skillKeys: ["python", "pytorch", "opencv", "numpy", "pandas", "yolo", "ml"],
      github: "https://github.com/Mohamednabil292638/AI-Industrial-Visual-Inspection",
      live: null,
      statusNote: "Completed · VisA Benchmark (ECCV 2022 Dataset)"
    },
    {
      id: "staynest",
      num: "02",
      shortName: "StayNest",
      title: "StayNest — Hotel & Property Booking API",
      badge: "Java Backend",
      category: "java",
      accent: "#168a4d",
      accentSoft: "#d1fae5",
      tagline: "The smart engine behind a hotel booking app — safe logins, live rooms, dynamic prices.",
      summary: "A clean Java & Spring Boot backend for booking hotels. It handles secure JWT logins, Guest & Manager roles, room searches by city and dates, availability checks, dynamic pricing, and Swagger API docs.",
      metrics: [
        { val: "JWT", label: "Auth + RBAC" },
        { val: "2 Roles", label: "Guest / Manager" },
        { val: "OpenAPI", label: "Swagger Docs" },
        { val: "Docker", label: "Ready Setup" }
      ],
      highlights: [
        "Built role-based security with Spring Security + JWT tokens.",
        "Guests search rooms, check real dates, book, and cancel easily.",
        "Managers create hotels, update room stock, and manage prices.",
        "Auto-generated interactive Swagger / OpenAPI docs for easy testing."
      ],
      architecture: [
        "Client / Swagger",
        "JWT Security Filter",
        "REST Controllers",
        "Service Layer",
        "JPA / Hibernate",
        "MySQL Database"
      ],
      stack: ["Java", "Spring Boot", "Spring Security", "JPA", "Hibernate", "MySQL", "JWT", "Swagger", "Docker"],
      skillKeys: ["java", "springboot", "jpa", "mysql", "docker", "rest"],
      github: "https://github.com/Mohamednabil292638/staynest-hotel-booking-platform",
      live: null,
      statusNote: "Backend API · Dockerfile + Render Config Included"
    },
    {
      id: "resumepilot",
      num: "03",
      shortName: "ResumePilot",
      title: "ResumePilot AI — Smart Resume & ATS Tool",
      badge: "AI SaaS · Live!",
      category: "ai",
      accent: "#7c3aed",
      accentSoft: "#ede9fe",
      tagline: "Paste your resume and job post — get an honest ATS score and instant fix tips.",
      summary: "A live web app that reads PDF, DOCX, or TXT resumes and compares them with a job description. It mixes a fast local NLP engine (TF-IDF + Cosine Similarity) with optional OpenAI tips, then gives you a neat report you can print as PDF.",
      metrics: [
        { val: "LIVE", label: "Netlify Demo" },
        { val: "Dual AI", label: "NLP + GPT" },
        { val: "3 Types", label: "PDF/DOCX/TXT" },
        { val: "5 Presets", label: "Sample Roles" }
      ],
      highlights: [
        "Works even without an API key thanks to the fast local NLP scorer.",
        "Shows matched skills, missing keywords, and recruiter-style verdict.",
        "Includes dark/light theme, animated 7-step loader, and PDF print view.",
        "Clean Flask modular backend with automated tests (test_app.py)."
      ],
      architecture: [
        "Resume Upload",
        "PDF/DOCX Parser",
        "Skill Extractor",
        "TF-IDF Scorer",
        "Optional GPT Review",
        "Dashboard + PDF"
      ],
      stack: ["Python", "Flask", "Scikit-learn", "OpenAI API", "SQLite", "Chart.js", "HTML5", "CSS3", "JavaScript"],
      skillKeys: ["python", "flask", "sklearn", "genai", "js", "html", "css", "prompting"],
      github: "https://github.com/Mohamednabil292638/resume-pilot-ai",
      live: "https://resume-pilot-ai.netlify.app/",
      screenshot: "./images/projects/resumepilot-clean.png",
      statusNote: "Live Demo Available · Free to Try"
    },
    {
      id: "netmon",
      num: "04",
      shortName: "NetMonitor",
      title: "Network Monitoring & Alerting System",
      badge: "FastAPI & DevOps",
      category: "monitoring",
      accent: "#ea580c",
      accentSoft: "#ffedd5",
      tagline: "Watches 15 servers 24/7 so nothing secretly catches fire while you sleep.",
      summary: "A full network health stack built with Python, FastAPI, SNMP, InfluxDB, and Grafana. It collects CPU, memory, bandwidth, and uptime live, draws 4 neat dashboards, streams syslog events over WebSockets, and emails alerts automatically.",
      metrics: [
        { val: "15", label: "Live Devices" },
        { val: "4", label: "Grafana Boards" },
        { val: "InfluxDB", label: "Time-Series" },
        { val: "Compose", label: "1-Cmd Deploy" }
      ],
      highlights: [
        "Polls 15 simulated devices via SNMPv2c with safe timeout & retry logic.",
        "Stores up to 168 hours (1 week) of time-series history in InfluxDB.",
        "Secured FastAPI backend with JWT tokens, bcrypt hashing, and rate limits.",
        "Real-time WebSocket syslog feed + async email alerts with spam cooldown."
      ],
      architecture: [
        "15 Network Devices",
        "SNMPv2c Poller",
        "FastAPI + JWT",
        "InfluxDB Storage",
        "4 Grafana Boards",
        "Email + WS Alerts"
      ],
      stack: ["Python 3.11", "FastAPI", "SNMP", "InfluxDB", "Grafana", "WebSockets", "JWT", "Docker"],
      skillKeys: ["python", "fastapi", "docker", "grafana", "influxdb", "rest"],
      github: "https://github.com/Mohamednabil292638/network-monitoring-dashboard",
      live: null,
      statusNote: "Full Stack Observability · Docker Compose"
    },
    {
      id: "smk",
      num: "05",
      shortName: "SMK Garments",
      title: "S.M.K. Shri Ayyappa Garments — E-Commerce",
      badge: "Full Stack · Live!",
      category: "fullstack",
      accent: "#db2777",
      accentSoft: "#fce7f3",
      tagline: "Takes a traditional wholesale garment shop online — easy browsing & bulk orders.",
      summary: "A wholesale garments e-commerce platform built for retailers and bulk buyers — featuring a responsive storefront, Controller-Service-Repository backend design with 33+ REST API endpoints and 10+ JPA entities, order/payment workflows, and Playwright TypeScript E2E tests.",
      metrics: [
        { val: "LIVE", label: "Netlify Site" },
        { val: "33+", label: "REST APIs" },
        { val: "10+", label: "JPA Entities" },
        { val: "E2E QA", label: "Playwright TS" }
      ],
      highlights: [
        "Live, fast product catalogue covering men's wear, ladies' wear & wholesale.",
        "Backend design covers 33+ REST endpoints, 10+ JPA entities, minimum order validation & payments.",
        "Dedicated companion repo with Playwright TypeScript Page Object tests.",
        "Clean layered architecture (React → Spring Boot REST → JPA/Hibernate → MySQL)."
      ],
      architecture: [
        "Storefront UI",
        "Product & Cart Flow",
        "REST API Layer",
        "Spring Boot (Plan)",
        "JPA / Hibernate",
        "MySQL Database"
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "React.js", "Java", "Spring Boot", "MySQL", "Playwright"],
      skillKeys: ["html", "css", "js", "react", "java", "springboot", "mysql"],
      github: "https://github.com/Mohamednabil292638/smk-garments-ecommerce",
      live: "https://smk-garments-ecommerce.netlify.app/",
      extraLink: {
        label: "Playwright Tests ↗",
        url: "https://github.com/Mohamednabil292638/smk-garments-playwright-automation"
      },
      statusNote: "Live Frontend on GitHub · Full-Stack Architecture Blueprint"
    }
  ],

  /* -------------------- BONUS PROJECTS (FROM BRIEF + GITHUB) -------------------- */
  bonusProjects: [
    {
      title: "Automotive Predictive Maintenance",
      emoji: "🚗",
      category: "ai",
      tag: "Live Streamlit App",
      desc: "Predicts vehicle failures before breakdowns happen using Isolation Forest + Logistic Regression (ROC-AUC 0.997) across 50 vehicles.",
      stack: ["Python", "Scikit-learn", "Streamlit", "Power BI", "SQL"],
      github: "https://github.com/Mohamednabil292638/AI-Automotive-Predictive-Maintenance",
      live: "https://automotive-predictive-maintenance.streamlit.app/",
      highlight: "ROC-AUC 0.997"
    },
    {
      title: "Enterprise Project Tracking System",
      emoji: "📋",
      category: "java",
      tag: "Java & Spring Boot",
      desc: "Backend system to track employees, managers, departments, projects, and assignments with Flyway migrations, Swagger & Actuator.",
      stack: ["Java", "Spring Boot", "Flyway", "MySQL", "Docker"],
      github: "https://github.com/Mohamednabil292638/enterprise-project-tracking-system",
      live: null,
      highlight: "Full CRUD + Docs"
    },
    {
      title: "RewardSphere Loyalty Platform",
      emoji: "🎁",
      category: "java",
      tag: "Active Dev",
      desc: "Modular Spring Boot microservices exploring users, loyalty points, and reward vouchers with PostgreSQL and Kafka.",
      stack: ["Java", "Spring Boot", "PostgreSQL", "Kafka", "Docker"],
      github: "https://github.com/Mohamednabil292638/rewardsphere-loyalty-platform",
      live: null,
      highlight: "Microservices"
    },
    {
      title: "Tamil Nadu Tourism Backend API",
      emoji: "🏛️",
      category: "fullstack",
      tag: "Team Build",
      desc: "Organizes district-wise Tamil Nadu travel spots. I built the Flask REST API, MySQL tables, data cleanup, and validation.",
      stack: ["Python", "Flask", "MySQL", "REST API"],
      github: "https://github.com/Mohamednabil292638/Robust-production-ready-backend-API-for-Tamilnadu-Tourism-web-application",
      live: null,
      highlight: "Team Project"
    },
    {
      title: "Machine Health Monitoring (LSTM)",
      emoji: "🏭",
      category: "ai",
      tag: "Prototype",
      desc: "Early-stage deep learning notebook using LSTM Autoencoders to catch weird factory sensor patterns before failures.",
      stack: ["Python", "Deep Learning", "LSTM", "Jupyter"],
      github: "https://github.com/Mohamednabil292638/AI-Industrial-Machine-Health-Monitoring",
      live: null,
      highlight: "Time-Series AI"
    },
    {
      title: "Hand-Gesture Hill Climb Control",
      emoji: "🎮",
      category: "ai",
      tag: "Just For Fun!",
      desc: "Play Hill Climb Racing using only your hand in front of the webcam — zero keyboard! Built with OpenCV & MediaPipe.",
      stack: ["Python", "OpenCV", "MediaPipe", "CV"],
      github: "https://github.com/Mohamednabil292638/Hand-Gesture-Hill-Climb-Control",
      live: null,
      highlight: "No Keyboard!"
    }
  ],

  /* -------------------- SKILLS TOOLBOX (ICONS + EMOJIS) -------------------- */
  skillGroups: [
    {
      id: "java-backend",
      title: "Java & Backend",
      emoji: "☕",
      accent: "#f7c52b",
      sub: "Core OOP to REST APIs",
      skills: [
        { key: "java", name: "Java / Java 8", emoji: "☕", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
        { key: "springboot", name: "Spring Boot", emoji: "🌱", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" },
        { key: "jpa", name: "Hibernate / JPA", emoji: "🔗", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hibernate/hibernate-original.svg" },
        { key: "python", name: "Python", emoji: "🐍", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
        { key: "fastapi", name: "FastAPI", emoji: "⚡", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
        { key: "flask", name: "Flask", emoji: "🌶️", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg", lightBg: true },
        { key: "rest", name: "REST APIs & JWT", emoji: "🔐", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swagger/swagger-original.svg" },
        { key: "maven", name: "Maven", emoji: "📦", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/maven/maven-original.svg" }
      ],
      extras: ["OOP Pillars", "Collections", "DSA", "Multithreading", "JDBC", "Spring MVC", "Validation", "Layered Design"]
    },
    {
      id: "frontend",
      title: "Frontend & UI",
      emoji: "🎨",
      accent: "#f7b2c4",
      sub: "Clean & responsive screens",
      skills: [
        { key: "react", name: "React.js", emoji: "⚛️", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
        { key: "js", name: "JavaScript", emoji: "🟨", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
        { key: "html", name: "HTML5", emoji: "🧱", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
        { key: "css", name: "CSS3", emoji: "💅", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
        { key: "ts", name: "TypeScript", emoji: "🔷", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
        { key: "figma", name: "Figma to UI", emoji: "🎯", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" }
      ],
      extras: ["Responsive Design", "Components", "API Integration", "Chart.js", "Accessible HTML"]
    },
    {
      id: "databases",
      title: "Databases & SQL",
      emoji: "🗄️",
      accent: "#9ee3be",
      sub: "Structured, safe data",
      skills: [
        { key: "mysql", name: "MySQL", emoji: "🐬", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
        { key: "postgres", name: "PostgreSQL", emoji: "🐘", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
        { key: "oracle", name: "Oracle SQL", emoji: "🔴", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg" },
        { key: "sqlite", name: "SQLite", emoji: "🪶", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg", lightBg: true },
        { key: "influxdb", name: "InfluxDB", emoji: "📈", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/influxdb/influxdb-original.svg", lightBg: true },
        { key: "flyway", name: "Flyway", emoji: "🛫", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" }
      ],
      extras: ["Joins & Subqueries", "3NF Normalization", "ER Diagrams", "JPA Mapping", "Data Modeling"]
    },
    {
      id: "ai-ml",
      title: "AI, ML & Vision",
      emoji: "🤖",
      accent: "#a9cdff",
      sub: "Models that actually help",
      skills: [
        { key: "pytorch", name: "PyTorch", emoji: "🔥", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
        { key: "opencv", name: "OpenCV", emoji: "👁️", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
        { key: "sklearn", name: "Scikit-learn", emoji: "🧠", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
        { key: "pandas", name: "Pandas", emoji: "🐼", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg", lightBg: true },
        { key: "numpy", name: "NumPy", emoji: "🔢", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" },
        { key: "matplotlib", name: "Matplotlib", emoji: "📉", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg" },
        { key: "jupyter", name: "Jupyter", emoji: "📓", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg" },
        { key: "streamlit", name: "Streamlit", emoji: "🚀", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg" }
      ],
      extras: ["YOLO11", "MobileNetV3", "LSTM Autoencoders", "NLP / TF-IDF", "Gradio", "Seaborn", "Model Evaluation"]
    },
    {
      id: "genai",
      title: "GenAI & Prompting",
      emoji: "✨",
      accent: "#c8b6ff",
      sub: "Smarter AI workflows",
      skills: [
        { key: "genai", name: "OpenAI / LLMs", emoji: "🤖", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", badgeText: "LLM" },
        { key: "prompting", name: "Prompt Design", emoji: "💬", badgeText: "PE" },
        { key: "eval", name: "Output Auditing", emoji: "✅", badgeText: "QA" },
        { key: "rag", name: "Context Eng.", emoji: "📚", badgeText: "CTX" },
        { key: "workflows", name: "AI Automation", emoji: "⚙️", badgeText: "BOT" },
        { key: "hitl", name: "Human-in-Loop", emoji: "🧑‍💻", badgeText: "HI" }
      ],
      extras: ["Zero-Shot & Few-Shot", "Role Prompting", "JSON Structured Output", "Hallucination Checks", "Root-Cause Debugging"]
    },
    {
      id: "devops-tools",
      title: "Analytics & Tools",
      emoji: "🛠️",
      accent: "#fed7aa",
      sub: "Ship, watch & improve",
      skills: [
        { key: "docker", name: "Docker", emoji: "🐳", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
        { key: "grafana", name: "Grafana", emoji: "📊", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/grafana/grafana-original.svg" },
        { key: "kafka", name: "Apache Kafka", emoji: "📨", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg", lightBg: true },
        { key: "git", name: "Git", emoji: "🌿", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
        { key: "github", name: "GitHub", emoji: "🐙", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg", lightBg: true },
        { key: "postman", name: "Postman", emoji: "📮", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
        { key: "vscode", name: "VS Code", emoji: "💙", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
        { key: "intellij", name: "IntelliJ IDEA", emoji: "🧠", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg" },
        { key: "linux", name: "Linux", emoji: "🐧", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
        { key: "playwright", name: "Playwright", emoji: "🎭", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg" }
      ],
      extras: ["Power BI", "Excel Dashboards", "CI/CD Basics", "ETL Concepts", "Data Cleaning", "Docker Compose"]
    }
  ],

  /* -------------------- EXPERIENCE -------------------- */
  experience: [
    {
      stamp: "GenAI",
      stampColor: "#f7b2c4",
      date: "JUL 2025 – AUG 2025",
      role: "Generative AI Intern",
      company: "Zephyr Technology & Solutions",
      place: "Bengaluru, India",
      summary: "Built Python-based GenAI workflows and checked AI outputs to keep them accurate and useful.",
      points: [
        "Wrote and tuned prompts so AI gave clearer, better answers.",
        "Checked AI outputs for mistakes, facts, and consistency.",
        "Helped find root causes and fix bugs inside AI workflow scripts.",
        "Documented what worked well so the team could move faster."
      ]
    },
    {
      stamp: "Data",
      stampColor: "#9ee3be",
      date: "DEC 2024 – JAN 2025",
      role: "Data Analytics Intern",
      company: "Livestream Technologies",
      place: "Coimbatore, India",
      summary: "Cleaned messy data, checked quality, and built easy-to-read reports and dashboards.",
      points: [
        "Cleaned, sorted, and validated raw datasets using Python and SQL.",
        "Explored data trends to catch errors and spot helpful patterns.",
        "Built clean charts and dashboards in Power BI and Microsoft Excel.",
        "Prepared neat, structured reports for team reviews."
      ]
    }
  ],

  /* -------------------- CERTIFICATIONS -------------------- */
  certifications: [
    { title: "Java Full Stack Developer Training", issuer: "QSpiders · Marathahalli, Bengaluru", emoji: "☕", color: "#fde68a" },
    { title: "Advanced SQL", issuer: "Great Learning Academy", emoji: "🗄️", color: "#bbf7d0" },
    { title: "Advanced Excel", issuer: "Microsoft / Itronix Solutions", emoji: "📗", color: "#bfdbfe" },
    { title: "AI Python & Data Analytics", issuer: "Pantech", emoji: "🤖", color: "#fbcfe8" },
    { title: "Web Development", issuer: "Alpha Tech Academy", emoji: "🌐", color: "#ddd6fe" }
  ]
};
