
import React from 'react';
import { Boxes, ShieldCheck, Zap, Layout as LayoutIcon, Globe, Code2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 space-y-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="flex justify-center mb-8">
          <div className="bg-gradient-to-br from-indigo-500 to-violet-600 p-5 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-500/20 rotate-3">
            <Boxes size={48} />
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
          Sobre a <span className="text-indigo-400">LCSTools</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
          Nascida da necessidade de ferramentas rápidas, limpas e sem distrações para o cotidiano digital.
        </p>
      </section>

      {/* Brand & Mission Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] space-y-4">
          <div className="p-3 bg-indigo-500/10 w-fit rounded-2xl text-indigo-400">
            <Zap size={28} />
          </div>
          <h2 className="text-2xl font-black text-white">Nossa Missão</h2>
          <p className="text-slate-400 leading-relaxed font-medium">
            Proporcionar uma experiência de utilitários online que prioriza a velocidade e a organização. A LCSTools foi projetada para ser seu hub definitivo de ferramentas essenciais, entregando soluções práticas de forma instantânea e totalmente gratuita.
          </p>
        </div>

        <div className="p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] space-y-4">
          <div className="p-3 bg-violet-500/10 w-fit rounded-2xl text-violet-400">
            <ShieldCheck size={28} />
          </div>
          <h2 className="text-2xl font-black text-white">Privacidade & Segurança</h2>
          <p className="text-slate-400 leading-relaxed font-medium">
            Acreditamos que seus dados são seus. A maioria das nossas conversões e processamentos ocorre localmente no seu navegador, garantindo rapidez e privacidade máxima para seus textos e cálculos.
          </p>
        </div>
      </div>

      {/* The Brand Section */}
      <section className="bg-gradient-to-br from-slate-900 to-indigo-950 border border-indigo-500/20 rounded-[3rem] p-10 md:p-16 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full"></div>
        <div className="relative z-10 flex flex-col items-center text-center space-y-8">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black uppercase tracking-[0.4em] text-indigo-400">Orgulhosamente por</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            SmartLCS™
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto text-lg leading-relaxed font-medium">
            A SmartLCS™ é uma marca dedicada ao desenvolvimento de soluções digitais minimalistas e inteligentes. Nosso foco é transformar complexidade em simplicidade através de um design impecável e código eficiente.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-4 text-slate-500">
            <div className="flex items-center gap-2">
              <Code2 size={18} />
              <span className="text-sm font-bold">Código Limpo</span>
            </div>
            <div className="flex items-center gap-2">
              <LayoutIcon size={18} />
              <span className="text-sm font-bold">UI/UX Premium</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe size={18} />
              <span className="text-sm font-bold">Acessível</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Footer-ish */}
      <div className="text-center text-slate-500 text-sm font-medium">
        <p>Versão 2.5.0 - Sempre em evolução</p>
      </div>
    </div>
  );
};
