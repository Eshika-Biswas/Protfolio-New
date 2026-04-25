// ============================================================
// data.js — All portfolio content. Edit this file to update
// your portfolio without touching any HTML.
// ============================================================

const DATA = {
  name:      "Eshika Biswas",
  email:     "eshikabiswas801@gmail.com",
  phone:     "01624522214",
  location:  "Dhaka, Bangladesh",
  cvPath:    "assets/resume-example.pdf",
  profileImg:"assets/profile-pic.jpg",

  hero: {
    eyebrow:  "Hello — I'm",
    tagline:  "Full Stack Developer • AI & ML Engineer",
    desc:     "I build intuitive, high-performance web applications and AI-powered systems. Skilled in React.js, Next.js, RAG pipelines, and agentic AI. Currently an AI Intern at ACI Limited.",
    typedLines: [
      "React.js • Next.js • Full Stack Dev",
      "AI Agents • RAG Pipelines • LLMs",
      "Computer Vision • Deep Learning",
      "UI/UX • Performance Optimization"
    ]
  },

  about: {
    p1: "I am Eshika — a full-stack developer and AI engineer passionate about building clean, user-centric web applications and intelligent systems.",
    p2: "My work spans from multi-vendor e-commerce platforms and AI nutrition agents to brain MRI generation research using StyleGAN3 and blockchain, giving me a broad view of both product and research engineering.",
    p3: "Open to production-level roles in full-stack development, AI/ML engineering, and frontend systems.",
    interests: "React.js, Next.js, RAG Systems, Agentic AI, Computer Vision, Deep Learning, UI/UX",
    teamwork:  "I thrive in Agile teams working across frontend, AI integration, and deployment pipelines."
  },

  socials: [
    { platform: "linkedin", icon: "bi-linkedin", url: "https://www.linkedin.com/in/eshika-biswas-651491311/", label: "LinkedIn" },
    { platform: "github",   icon: "bi-github",   url: "https://github.com/Eshika-Biswas", label: "GitHub" },
    { platform: "envelope", icon: "bi-envelope", url: "mailto:eshikabiswas801@gmail.com",  label: "Email" }
  ],

  skills: [
    {
      title: "Programming Languages",
      bullets: ["General-purpose and scripting languages", "Object-oriented and functional paradigms", "Data structures & algorithms (Java + DSA certified)"],
      tools: "Python, JavaScript (ES6+), Java, C++"
    },
    {
      title: "Machine Learning & AI",
      bullets: ["Deep learning model development and training", "NLP and text classification", "Computer vision pipelines and image analysis", "LLM integration and Scikit-LLM workflows"],
      tools: "TensorFlow, Keras, PyTorch, scikit-learn, NLTK, OpenCV, Scikit-LLM"
    },
    {
      title: "Generative AI & Agentic Systems",
      bullets: ["Building RAG (Retrieval-Augmented Generation) pipelines", "Multi-agent system design (CrewAI, Google ADK)", "Workflow automation with n8n", "Integrating Hugging Face models and open-source LLMs"],
      tools: "Hugging Face, RAG, CrewAI, n8n, Google ADK, LLaMA, Gemini"
    },
    {
      title: "Backend & Frontend",
      bullets: ["RESTful API design with FastAPI and Node.js", "React.js component architecture and state management", "Responsive UI/UX with Tailwind CSS", "Server-side scripting and session management"],
      tools: "FastAPI, Node.js, React.js, Next.js, TypeScript, Tailwind CSS, PHP"
    },
    {
      title: "Data, Cloud & DevOps",
      bullets: ["Relational and NoSQL database design", "Data analysis and visualization pipelines", "Containerised deployments with Docker", "CI/CD with GitHub Actions"],
      tools: "PostgreSQL, MySQL, MongoDB, NumPy, Pandas, Docker, GitHub Actions"
    },
    {
      title: "Tools & Focus",
      bullets: ["Version control and collaborative development", "Linux (Ubuntu) for development and research", "Kaggle and Roboflow for ML workflows", "UI/UX, responsive design, performance optimization"],
      tools: "Git, GitHub, Linux (Ubuntu), Kaggle, Roboflow, VS Code"
    }
  ],

  experiences: [
    {
      org:     "ACI Limited",
      role:    "AI Intern",
      years:   "Dec 2025 – Present",
      bullets: ["Contributing to AI-powered frontend systems using React.js", "Working in Agile teams to build UI dashboards", "Exploring AI integration in user-facing applications"],
      link:    ""
    },
    {
      org:     "American International University-Bangladesh (AIUB)",
      role:    "B.Sc. in Computer Science and Engineering",
      years:   "2022 – 2025",
      bullets: ["Graduated with a B.Sc. in Computer Science and Engineering", "Built strong foundations in algorithms, data structures, and software engineering"],
      link:    "https://www.aiub.edu"
    },
    {
      org:     "Certifications",
      role:    "Professional Development",
      years:   "2022 – 2025",
      bullets: ["Cisco IT Essentials (2022)", "Apna College — Java + DSA Course (2025)"],
      link:    ""
    }
  ],

  projects: [
    {
      title:       "OmniNutri Agent",
      subtitle:    "AI-Powered Nutrition System",
      description: "An AI nutrition system using FastAPI and PostgreSQL with RAG for intelligent data retrieval. Features a multi-agent architecture (Watcher, Brain, Finder), food image analysis via Gemini AI, smart routing for a unified chatbot experience, and a scalable open-source architecture.",
      tags:        ["FastAPI", "PostgreSQL", "RAG", "Gemini 2.5 Flash", "LLaMA 3.3", "Python", "Docker", "React.js"],
      codeUrl: "", paperUrl: "", citeUrl: ""
    },
    {
      title:       "Montera",
      subtitle:    "AI Personal Finance Manager",
      description: "An AI-powered personal finance management system built with Next.js and TypeScript. Features transaction tracking, financial summaries, LLaMA-driven insights, secure serverless APIs, Zustand state management, and a fully responsive UI.",
      tags:        ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "LLaMA", "Serverless"],
      codeUrl: "", paperUrl: "", citeUrl: ""
    },
    {
      title:       "Brain MRI Synthetic Generation",
      subtitle:    "Research — Blockchain & AI Security",
      description: "Developed a secure framework for generating synthetic brain MRI images using StyleGAN3. Implemented decentralised storage using IPFS and blockchain-based access control via Hyperledger Fabric. Evaluated model performance with an FID score of 92.01.",
      tags:        ["StyleGAN3", "IPFS", "Hyperledger Fabric", "Python", "Deep Learning"],
      codeUrl: "", paperUrl: "", citeUrl: ""
    },
    {
      title:       "Multi-Vendor E-commerce System",
      subtitle:    "Full-Stack Marketplace",
      description: "A full-featured multi-vendor marketplace with separate vendor, customer, and admin modules. Includes product CRUD, order management workflows, session-based authentication and access control, and an admin dashboard for system monitoring.",
      tags:        ["JavaScript", "PHP", "MySQL"],
      codeUrl: "", paperUrl: "", citeUrl: ""
    },
    {
      title:       "Doctor Portfolio System",
      subtitle:    "Academic Portfolio Platform",
      description: "An academic portfolio system built for research data presentation. Features smooth animations, an interactive UI, and a fully validated contact form.",
      tags:        ["HTML", "CSS", "JavaScript"],
      codeUrl: "", paperUrl: "", citeUrl: ""
    },
    {
      title:       "Weather App",
      subtitle:    "Real-Time Weather Dashboard",
      description: "A responsive weather web app with real-time data via third-party API integration. Supports dynamic city search and displays temperature, humidity, and current weather conditions.",
      tags:        ["HTML", "CSS", "JavaScript", "PHP"],
      codeUrl: "", paperUrl: "", citeUrl: ""
    }
  ],

  hire: {
    intro: "I build full-stack web apps and AI-powered systems — from React.js frontends and FastAPI backends to RAG pipelines, multi-agent systems, and computer vision models.",
    bullets: [
      "Full-stack development: React.js / Next.js / FastAPI → REST APIs → deployment",
      "AI & ML: RAG pipelines, multi-agent systems (CrewAI, Google ADK), LLM integration",
      "Computer Vision: OpenCV, StyleGAN3, image analysis with Gemini AI",
      "Cloud & DevOps: Docker, GitHub Actions, PostgreSQL, MongoDB"
    ]
  },

  quickLinks: [
    { label: "GitHub Profile",   url: "https://github.com/Eshika-Biswas" },
    { label: "LinkedIn Profile", url: "https://www.linkedin.com/in/eshika-biswas-651491311/" },
    { label: "Download CV",      url: "assets/resume-example.pdf" }
  ]
};
