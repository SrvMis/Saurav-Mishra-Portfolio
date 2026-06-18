import React from 'react';
import { motion } from 'motion/react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import FuturisticBackground from '../components/FuturisticBackground';
import { useTranslation } from 'react-i18next';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';

export default function Resume() {
  const { t } = useTranslation();
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleDownloadPdf = async () => {
    const element = document.getElementById('resume-content');
    if (!element) return;
    
    setIsGenerating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const canvas = await html2canvas(element, { 
        scale: 2,
        useCORS: true,
        backgroundColor: document.documentElement.classList.contains('dark') ? '#0f172a' : '#ffffff',
        ignoreElements: (node) => {
          if (node.tagName && node.tagName.toLowerCase() === 'img') {
            return (node as HTMLImageElement).src.includes('google.com/s2/favicons');
          }
          return false;
        }
      });
      
      const dataUrl = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;
      
      pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
      
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
      
      const blob = pdf.output('blob');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Saurav_Mishra_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error: any) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Make sure to open the app in a new tab if you are in the preview environment. Error details: ' + (error.message || error));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-6">
      <FuturisticBackground />
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 mb-4 inline-flex items-center gap-3">
              <FileText className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              Resume
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
              A comprehensive overview of my professional experience, education, and skills.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex gap-4"
          >
            <button 
              onClick={handleDownloadPdf} 
              disabled={isGenerating}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)] font-medium disabled:opacity-75 disabled:cursor-wait"
            >
              <Download className={`w-5 h-5 ${isGenerating ? 'animate-bounce' : ''}`} />
              {isGenerating ? 'Generating...' : t('download_pdf', 'Download PDF')}
            </button>
          </motion.div>
        </div>

        <motion.div
          id="resume-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden print:shadow-none print:border-none print:bg-white"
        >
          {/* Resume Content */}
          <div className="p-8 md:p-12 font-sans text-slate-800 dark:text-slate-200">
            {/* Header */}
            <header className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center md:items-start gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2 uppercase">Saurav Mishra</h1>
                <p className="text-lg text-blue-600 dark:text-blue-400 font-medium">{t('hero_role_1')}</p>
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400 text-center md:text-right space-y-1">
                <p>sauravmishra7681@gmail.com</p>
                <p>+91-7735187405</p>
                <div className="flex items-center justify-center md:justify-end gap-3 mt-2">
                  <a href="https://linkedin.com/in/saurav-mishra7681" target="_blank" rel="noreferrer" className="hover:text-blue-500 flex items-center gap-1">
                    LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </header>

            {/* Professional Summary */}
            <section className="mb-10">
              <h2 className="text-xl font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-blue-500"></span> {t('prof_summary')}
              </h2>
              <p className="leading-relaxed">
                {t('prof_summary_text')}
              </p>
            </section>

            {/* Technical Skills */}
            <section className="mb-10">
              <h2 className="text-xl font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-blue-500"></span> {t('tech_skills')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Programming Languages</h4>
                  <p>SQL, Python, DAX</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Business Intelligence & Analytics</h4>
                  <p>Power BI, Tableau, Advanced Excel, Power Query, ETL, Data Pipeline, Data Warehouse</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Database Management</h4>
                  <p>MySQL, Data Modeling, Relational Databases, Fact Constellation Schema</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Data Analytics & Reporting</h4>
                  <p>Data Cleaning, Data Transformation, Statistical Analysis, KPI Tracking, Business Intelligence, Dashboard Design, Report Automation</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">AI, Machine Learning & NLP</h4>
                  <p>Generative AI, Large Language Models (LLMs), Natural Language Processing (NLP), Prompt Engineering, API Integration</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Cloud & Frameworks</h4>
                  <p>Google Cloud Platform, Firebase Studio, Gemini API</p>
                </div>
              </div>
            </section>

            {/* Experience */}
            <section className="mb-10">
              <h2 className="text-xl font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-blue-500"></span> {t('experience')}
              </h2>
              
              <div className="space-y-8">
                <div>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI/ML Intern</h3>
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">December 2025 - February 2026</span>
                  </div>
                  <p className="text-md text-slate-600 dark:text-slate-400 font-medium mb-3">IBM, AICTE, Edunet Foundation</p>
                  <ul className="list-disc list-inside space-y-2 ml-2 marker:text-blue-500">
                    <li>Completed comprehensive 6-week hands-on training in Artificial Intelligence and Machine Learning fundamentals through Edunet Foundation, in collaboration with AICTE and IBM SkillsBuild.</li>
                    <li>Conceptualized and developed AI Study Buddy, an intelligent virtual assistant featuring advanced natural language processing for student doubt resolution, concept simplification, and personalized learning paths serving 500+ users.</li>
                    <li>Integrated Gemini API and applied advanced NLP techniques achieving 92% accuracy in query classification and generating context-aware educational responses tailored to individual learning styles.</li>
                    <li>Built full-stack application (frontend and backend) using Google Firebase Studio, delivering seamless user experience with 4.8-star satisfaction rating from student users.</li>
                    <li>Leveraged prompt engineering techniques to optimize AI responses, reducing average response time by 60% and improving accuracy in summarizing study materials by 45%.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Data Analyst Intern</h3>
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">October 2024 - July 2025</span>
                  </div>
                  <p className="text-md text-slate-600 dark:text-slate-400 font-medium mb-3">Ai Variant</p>
                  <ul className="list-disc list-inside space-y-2 ml-2 marker:text-blue-500">
                    <li>Boosted reporting efficiency by 30% through design and implementation of optimized Fact Constellation Schema in MySQL, reducing query execution time from 45 seconds to 8 seconds.</li>
                    <li>Cleaned, merged, and validated 10,000+ records using Power Query and ETL pipelines, ensuring 99.8% data integrity and accuracy for critical business intelligence reporting.</li>
                    <li>Developed high-impact Power BI dashboards utilizing advanced DAX calculations to present KPIs and business performance metrics, enabling 12+ stakeholders to make data-driven decisions in real-time.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Projects */}
            <section className="mb-10">
              <h2 className="text-xl font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-blue-500"></span> {t('feat_projects')}
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI-Powered Academic Assistant</h3>
                  <p className="text-sm font-medium text-slate-500 mb-2">Technologies: Python, NLP, Gemini API, Firebase Studio, Prompt Engineering</p>
                  <ul className="list-disc list-inside space-y-1 ml-2 marker:text-blue-500 text-sm">
                    <li>Designed and developed comprehensive AI-powered educational assistant leveraging machine learning to enhance student productivity through personalized learning paths, achieving 4.8/5.0 user satisfaction rating.</li>
                    <li>Implemented intelligent NLP features including automated text summarization with 87% accuracy, dynamic quiz generation, and real-time question-answering capabilities serving 500+ active student users.</li>
                    <li>Integrated Large Language Models (LLMs) via Gemini API to process complex queries and deliver context-aware, accurate educational responses personalized to individual learning preferences.</li>
                    <li>Built intuitive, user-friendly frontend interface using Google Firebase Studio optimizing user engagement and accessibility with 92% query classification accuracy.</li>
                    <li>Applied advanced prompt engineering techniques to refine AI responses, improving accuracy by 45%, reducing response latency by 60%, and significantly enhancing educational content relevance and quality.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Zomato Analytics Dashboard</h3>
                  <p className="text-sm font-medium text-slate-500 mb-2">Technologies: Power BI, Tableau, Excel, MySQL, ETL, Data Modeling</p>
                  <ul className="list-disc list-inside space-y-1 ml-2 marker:text-blue-500 text-sm">
                    <li>Established robust MySQL database architecture and ETL pipeline for efficient storage, management, and querying of restaurant operational data.</li>
                    <li>Performed comprehensive data cleaning and transformation using Excel and Power Query, processing 15,000+ restaurant records with 98% accuracy.</li>
                    <li>Developed interactive Power BI and Tableau dashboards used by 8+ stakeholders, visualizing restaurant performance metrics, market trends, and customer satisfaction trends, enabling 40% faster decision-making.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">HR Analytics Suite</h3>
                  <p className="text-sm font-medium text-slate-500 mb-2">Technologies: MySQL, Excel, Tableau, Power BI, Data Warehouse, KPI Tracking</p>
                  <ul className="list-disc list-inside space-y-1 ml-2 marker:text-blue-500 text-sm">
                    <li>Integrated multiple HR data sources (employee demographics, payroll, performance reviews) into centralized MySQL data warehouse, establishing single source of truth for enterprise HR reporting.</li>
                    <li>Calculated and tracked 12+ critical HR KPIs including monthly attrition rate, time-to-hire metrics, and employee satisfaction scores using advanced Excel formulas.</li>
                    <li>Created comprehensive Power BI and Tableau dashboards providing actionable insights into employee lifecycle trends, identifying 12% high-risk turnover groups and optimizing retention strategies.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Hospitality Analytics Dashboard</h3>
                  <p className="text-sm font-medium text-slate-500 mb-2">Technologies: MySQL, Excel, Tableau, Power BI, Business Intelligence, Data Warehouse</p>
                  <ul className="list-disc list-inside space-y-1 ml-2 marker:text-blue-500 text-sm">
                    <li>Designed and implemented MySQL data warehouse infrastructure for hospitality datasets including 25,000+ booking records, guest reviews, and revenue data.</li>
                    <li>Executed extensive data cleaning and transformation creating dynamic pivot tables, summarizing revenue and occupancy metrics by property and season with 99.5% accuracy.</li>
                    <li>Deployed advanced BI dashboards monitoring critical operational metrics (RevPAR, occupancy rates, guest satisfaction scores), directly supporting data-driven pricing optimization contributing to 15% RevPAR improvement.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Education */}
            <section className="mb-10">
              <h2 className="text-xl font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-blue-500"></span> {t('education')}
              </h2>
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row justify-between md:items-baseline border-l-2 border-blue-500 pl-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Bachelor of Technology, Electronics and Telecommunications Engineering</h3>
                    <p className="text-slate-600 dark:text-slate-400">C.V. Raman Global University, Bhubaneswar, Odisha</p>
                  </div>
                  <div className="text-left md:text-right mt-1 md:mt-0">
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 block">2019 - 2023</span>
                    <span className="text-sm text-slate-500 block">CGPA: 7.6</span>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between md:items-baseline border-l-2 border-slate-300 dark:border-slate-700 pl-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Intermediate - Science (PCMB)</h3>
                    <p className="text-slate-600 dark:text-slate-400">Raghunath Samabaya Higher Secondary School, Odagaon, Odisha</p>
                  </div>
                  <div className="text-left md:text-right mt-1 md:mt-0">
                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 block">2017 - 2019</span>
                    <span className="text-sm text-slate-500 block">Score: 65.17%</span>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between md:items-baseline border-l-2 border-slate-300 dark:border-slate-700 pl-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">High School (Class X)</h3>
                    <p className="text-slate-600 dark:text-slate-400">Somanath Dev Bidyapitha, Haripur, Odisha</p>
                  </div>
                  <div className="text-left md:text-right mt-1 md:mt-0">
                    <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 block">2017</span>
                    <span className="text-sm text-slate-500 block">Score: 75.5%</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Certifications */}
            <section>
              <h2 className="text-xl font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-blue-500"></span> {t('certs')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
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
                ].map((cert, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:shadow-lg transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-lg bg-slate-50 dark:bg-white p-2 flex-shrink-0 border border-slate-100 dark:border-slate-700 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                      <img 
                        src={`https://www.google.com/s2/favicons?domain=${cert.domain}&sz=128`} 
                        alt={cert.org} 
                        className="max-w-full max-h-full object-contain rounded-sm"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.onerror = null;
                          target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(cert.org)}&background=random&color=fff&rounded=true&bold=true`;
                        }}
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-snug mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{cert.title}</h4>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">{cert.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
