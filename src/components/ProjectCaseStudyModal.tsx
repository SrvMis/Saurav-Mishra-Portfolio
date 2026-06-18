import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Activity, Target, Lightbulb, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

type Project = {
  title: string;
  description: string;
  tags: string[];
  metrics: string[];
  link: string;
};

// Expanded detailed data. We can map by title if needed.
const getCaseStudyDetails = (title: string) => {
  const details: Record<string, { problem: string, solution: string, impact: string, codeSnippet?: string }> = {
    'AI-Powered Academic Assistant': {
      problem: 'Students struggled to find personalized learning paths and quick resolutions for academic doubts across fragmented platforms.',
      solution: 'Developed a comprehensive assistant leveraging the Gemini API to parse natural language, summarize text, and generate dynamic quizzes. Built a secure cloud architecture.',
      impact: 'Achieved 4.8/5.0 user satisfaction, reduced response latency by 60%, and summarized texts with 87% semantic accuracy.',
      codeSnippet: `// Example: Dynamic Prompt Engineering
const prompt = \`
  Analyze the student's question: "\${question}"
  Provide a personalized learning path
  with 3 progressive quiz questions.
\`;
const response = await ai.models.generateContent({
  model: 'gemini-3.5-flash',
  contents: prompt,
});`
    },
    'Zomato Analytics Dashboard': {
      problem: 'Restaurant owners lacked visibility into market trends, operational bottlenecks, and customer satisfaction metrics in real-time.',
      solution: 'Built interactive Power BI and Tableau dashboards connected to a robust MySQL backend. Extracted and cleaned 15,000+ records using ETL pipelines.',
      impact: 'Sped up decision-making by 40% for stakeholders and successfully identified top performing areas to expand delivery radius.',
      codeSnippet: `SELECT 
  restaurant_id, 
  AVG(rating) as avg_rating,
  COUNT(order_id) as total_orders
FROM orders
GROUP BY restaurant_id
HAVING avg_rating > 4.5
ORDER BY total_orders DESC;`
    },
    'HR Analytics Suite': {
      problem: 'HR departments were using disconnected Excel sheets, causing inconsistent reporting of attrition and slow tracking of time-to-hire.',
      solution: 'Integrated diverse HR data sources into a centralized SQL data warehouse. Built automated Power BI reporting to track 12+ KPIs continuously.',
      impact: 'Successfully identified 12% high-risk employee groups leading to proactive retention policies and streamlined recruitment.',
    },
    'Hospitality Analytics Dashboard': {
      problem: 'Hotel managers needed a comprehensive view of RevPAR (Revenue Per Available Room) and occupancy rates to adjust dynamic pricing.',
      solution: 'Designed and optimized a MySQL infrastructure for a 25,000+ record hospitality dataset, pushing cleaned data into Tableau for spatial and temporal analysis.',
      impact: 'Improved overall RevPAR by 15% through data-driven dynamic pricing, minimizing vacant rooms during peak seasons.',
    }
  };
  return details[title] || { 
    problem: 'Identifying key bottlenecks in the existing system architecture and uncovering hidden data trends.', 
    solution: 'Engineered a scalable robust solution integrating modern frameworks and advanced analytics.', 
    impact: 'Significantly boosted performance metrics and operational efficiency.'
  };
};

export default function ProjectCaseStudyModal({ project, isOpen, onClose }: { project: Project | null, isOpen: boolean, onClose: () => void }) {
  
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [isOpen]);

  if (!project) return null;

  const details = getCaseStudyDetails(project.title);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 z-10"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white pr-8">
                {project.title}
              </h3>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-10">
              
              {/* Overview */}
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Overview</h4>
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full border border-slate-200 dark:border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Highlight Metrics */}
                <div className="shrink-0 md:w-64 space-y-4">
                  <div className="p-5 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                      <Target className="w-4 h-4 text-blue-500" /> Metrics & Impact
                    </h4>
                    <ul className="space-y-3">
                      {project.metrics.map(metric => (
                        <li key={metric} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300 font-medium">
                          <span className="shrink-0 w-1.5 h-1.5 mt-1.5 rounded-full bg-blue-500" />
                          {metric}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Case Study Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                    <Activity className="w-4 h-4 text-rose-500" /> The Problem
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400">
                    {details.problem}
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
                    <Lightbulb className="w-4 h-4 text-amber-500" /> The Solution
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400">
                    {details.solution}
                  </p>
                </div>
              </div>

              {/* Technical Implementation & Impact */}
              <div className="space-y-6">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                  <Zap className="w-4 h-4 text-emerald-500" /> Post-Launch Impact & Tech Implementation
                </h4>
                
                <p className="text-slate-700 dark:text-slate-300 font-medium text-lg border-l-4 border-blue-500 pl-4 py-1">
                  {details.impact}
                </p>

                {details.codeSnippet && (
                  <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 relative">
                    <div className="px-4 py-2 border-b border-slate-800 flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                        <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 ml-2">tech_snippet</span>
                    </div>
                    <pre className="p-4 text-sm font-mono text-slate-300 overflow-x-auto">
                      <code>{details.codeSnippet}</code>
                    </pre>
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
