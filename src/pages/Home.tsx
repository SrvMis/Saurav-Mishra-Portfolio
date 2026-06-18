import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Database, LineChart, Code2, BrainCircuit, LayoutTemplate, Briefcase, GraduationCap, Award, Linkedin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import TechStackRadar from '../components/TechStackRadar';
import SkillsDisplay from '../components/SkillsDisplay';
import ProjectTimeline from '../components/ProjectTimeline';
import ProjectCardSkeleton from '../components/ProjectCardSkeleton';
import SkillSkeleton from '../components/SkillSkeleton';
import SkillTagCloud from '../components/SkillTagCloud';
import ExperienceTicker from '../components/ExperienceTicker';
import ProjectCaseStudyModal from '../components/ProjectCaseStudyModal';
import DataVisualizationDashboard from '../components/DataVisualizationDashboard';

const staticProjects = [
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
];

const experience = [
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
];

const education = [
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
];

const certifications = [
  { title: "Oracle Analytics Cloud 2025 Certified Professional", org: "Oracle", domain: "oracle.com" },
  { title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional", org: "Oracle", domain: "oracle.com" },
  { title: "Data Analyst Internship Certificate", org: "AIvariant", domain: "aivariant.com" },
  { title: "Certificate Program in Data Analyst", org: "NASSCOM, Ministry of Electronics & IT, FutureSkills Prime", domain: "nasscom.in" },
  { title: "Odisha State Certificate in Information Technology", org: "Odisha State Open University", domain: "osou.ac.in" },
  { title: "Generative AI Foundations Certificate", org: "UpGrad", domain: "upgrad.com" },
  { title: "Google Analytics (GDA)", org: "Skillshop", domain: "google.com" },
  { title: "Artificial Intelligence Fundamentals", org: "IBM SkillsBuild", domain: "ibm.com" },
  { title: "Python Data Structures", org: "University of Michigan, Coursera", domain: "coursera.org" },
  { title: "Claude Code 101", org: "Anthropic", domain: "anthropic.com" },
  { title: "McKinsey.org Forward Program", org: "McKinsey & Company", domain: "mckinsey.com" }
];

export default function Home() {
  const { t, i18n } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(collection(db, 'projects'));
        const snap = await getDocs(q);
        if (!snap.empty) {
          setProjects(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        } else {
          setProjects(staticProjects);
        }
      } catch (error) {
        console.warn("Failed to fetch projects, using static fallback", error);
        setProjects(staticProjects);
      } finally {
        setTimeout(() => setIsLoading(false), 500);
      }
    };
    
    fetchProjects();
  }, []);

  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const ySummary = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const ySkills = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const yExperience = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yEducation = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yProjects = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-32">
      {/* Hero Section */}
      <section className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-8 min-h-[70vh]">
        <motion.div 
          style={{ y: yHero }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl md:w-[55%] relative z-10"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400"
          >
            {t('hero_role_1')} <span className="text-blue-500/50">&</span> <br />
            {t('hero_role_2')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl leading-relaxed"
          >
            {t('hero_desc')}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <a href="#projects" className="relative group px-7 py-3.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]">
              {t('view_work')}
            </a>
            <a href="/contact" className="px-7 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md text-slate-900 dark:text-white font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              {t('contact_me')}
            </a>
            <a href="https://linkedin.com/in/saurav-mishra7681" target="_blank" rel="noopener noreferrer" className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-blue-600 dark:text-blue-400 transition-all duration-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center backdrop-blur-md hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]">
              <Linkedin className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          style={{ y: yImage }}
          initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="md:w-[45%] flex justify-center relative z-0 mt-8 md:mt-0"
        >
          {/* Futuristic animated rings behind the photo */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-blue-500/20 border-t-blue-500/60 border-l-blue-500/60 absolute"
            />
            <motion.div 
              animate={{ rotate: -360 }} 
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              className="w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full border border-indigo-500/10 border-b-indigo-500/40 border-r-indigo-500/40 absolute"
            />
            <motion.div 
              animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.6, 0.4] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-[240px] h-[240px] md:w-[300px] md:h-[300px] rounded-full bg-blue-500/20 dark:bg-blue-600/20 blur-3xl absolute"
            />
          </div>
          
          <div className="relative w-64 h-64 md:w-80 md:h-80 xl:w-96 xl:h-96 rounded-full p-2 bg-gradient-to-tr from-blue-600/80 to-indigo-500/80 shadow-[0_0_20px_rgba(59,130,246,0.5)] flex items-center justify-center animate-float">
            <div className="absolute inset-0 rounded-full bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.5)] animate-[ping_3s_linear_infinite] opacity-20 pointer-events-none"></div>
            <div className="w-[96%] h-[96%] rounded-full overflow-hidden border-4 border-slate-50 dark:border-[#0a0f1c] bg-slate-100 dark:bg-slate-800 flex items-center justify-center relative shadow-[0_0_20px_rgba(59,130,246,0.5)]">
               <img 
                 src="/profile.jpeg" 
                 alt="Saurav Mishra" 
                 className="absolute inset-0 w-full h-full object-cover object-top scale-[1.15] transition-transform duration-700 hover:scale-[1.25]"
                 onError={(e) => {
                   e.currentTarget.src = "https://ui-avatars.com/api/?name=Saurav+Mishra&size=512&background=0D8ABC&color=fff";
                 }}
               />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Experience Ticker */}
      <ExperienceTicker />

      {/* Professional Summary */}
      <section>
        <motion.div 
          style={{ y: ySummary }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: {
                staggerChildren: 0.015,
                delayChildren: 0.1
              }
            }
          }}
          className="p-8 md:p-10 rounded-3xl bg-white dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800 transition-all duration-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-blue-500/30"
        >
          <motion.h2 variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="text-2xl font-bold mb-4">{t('prof_summary')}</motion.h2>
          <p key={i18n.language} className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg flex flex-wrap gap-[0.25em]">
            {t('prof_summary_text').split(" ").map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 5 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
                }}
              >
                {word}
              </motion.span>
            ))}
          </p>
        </motion.div>
      </section>

      {/* Skills Visualization */}
      <section>
        <motion.div style={{ y: ySkills }} className="flex flex-col md:flex-row gap-12 items-center mb-16">
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">{t('core_comp')}</h2>
            <p className="text-slate-600 dark:text-slate-400">
              {t('core_comp_desc')}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:border-blue-500/30">
                <Database className="w-6 h-6 text-blue-500 mb-2" />
                <h3 className="font-semibold text-sm">Data Modeling</h3>
                <p className="text-xs text-slate-500 mt-1">MySQL, ETL, Fact Constellation</p>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:border-indigo-500/30">
                <LineChart className="w-6 h-6 text-indigo-500 mb-2" />
                <h3 className="font-semibold text-sm">BI & Analytics</h3>
                <p className="text-xs text-slate-500 mt-1">Power BI, Tableau, DAX</p>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:border-purple-500/30">
                <BrainCircuit className="w-6 h-6 text-purple-500 mb-2" />
                <h3 className="font-semibold text-sm">AI & NLP</h3>
                <p className="text-xs text-slate-500 mt-1">Gemini API, LLMs, Prompt Eng</p>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] hover:border-emerald-500/30">
                <Code2 className="w-6 h-6 text-emerald-500 mb-2" />
                <h3 className="font-semibold text-sm">Programming</h3>
                <p className="text-xs text-slate-500 mt-1">Python, SQL, Advanced Excel</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <TechStackRadar />
          </div>
        </motion.div>

        {/* Full Technical Skills List */}
        <div>
          <h3 className="text-2xl font-bold tracking-tight mb-8">{t('tech_skills')}</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 w-full h-[450px]">
              {isLoading ? (
                <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <SkillSkeleton key={idx} />
                  ))}
                </div>
              ) : (
                <SkillTagCloud />
              )}
            </div>
            <div className="lg:col-span-1 h-[450px]">
              <SkillsDisplay />
            </div>
          </div>
        </div>
      </section>

      {/* Data Visualization Dashboard Showcase */}
      <section>
        <motion.div>
          <DataVisualizationDashboard />
        </motion.div>
      </section>

      {/* Experience Roadmap */}
      <section>
        <motion.div style={{ y: yExperience }}>
          <h2 className="text-3xl font-bold tracking-tight mb-12">{t('experience')}</h2>
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 dark:before:via-slate-800 before:to-transparent">
            {experience.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-[#0a0f1c] bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 font-mono text-xs">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] hover:border-blue-500/40">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">{exp.role}</h3>
                    <span className="text-xs font-mono text-slate-500 whitespace-nowrap">{exp.date}</span>
                  </div>
                  <div className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">{exp.company}</div>
                  <ul className="space-y-2">
                    {exp.points.map((point, j) => (
                      <li key={j} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                        <span className="mr-2 mt-1.5 text-slate-300 dark:text-slate-600">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Education & Certifications */}
      <section>
        <motion.div style={{ y: yEducation }} className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">{t('education')}</h2>
            </div>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-2xl bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:border-blue-500/30"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">{edu.degree}</h3>
                    <span className="text-xs font-mono text-slate-500 whitespace-nowrap mt-1 md:mt-0">{edu.date}</span>
                  </div>
                  <div className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-2">{edu.institution}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">{edu.details}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
                <Award className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">{t('certifications')}</h2>
            </div>
            <div className="grid gap-3">
              {certifications.map((cert, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center p-4 rounded-xl bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(16,185,129,0.15)] hover:border-emerald-500/30 hover:bg-slate-50 dark:hover:bg-slate-800/40 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-50 dark:bg-white p-2 flex-shrink-0 border border-slate-100 dark:border-slate-700 flex items-center justify-center overflow-hidden mr-4 group-hover:scale-105 transition-transform">
                    <img 
                      src={`https://www.google.com/s2/favicons?domain=${cert.domain}&sz=64`} 
                      alt={cert.org} 
                      className="max-w-full max-h-full object-contain rounded-sm"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.onerror = null;
                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(cert.org)}&background=random&color=fff&rounded=true&bold=true`;
                      }}
                    />
                  </div>
                  <div>
                    <h4 className="text-sm text-slate-900 dark:text-white font-medium leading-relaxed group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{cert.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{cert.org}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section id="projects">
        <motion.div style={{ y: yProjects }}>
          <h2 className="text-3xl font-bold tracking-tight mb-8">{t('feat_projects')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, idx) => (
                <ProjectCardSkeleton key={idx} />
              ))
            ) : (
              projects.map((project, idx) => (
                <motion.div 
                  key={idx}
                  onClick={() => setSelectedProject(project)}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="cursor-pointer group p-6 rounded-3xl bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:border-blue-400 flex flex-col h-full"
                >
                  <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-1">
                    {project.description}
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-xs font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                       <div className="flex space-x-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          {project.metrics.map((metric, i) => (
                             <span key={i} className="flex items-center"><LayoutTemplate className="w-3 h-3 mr-1" /> {metric}</span>
                          ))}
                       </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>
      </section>

      {/* Project Timeline */}
      <section>
        <ProjectTimeline />
      </section>

      <ProjectCaseStudyModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}
