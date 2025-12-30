
import React from 'react';
import { Boxes, Heart, Github } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onHome: () => void;
  onFavorites: () => void;
  onAbout: () => void;
  onCategory: (cat: string) => void;
  currentView: 'home' | 'favorites' | 'tool' | 'about';
}

export const Layout: React.FC<LayoutProps> = ({ children, onHome, onFavorites, onAbout, currentView }) => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-indigo-500/30 selection:text-indigo-200 bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 bg-slate-900/80 border-b border-slate-800 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={onHome}
          >
            <div className="bg-gradient-to-br from-indigo-500 to-violet-600 p-2 rounded-xl text-white group-hover:rotate-12 group-hover:scale-110 transition-all shadow-lg shadow-indigo-500/20">
              <Boxes size={22} />
            </div>
            <span className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-violet-400">
              LCSTools
            </span>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-400">
              <button 
                onClick={onHome} 
                className={`transition-colors uppercase tracking-widest text-[11px] ${currentView === 'home' ? 'text-indigo-400' : 'hover:text-indigo-400'}`}
              >
                Início
              </button>
              <button 
                onClick={onFavorites} 
                className={`transition-colors uppercase tracking-widest text-[11px] ${currentView === 'favorites' ? 'text-yellow-500' : 'hover:text-yellow-500'}`}
              >
                Favoritos
              </button>
              <button 
                onClick={onAbout} 
                className={`transition-colors uppercase tracking-widest text-[11px] ${currentView === 'about' ? 'text-indigo-400' : 'hover:text-indigo-400'}`}
              >
                Sobre
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-12 mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-3">
            <div className="bg-slate-800 p-1.5 rounded-lg">
              <Boxes className="text-indigo-500" size={18} />
            </div>
            <span className="font-black text-white tracking-tight">LCSTools</span>
          </div>
          
          <div className="flex flex-col items-center gap-1.5 text-sm text-slate-500 font-medium">
            <div className="flex items-center gap-1.5">
              <span>Feito com</span>
              <Heart size={14} className="text-red-500 fill-red-500" />
              <span>por</span>
              <span className="font-bold text-indigo-400">SmartLCS™</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-slate-600 font-bold">
              <Github size={12} className="text-slate-600" />
              <span>rukasudo</span>
            </div>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
