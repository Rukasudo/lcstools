
import React, { useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';

const CURRENCIES = [
  { code: 'BRL', name: 'Real Brasileiro', symbol: 'R$', rate: 1 },
  { code: 'USD', name: 'Dólar Americano', symbol: '$', rate: 5.65 },
  { code: 'EUR', name: 'Euro', symbol: '€', rate: 6.20 },
  { code: 'GBP', name: 'Libra Esterlina', symbol: '£', rate: 7.35 },
  { code: 'ARS', name: 'Peso Argentino', symbol: '$', rate: 0.0058 },
  { code: 'BTC', name: 'Bitcoin', symbol: '₿', rate: 365000 },
];

export const CurrencyTool: React.FC = () => {
  const [amount, setAmount] = useState('100');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('BRL');

  const fromRate = CURRENCIES.find(c => c.code === from)?.rate || 1;
  const toRate = CURRENCIES.find(c => c.code === to)?.rate || 1;
  const result = (parseFloat(amount) * fromRate) / toRate;

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
        <div className="space-y-2">
          <label className="text-sm font-medium">Valor:</label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-xl font-bold"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">De:</label>
          <select 
            value={from} 
            onChange={(e) => setFrom(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.code} - {c.name}</option>)}
          </select>
        </div>

        <div className="flex justify-center md:hidden lg:hidden py-2">
          <button onClick={handleSwap} className="p-3 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors">
            <ArrowRightLeft size={20} className="rotate-90" />
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Para:</label>
          <select 
            value={to} 
            onChange={(e) => setTo(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.code} - {c.name}</option>)}
          </select>
        </div>
      </div>

      <div className="p-8 bg-indigo-600 text-white rounded-3xl text-center space-y-2 shadow-xl shadow-indigo-600/20">
        <p className="text-indigo-200 text-sm">Resultado estimado:</p>
        <h2 className="text-4xl md:text-5xl font-black">
          {to} {result.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
        <p className="text-indigo-200/60 text-xs">Valores baseados em taxas de câmbio simuladas para fins demonstrativos.</p>
      </div>
    </div>
  );
};
