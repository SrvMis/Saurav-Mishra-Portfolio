export const resumeData = {
  personalInfo: {
    name: "Saurav Mishra",
    email: "sauravmishra7681@gmail.com",
    role: "AI & Data Specialist / Frontend Developer",
    phone: "+91-7735187405",
    location: "Bhubaneswar, Odisha",
    shortcuts: "Available keyboard shortcuts: H (Home), R (Resume), C (Contact), D (Dark/Light mode), M (Menu toggle), A (Admin dashboard)"
  },
  summary: "Professional background heavily in AI algorithms, Data Analytics (Power BI), Python, Machine Learning, and Frontend development.",
  websiteFeatures: {
    pages: ["Portfolio (Home)", "Resume", "Contact", "Admin (requires login)"],
    languagesSupported: ["English (en)", "Spanish (es)", "French (fr)", "Hindi (hi)"],
    theme: "Supports light and dark mode with futuristic background.",
    chatbot: "AI assistant (me) responding to user queries using Gemini.",
    architecture: {
      frontend: "React 19 with TypeScript, Vite, Tailwind CSS v4 for UI styling, and Framer Motion for smooth animations.",
      icons: "Lucide React",
      routing: "React Router v7",
      backend: "Node.js with Express, integrated tightly with Vite for development and bundled with ESBuild for production. The server proxies the Gemini API to prevent exposing API keys.",
      database: "Firebase (Firestore) for data storage, plus Firebase Auth.",
      botTools: "The chatbot uses the Gemini Pro (1.5 / 3.1 Flash-Lite) model by Google, orchestrated using the official @google/genai SDK on the server-side to answer questions based dynamically on this context object."
    }
  },
  education: [
    {
      degree: 'Bachelor of Technology, Electronics and Telecommunications Engineering',
      institution: 'C.V. Raman Global University, Bhubaneswar, Odisha',
      date: '2019 - 2023',
      details: 'CGPA: 7.6'
    },
    {
      degree: 'Intermediate - Science (PCMB)',
      institution: 'Raghunath Samabaya Higher Secondary School, Odagaon, Odisha',
      date: '2017 - 2019',
      details: 'Score: 65.17%'
    },
    {
      degree: 'High School (Class X)',
      institution: 'Somanath Dev Bidyapitha, Haripur, Odisha',
      date: '2017',
      details: 'Score: 75.5%'
    }
  ],
  certifications: [
    { title: "Oracle Analytics Cloud 2025 Certified Professional", org: "Oracle" },
    { title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional", org: "Oracle" },
    { title: "Data Analyst Internship Certificate", org: "AIvariant" },
    { title: "Certificate Program in Data Analyst", org: "NASSCOM, Ministry of Electronics & IT, FutureSkills Prime" },
    { title: "Odisha State Certificate in Information Technology", org: "Odisha State Open University" },
    { title: "Generative AI Foundations Certificate", org: "UpGrad" },
    { title: "Google Analytics (GDA)", org: "Skillshop" },
    { title: "Artificial Intelligence Fundamentals", org: "IBM SkillsBuild" },
    { title: "Python Data Structures", org: "University of Michigan, Coursera" },
    { title: "Claude Code 101", org: "Anthropic" },
    { title: "McKinsey.org Forward Program", org: "McKinsey & Company" }
  ],
  experience: [
    {
      role: 'AI/ML Intern',
      company: 'IBM, AICTE, Edunet Foundation',
      date: 'Dec 2025 - Feb 2026',
      points: [
        'Conceptualized and developed AI Study Buddy parsing natural language for student doubt resolution',
        'Integrated Gemini API applying advanced NLP techniques (92% accuracy)',
        'Leveraged prompt engineering to optimize AI responses, reducing response time by 60%'
      ]
    },
    {
      role: 'Data Analyst Intern',
      company: 'Ai Variant',
      date: 'Oct 2024 - Jul 2025',
      points: [
        'Boosted reporting efficiency by 30% through optimized Fact Constellation Schema in MySQL',
        'Cleaned and merged 10,000+ records using Power Query',
        'Developed high-impact Power BI dashboards utilizing advanced DAX calculations'
      ]
    }
  ],
  projects: [
    {
      title: 'AI-Powered Academic Assistant',
      description: 'Comprehensive educational assistant leveraging machine learning for personalized learning paths. Achieved 4.8/5.0 user satisfaction. Features automated text summarization (87% accuracy) and dynamic quiz generation.',
      tags: ['Python', 'NLP', 'Gemini API', 'Firebase', 'Prompt Engineering'],
      metrics: ['500+ active users', '60% reduced latency'],
      link: '#'
    },
    {
      title: 'Zomato Analytics Dashboard',
      description: 'Developed interactive Power BI and Tableau dashboards visualizing restaurant performance metrics, market trends, and customer satisfaction. Established robust MySQL architecture.',
      tags: ['Power BI', 'Tableau', 'MySQL', 'ETL', 'Excel'],
      metrics: ['15,000+ records', '40% faster decisions'],
      link: '#'
    },
    {
      title: 'HR Analytics Suite',
      description: 'Integrated multiple HR data sources into a centralized data warehouse. Created comprehensive dashboards tracking KPIs like monthly attrition rate and time-to-hire.',
      tags: ['MySQL', 'Data Warehouse', 'Power BI'],
      metrics: ['12+ KPIs', 'Identified 12% high-risk groups'],
      link: '#'
    },
    {
      title: 'Hospitality Analytics Dashboard',
      description: 'Designed MySQL infrastructure for hospitality datasets. Executed extensive data cleaning to summarize revenue and occupancy metrics.',
      tags: ['Business Intelligence', 'Tableau', 'SQL'],
      metrics: ['25,000+ records', '15% RevPAR improvement'],
      link: '#'
    }
  ],
  skills: [
    "Python", "Algorithms", "Machine Learning", "NLP", "Power BI", "Tableau", "DAX", 
    "Data Analytics", "MySQL", "Data Analyst", "Data Warehouse", 
    "Prompt Engineering", "Frontend Development", "ETL", "Excel"
  ]
};
