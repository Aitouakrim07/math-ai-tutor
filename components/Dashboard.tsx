import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { ChartDataPoint } from '../types';

interface DashboardProps {
  onBack: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onBack }) => {
  // Mock data since we don't have a real backend for persistence in this demo
  const data: ChartDataPoint[] = [
    { name: 'Alg', score: 85, problemsSolved: 12 },
    { name: 'Geo', score: 65, problemsSolved: 8 },
    { name: 'Calc', score: 45, problemsSolved: 4 },
    { name: 'Stat', score: 90, problemsSolved: 15 },
    { name: 'Phys', score: 70, problemsSolved: 10 },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-900 p-6 overflow-y-auto">
      <div className="flex items-center mb-8">
         <button onClick={onBack} className="mr-4 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
        </button>
        <h2 className="text-2xl font-bold text-white">Learning Analytics</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
         <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
            <h3 className="text-slate-400 text-sm font-medium mb-2">Total Problems Solved</h3>
            <p className="text-4xl font-bold text-white">49</p>
            <div className="mt-4 flex items-center text-green-400 text-sm">
                <span className="mr-1">↑</span> 12% from last week
            </div>
         </div>
         <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg">
            <h3 className="text-slate-400 text-sm font-medium mb-2">Study Streak</h3>
            <p className="text-4xl font-bold text-indigo-400">3 Days</p>
            <div className="mt-4 flex items-center text-slate-400 text-sm">
                Keep it up!
            </div>
         </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-lg flex-1 min-h-[300px]">
         <h3 className="text-lg font-bold text-white mb-6">Subject Mastery</h3>
         <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={data}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{fill: '#334155'}}
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px' }}
                  />
                  <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.score > 80 ? '#4ade80' : entry.score > 60 ? '#6366f1' : '#f43f5e'} />
                    ))}
                  </Bar>
               </BarChart>
            </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;