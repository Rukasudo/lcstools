
import React from 'react';
import { ChevronRight, Search, Zap, Boxes, Star } from 'lucide-react';
import { tools, getIcon } from '../constants';
import { Category, Tool } from '../types';

interface HomeProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  onSelectTool: (id: string) => void;
  showOnlyFavorites?: boolean;
  favorites?: string[];
}

const CATEGORIES: { id: Category; name: string }[] = [
  { id: 'texto', name: 'Texto' },
  { id: 'medidas', name: 'Medidas' },
  { id: 'moedas', name: 'Moedas' },
  { id: 'datas', name: 'Datas' },
  { id: 'extras', name: 'Utilidades' },
];

export const Home: React.FC<HomeProps> = ({ 
  searchTerm, 
  setSearchTerm, 
  onSelectTool, 
  showOnlyFavorites = false,
  favorites = []
}) => {
  const filteredTools = tools.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFavorite = showOnlyFavorites ? favorites.includes(t.id) : true;
    return matchesSearch && matchesFavorite;
  });

  return (
    <div className="space-y-12">
      {!showOnlyFavorites ? (
        <section className="text-center space-y-8 max-w-4xl mx-auto py-16 relative overflow-visible">
          {/* Background glows - refined */}
          <div className="absolute top-0 left-1/4 -translate-x-1/2 w-72 h-72 bg-indigo-500/10 blur-[100px] rounded-full -z-10 animate-pulse"></div>
          <div className="absolute top-1/2 left-3/4 -translate-x-1/2 w-64 h-64 bg-violet-600/5 blur-[120px] rounded-full -z-10"></div>
          
          {/* Brand Tagline */}
          <div className="flex items-center justify-center gap-2 mb-2 animate-in fade-in slide-in-from-top-4 duration-1000">
            <div className="bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full flex items-center gap-2">
              <Boxes size={14} className="text-indigo-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-300">LCSTools</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tighter text-white drop-shadow-2xl">
            Suas ferramentas
            <br className="hidden md:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400">
              Favoritas Online
            </span>
          </h1>

          <div className="relative mt-16 group max-w-2xl mx-auto px-4">
            <div className="relative flex items-center transition-all duration-300 transform group-focus-within:scale-[1.02]">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-violet-600/20 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-1000"></div>
              
              <div className="relative flex w-full items-center bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl">
                <div className="flex items-center justify-center pl-6 text-indigo-400">
                  <div className="p-2 bg-indigo-500/10 rounded-lg group-focus-within:bg-indigo-500/20 transition-colors">
                    <Search size={22} className="group-focus-within:scale-110 transition-transform" />
                  </div>
                </div>
                
                <input 
                  type="text" 
                  placeholder="Qual ferramenta você precisa?"
                  className="w-full bg-transparent py-6 px-4 focus:outline-none text-slate-100 placeholder:text-slate-500 text-xl font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="py-8 space-y-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-500/10 rounded-2xl text-yellow-500 border border-yellow-500/20">
              <Star size={32} className="fill-yellow-500" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-white tracking-tight">Meus Favoritos</h1>
              <p className="text-slate-400 font-medium">Suas ferramentas mais utilizadas em um só lugar.</p>
            </div>
          </div>
        </section>
      )}

      <section id="ferramentas" className="space-y-20 pb-20">
        {CATEGORIES.map(cat => {
          const catTools = filteredTools.filter(t => t.category === cat.id);
          if (catTools.length === 0) return null;

          return (
            <div key={cat.id} className="space-y-10">
              <div className="flex items-center gap-6">
                <h2 className="text-2xl font-black text-white flex items-center gap-4">
                  <div className="w-2 h-10 bg-gradient-to-b from-indigo-500 to-transparent rounded-full"></div>
                  {cat.name}
                </h2>
                <div className="h-px flex-grow bg-gradient-to-r from-slate-800 to-transparent"></div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {catTools.map(tool => (
                  <button 
                    key={tool.id}
                    onClick={() => onSelectTool(tool.id)}
                    className="tool-card group flex items-start gap-5 p-7 bg-slate-900/40 border border-slate-800/60 rounded-[2rem] hover:border-indigo-500/40 hover:bg-slate-900/90 hover:shadow-[0_0_50px_-15px_rgba(79,70,229,0.4)] transition-all duration-300 text-left backdrop-blur-sm relative"
                  >
                    {favorites.includes(tool.id) && (
                      <div className="absolute top-5 right-5 text-yellow-500 animate-pulse">
                        <Star size={16} className="fill-yellow-500" />
                      </div>
                    )}
                    <div className="p-4 bg-slate-800/80 text-indigo-400 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-xl group-hover:rotate-6 border border-slate-700/50 group-hover:border-indigo-400">
                      {getIcon(tool.icon, "size-8")}
                    </div>
                    <div className="space-y-2 flex-grow">
                      <h3 className="font-bold text-slate-100 text-lg group-hover:text-indigo-300 transition-colors tracking-tight">{tool.name}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 font-medium group-hover:text-slate-300 transition-colors">{tool.description}</p>
                    </div>
                    <div className="self-center p-2 rounded-full text-slate-700 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-all">
                      <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        {filteredTools.length === 0 && (
          <div className="text-center py-32 bg-slate-900/30 rounded-[3rem] border-2 border-dashed border-slate-800/50 backdrop-blur-sm">
            <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
              {showOnlyFavorites ? <Star size={40} className="text-slate-600" /> : <Search size={40} className="text-slate-600" />}
            </div>
            <p className="text-slate-200 font-bold text-xl mb-2">
              {showOnlyFavorites ? 'Nenhum favorito ainda!' : 'Nada por aqui!'}
            </p>
            <p className="text-slate-500 max-w-xs mx-auto mb-8">
              {showOnlyFavorites 
                ? 'Marque suas ferramentas preferidas com uma estrela para que elas apareçam aqui.'
                : 'Não encontramos nenhuma ferramenta correspondente à sua busca.'}
            </p>
            {showOnlyFavorites ? (
              <button 
                onClick={() => window.location.hash = "#ferramentas"}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                Explorar ferramentas
              </button>
            ) : (
              <button 
                onClick={() => setSearchTerm('')}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                Limpar busca
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};