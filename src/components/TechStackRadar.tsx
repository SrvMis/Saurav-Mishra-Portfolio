import { motion } from 'motion/react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { subject: 'Data Analytics', A: 95, fullMark: 100 },
  { subject: 'Machine Learning', A: 85, fullMark: 100 },
  { subject: 'SQL & Database', A: 90, fullMark: 100 },
  { subject: 'BI & Tableau', A: 88, fullMark: 100 },
  { subject: 'Python', A: 92, fullMark: 100 },
  { subject: 'Generative AI', A: 85, fullMark: 100 },
];

export default function TechStackRadar() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full h-[300px] md:h-[400px] relative mt-10"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 dark:from-blue-500/10 dark:to-indigo-500/10 rounded-3xl -z-10" />
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="currentColor" className="text-slate-200 dark:text-slate-800" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: 'currentColor', fontSize: 12 }} 
            className="text-slate-600 dark:text-slate-400 font-mono" 
          />
          <Radar
            name="Skill Proficiency"
            dataKey="A"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="#3b82f6"
            fillOpacity={0.3}
          />
          <Tooltip 
             contentStyle={{ 
                backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                border: 'none', 
                borderRadius: '8px', 
                color: '#fff',
                fontSize: '12px',
                fontFamily: 'JetBrains Mono'
             }} 
          />
        </RadarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
