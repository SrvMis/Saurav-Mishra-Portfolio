import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { useTranslation } from 'react-i18next';

interface TickerItemProps {
  value: number;
  suffix?: string;
  label: string;
}

const TickerItem: React.FC<TickerItemProps> = ({ value, suffix = '', label }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const { t } = useTranslation();
  
  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 2, ease: 'easeOut' });
      return () => controls.stop();
    }
  }, [isInView, value, count]);

  return (
    <div className="flex flex-col items-center justify-center p-6 border border-slate-200 dark:border-slate-800/50 rounded-2xl bg-white/50 dark:bg-slate-800/20 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.02)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all hover:scale-105">
      <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 flex items-center">
        <motion.span ref={ref}>{rounded}</motion.span>
        <span>{suffix}</span>
      </div>
      <div className="mt-2 text-sm md:text-base text-slate-600 dark:text-slate-400 font-medium text-center">
        {t(label)}
      </div>
    </div>
  );
};

export default function ExperienceTicker() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TickerItem value={1} suffix="+" label="years_exp" />
        <TickerItem value={5} suffix="+" label="projects_comp" />
        <TickerItem value={11} suffix="+" label="certs" />
      </div>
    </section>
  );
}
