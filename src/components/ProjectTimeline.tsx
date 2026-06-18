import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Briefcase, GraduationCap, Award } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const milestones = [
  {
    date: '2019 - 2023',
    title: 'B.Tech Degree',
    category: 'education',
    duration: '4 Years',
    description: 'Graduated in Electronics & Telecommunication Engineering with 7.6 CGPA.'
  },
  {
    date: 'Oct 2024 - Jul 2025',
    title: 'Data Analyst Intern',
    category: 'experience',
    duration: '10 Months',
    description: 'Joined Ai Variant. Built Power BI dashboards and optimized MySQL schemas.'
  },
  {
    date: 'Early 2025',
    title: 'Analytics Suite & Dashboards',
    category: 'project',
    duration: '3 Months',
    description: 'Developed HR & Hospitality Analytics Dashboards handling 25,000+ records.'
  },
  {
    date: 'Mid 2025',
    title: 'Oracle Certifications',
    category: 'achievement',
    duration: 'Achievement',
    description: 'Achieved professional certifications in Oracle Analytics Cloud and Generative AI.'
  },
  {
    date: 'Dec 2025 - Feb 2026',
    title: 'AI/ML Intern at IBM',
    category: 'experience',
    duration: '3 Months',
    description: 'Developed AI Study Buddy with Gemini API, achieving 92% response accuracy.'
  },
  {
    date: 'Early 2026',
    title: 'AI Academic Assistant',
    category: 'project',
    duration: 'Ongoing',
    description: 'Launched AI Educational Assistant supporting 500+ active users.'
  }
];

const getIcon = (category: string) => {
  switch (category) {
    case 'education': return <GraduationCap className="w-5 h-5" />;
    case 'experience': return <Briefcase className="w-5 h-5" />;
    case 'achievement': return <Award className="w-5 h-5" />;
    default: return <Calendar className="w-5 h-5" />;
  }
};

const getColor = (category: string) => {
  switch (category) {
    case 'education': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30';
    case 'experience': return 'text-blue-500 bg-blue-500/10 border-blue-500/30';
    case 'achievement': return 'text-purple-500 bg-purple-500/10 border-purple-500/30';
    default: return 'text-cyan-500 bg-cyan-500/10 border-cyan-500/30';
  }
};

export default function ProjectTimeline() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };

  const onMouseLeave = () => {
    setIsDragging(false);
  };

  const onMouseUp = () => {
    setIsDragging(false);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold tracking-tight">{t('milestones_title', 'Milestones & Timeline')}</h2>
        <div className="hidden md:flex space-x-2 text-sm">
          <span className="flex items-center text-emerald-500"><GraduationCap className="w-4 h-4 mr-1" /> {t('education')}</span>
          <span className="flex items-center text-blue-500 ml-4"><Briefcase className="w-4 h-4 mr-1" /> {t('experience')}</span>
          <span className="flex items-center text-cyan-500 ml-4"><Calendar className="w-4 h-4 mr-1" /> Project</span>
        </div>
      </div>
      
      <div 
        className="relative overflow-x-auto pb-8 hide-scrollbar cursor-grab active:cursor-grabbing"
        ref={scrollRef}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
      >
        <div className="flex w-max min-w-full items-start pt-12 relative px-4" style={{ minWidth: `${milestones.length * 320}px` }}>
          {/* Timeline center line */}
          <div className="absolute top-16 left-4 right-4 h-0.5 bg-gradient-to-r from-blue-500/20 via-indigo-500/50 to-purple-500/20 rounded-full" />
          
          {milestones.map((milestone, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative w-80 shrink-0 px-6"
            >
              <div className="absolute top-4 -mt-2.5 left-1/2 -translate-x-1/2 z-10 w-4 h-4 rounded-full bg-slate-900 border-2 border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
              
              <motion.div 
                whileHover={{ scale: 1.05, y: -8 }}
                className="flex flex-col items-center text-center mt-12 bg-white dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:border-blue-400 group"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 border transition-transform duration-500 group-hover:scale-110 ${getColor(milestone.category)}`}>
                  {getIcon(milestone.category)}
                </div>
                
                <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold mb-2 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                  {milestone.date}
                </span>
                
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                  {milestone.title}
                </h3>
                
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3 block">
                  Duration: {milestone.duration}
                </span>
                
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {milestone.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-center mt-2 group">
         <p className="text-xs text-slate-400 font-mono flex items-center transition-opacity opacity-60 group-hover:opacity-100">
           <span className="mx-2">←</span> Drag to scroll timeline <span className="mx-2">→</span>
         </p>
      </div>
    </div>
  );
}
