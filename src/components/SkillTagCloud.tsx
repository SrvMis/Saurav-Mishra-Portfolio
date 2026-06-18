import React, { useEffect, useRef, useState } from 'react';

const skills = [
  'SQL', 'Python', 'DAX', 'Power BI', 'Tableau', 'Excel', 'Power Query',
  'ETL', 'Data Pipeline', 'MySQL', 'Data Modeling', 'Data Cleaning',
  'Data Transformation', 'Statistical Analysis', 'KPI Tracking',
  'Business Intelligence', 'Dashboard Design', 'Generative AI', 'LLMs',
  'NLP', 'Prompt Engineering', 'API Integration', 'GCP', 'Firebase',
  'Gemini API'
];

class Tag {
  x: number;
  y: number;
  z: number;
  text: string;

  constructor(x: number, y: number, z: number, text: string) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.text = text;
  }
}

export default function SkillTagCloud() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tags, setTags] = useState<Tag[]>([]);
  const mouseRef = useRef({ x: 0.8, y: 0.8 }); // Initial slight rotation
  const radius = 170;

  useEffect(() => {
    const newTags: Tag[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle
    
    for (let i = 0; i < skills.length; i++) {
      const y = 1 - (i / (skills.length - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      newTags.push(new Tag(x * radius, y * radius, z * radius, skills[i]));
    }
    setTags(newTags);

    let animationFrameId: number;

    const update = () => {
      const a = -(Math.min(Math.max(-mouseRef.current.y, -3), 3) / 100);
      const b = Math.min(Math.max(-mouseRef.current.x, -3), 3) / 100;

      setTags((prevTags) => {
        return prevTags.map((tag) => {
          // Rotate around X
          const rx1 = tag.x;
          const ry1 = tag.y * Math.cos(a) - tag.z * Math.sin(a);
          const rz1 = tag.y * Math.sin(a) + tag.z * Math.cos(a);

          // Rotate around Y
          const rx2 = rx1 * Math.cos(b) + rz1 * Math.sin(b);
          const ry2 = ry1;
          const rz2 = -rx1 * Math.sin(b) + rz1 * Math.cos(b);

          return new Tag(rx2, ry2, rz2, tag.text);
        });
      });

      animationFrameId = requestAnimationFrame(update);
    };

    update();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseRef.current = { x: x / 40, y: y / 40 };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: 0.8, y: 0.8 };
  };

  return (
    <div 
      className="w-full h-full min-h-[450px] flex items-center justify-center relative bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800/50 rounded-2xl overflow-hidden shadow-[inset_0_0_50px_rgba(0,0,0,0.02)] dark:shadow-[inset_0_0_50px_rgba(0,0,0,0.2)]"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-purple-500/5 pointer-events-none" />
      
      <div className="relative w-full h-full flex items-center justify-center">
        {tags.map((tag, i) => {
          const depth = (tag.z + radius) / (2 * radius); // 0 to 1
          const scale = 0.5 + depth * 0.9; // 0.5 to 1.4
          const opacity = 0.2 + depth * 0.8;
          const zIndex = Math.round(depth * 100);
          
          return (
            <span
              key={i}
              className="absolute font-bold tracking-wide text-blue-600 dark:text-blue-400 cursor-default transition-colors duration-300 hover:!text-blue-500 hover:!opacity-100 hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
              style={{
                transform: `translate3d(${tag.x}px, ${tag.y}px, 0) scale(${scale})`,
                opacity,
                zIndex,
                filter: `blur(${(1 - depth) * 1.5}px)`,
                userSelect: 'none'
              }}
            >
              {tag.text}
            </span>
          );
        })}
      </div>
    </div>
  );
}
