import React from 'react';
import { motion } from 'motion/react';

const topSkills = [
  { name: 'SQL / MySQL', level: 95 },
  { name: 'Python', level: 92 },
  { name: 'Power BI & Tableau', level: 90 },
  { name: 'Generative AI & NLP', level: 88 },
  { name: 'Data Modeling / ETL', level: 85 },
  { name: 'Advanced Excel', level: 95 },
];

export default function SkillsDisplay() {
  return (
    <div className="w-full h-full p-8 rounded-3xl bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800/50 flex flex-col justify-center">
      <h3 className="text-xl font-bold mb-8 tracking-tight">Proficiency Overview</h3>
      <div className="space-y-6">
        {topSkills.map((skill, index) => (
          <div key={skill.name} className="space-y-2">
            <div className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 tracking-wide">
              <span>{skill.name}</span>
              <span className="text-blue-600 dark:text-blue-400 font-mono text-xs">{skill.level}%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700/50">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: index * 0.1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-600 dark:to-indigo-400 rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
