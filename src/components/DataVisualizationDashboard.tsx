import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, Bar, LineChart, Line, AreaChart, Area, 
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, RadarChart, 
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { BarChart3, LineChart as LineIcon, PieChart as PieIcon, Activity, Database, TrendingUp, Download, Calendar } from 'lucide-react';

const mockSalesData = [
  { month: 'Jan', revenue: 4000, profit: 2400, target: 4500 },
  { month: 'Feb', revenue: 3000, profit: 1398, target: 3500 },
  { month: 'Mar', revenue: 2000, profit: 9800, target: 8000 },
  { month: 'Apr', revenue: 2780, profit: 3908, target: 3000 },
  { month: 'May', revenue: 1890, profit: 4800, target: 2000 },
  { month: 'Jun', revenue: 2390, profit: 3800, target: 2500 },
  { month: 'Jul', revenue: 3490, profit: 4300, target: 3500 },
];

const mockAnalyticsData = [
  { category: 'AI Models', sessions: 4000, users: 2400 },
  { category: 'Data Pipeling', sessions: 3000, users: 1398 },
  { category: 'ML Training', sessions: 2000, users: 9800 },
  { category: 'BI Dashboards', sessions: 2780, users: 3908 },
  { category: 'Data Cleaning', sessions: 1890, users: 4800 },
];

const mockSkillMetrics = [
  { subject: 'Python', A: 120, B: 110, fullMark: 150 },
  { subject: 'SQL', A: 98, B: 130, fullMark: 150 },
  { subject: 'Power BI', A: 86, B: 130, fullMark: 150 },
  { subject: 'Tableau', A: 99, B: 100, fullMark: 150 },
  { subject: 'ML/AI', A: 85, B: 90, fullMark: 150 },
  { subject: 'Excel', A: 65, B: 85, fullMark: 150 },
];

const mockDistributionData = [
  { name: 'Data Engineering', value: 400 },
  { name: 'Machine Learning', value: 300 },
  { name: 'Data Analysis', value: 300 },
  { name: 'BI Development', value: 200 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 p-3 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl">
        <p className="font-semibold mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-slate-600 dark:text-slate-400">{entry.name}:</span>
            <span className="font-medium">{entry.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DataVisualizationDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'distribution'>('overview');

  return (
    <div className="w-full bg-white dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-500" />
            Interactive Data Sandbox
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Showcasing comprehensive data visualization and BI capabilities
          </p>
        </div>
        
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {[
            { id: 'overview', icon: LineIcon, label: 'Overview' },
            { id: 'analytics', icon: BarChart3, label: 'Metrics' },
            { id: 'distribution', icon: PieIcon, label: 'Distribution' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* KPIs Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Records Processed', value: '1.2M+', trend: '+12%', icon: Database, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
          { label: 'Pipelines Automated', value: '45', trend: '+5%', icon: Activity, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
          { label: 'Model Accuracy Avg', value: '94.2%', trend: '+2.1%', icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
          { label: 'Reports Generated', value: '128', trend: '+15%', icon: Download, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' }
        ].map((kpi, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"
          >
             <div className="flex justify-between items-start mb-2">
                <div className={`p-2 rounded-lg ${kpi.bg} ${kpi.color}`}>
                  <kpi.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-green-500 bg-green-50 dark:bg-green-500/10 px-2 py-1 rounded-full">
                  {kpi.trend}
                </span>
             </div>
             <p className="text-2xl font-bold mt-2">{kpi.value}</p>
             <p className="text-xs text-slate-500 mt-1">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Area */}
      <div className="bg-slate-50 dark:bg-slate-800/30 p-4 md:p-6 rounded-2xl border border-slate-100 dark:border-slate-700/50 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-[400px] w-full"
            >
              <h3 className="text-lg font-semibold mb-4 px-2">Revenue vs Profit Targets (Mock Time-Series)</h3>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockSalesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dx={-10} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                  <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                  <Line type="monotone" dataKey="target" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-[400px] w-full flex flex-col md:flex-row gap-6"
            >
              <div className="flex-1 w-full h-[400px]">
                <h3 className="text-lg font-semibold mb-4 px-2">Pipeline Performance Metrics</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockAnalyticsData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                    <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dx={-10} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend verticalAlign="top" height={36} iconType="circle" />
                    <Bar dataKey="sessions" stackId="a" fill="#8b5cf6" radius={[0, 0, 4, 4]} />
                    <Bar dataKey="users" stackId="a" fill="#ec4899" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {activeTab === 'distribution' && (
            <motion.div
              key="distribution"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-[400px] w-full flex flex-col md:flex-row gap-8 items-center justify-center p-4"
            >
              <div className="flex-1 w-full h-[300px]">
                <h3 className="text-lg font-semibold mb-2 text-center">Skill Set Composition</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mockDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {mockDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="flex-1 w-full h-[300px]">
                <h3 className="text-lg font-semibold mb-2 text-center">Proficiency Radar</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={mockSkillMetrics}>
                    <PolarGrid stroke="#334155" opacity={0.3} />
                    <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 12}} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                    <Radar name="Expertise" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                    <Tooltip content={<CustomTooltip />} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
