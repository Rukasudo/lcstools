
import React, { useState } from 'react';
import { Send, Sparkles, Loader2, Info } from 'lucide-react';
import { askSmartConverter } from '../../services/geminiService';

export const AIAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    setLoading(true);
    setResponse(null);
    try {
      const result = await askSmartConverter(query);
      setResponse(result);
    } catch (err) {
      setResponse("Erro ao conectar com o servidor de IA.");
    } finally {
      setLoading(false);
    }
  };

  const examples = [
    '50 pés em metros', 
    'Quanto vale 1 BTC hoje?', 
    '10 milhas em km', 
    '200ml em colheres de sopa'
  ];

  return (
    <div className="space-y-6 w-full">
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 p-6 md:p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-500">
          <Sparkles size={80} />
        </div>
        
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
              <Sparkles className="text-yellow-300" size={20} />
            </div>
            <h2 className="text-xl font-black tracking-tight">IA Conversora</h2>
          </div>
          
          <p className="text-indigo-100 text-sm md:text-base max-w-lg">
            Peça conversões complexas ou curiosidades matemáticas. Nossa IA resolve para você instantaneamente.
          </p>
          
          <form onSubmit={handleSubmit} className="relative mt-6">
            <input 
              type="text" 
              placeholder="Ex: '32000 dólares em reais' ou 'Quanto é 20 graus celsius em fahrenheit?'"
              className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl py-4 pl-5 pr-14 focus:ring-4 focus:ring-white/10 outline-none text-white placeholder:text-white/50 transition-all"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button 
              type="submit"
              disabled={loading || !query.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-white text-indigo-700 rounded-xl hover:bg-indigo-50 transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
            </button>
          </form>
        </div>
      </div>

      {response && (
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-indigo-600/20 text-indigo-400 rounded-xl mt-1">
              <Sparkles size={18} />
            </div>
            <div className="space-y-2 flex-grow">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Resposta da IA</p>
              </div>
              <div className="text-slate-100 leading-relaxed font-medium">
                {response}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2 justify-center">
        {examples.map((q) => (
          <button 
            key={q}
            onClick={() => setQuery(q)}
            className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-full hover:border-indigo-500/50 hover:bg-slate-800 transition-all text-slate-400 text-xs font-medium hover:text-indigo-400"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
};
