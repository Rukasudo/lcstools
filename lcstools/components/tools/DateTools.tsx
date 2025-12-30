
import React, { useState } from 'react';
import { Calendar as CalendarIcon, ArrowRight } from 'lucide-react';

export const DateTools: React.FC = () => {
  const [date1, setDate1] = useState(new Date().toISOString().split('T')[0]);
  const [date2, setDate2] = useState(new Date().toISOString().split('T')[0]);

  const diffInDays = () => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Data Inicial:</label>
            <input 
              type="date" 
              value={date1} 
              onChange={(e) => setDate1(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Data Final:</label>
            <input 
              type="date" 
              value={date2} 
              onChange={(e) => setDate2(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 text-center space-y-4">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-2">
            <CalendarIcon size={32} />
          </div>
          <p className="text-slate-500 dark:text-slate-400">Diferença entre as datas:</p>
          <div className="space-y-1">
            <h2 className="text-5xl font-black text-slate-900 dark:text-white">{diffInDays()}</h2>
            <p className="text-xl font-bold text-slate-500">Dias</p>
          </div>
          <div className="text-sm text-slate-400">
            Aproximadamente {(diffInDays() / 30).toFixed(1)} meses
          </div>
        </div>
      </div>
    </div>
  );
};
