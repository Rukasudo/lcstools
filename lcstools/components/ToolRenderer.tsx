
import React from 'react';
import { ArrowLeft, Star, Boxes } from 'lucide-react';
import { Tool } from '../types';
import { getIcon } from '../constants';

// Tools components
import { TextTools } from './tools/TextTools';
import { MathTools } from './tools/MathTools';
import { DateTools } from './tools/DateTools';
import { PomodoroTimer } from './tools/TimerTools';
import { RaffleTool } from './tools/RaffleTool';
import { WheelTool } from './tools/WheelTool';
import { BinaryTranslator } from './tools/BinaryTranslator';
import { DrawingTool } from './tools/DrawingTool';

interface ToolRendererProps {
  tool: Tool;
  onBack: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export const ToolRenderer: React.FC<ToolRendererProps> = ({ 
  tool, 
  onBack, 
  isFavorite = false, 
  onToggleFavorite 
}) => {
  const renderToolBody = () => {
    if (tool.id === 'pomodoro') return <PomodoroTimer />;
    if (tool.id === 'raffle-picker') return <RaffleTool />;
    if (tool.id === 'wheel-spinner') return <WheelTool />;
    if (tool.id === 'binary-translator') return <BinaryTranslator />;
    if (tool.id === 'drawing-pad') return <DrawingTool />;
    
    switch (tool.category) {
      case 'texto': return <TextTools toolId={tool.id} />;
      case 'medidas': return <MathTools toolId={tool.id} />;
      case 'datas': return <DateTools />;
      case 'extras': return <MathTools toolId={tool.id} />;
      default: return <div className="p-12 text-center text-slate-500">Em desenvolvimento...</div>;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-indigo-400 transition-colors group uppercase tracking-widest text-[10px]"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Voltar para ferramentas
        </button>

        <div className="flex gap-2">
          <button 
            onClick={onToggleFavorite}
            className={`p-2.5 rounded-xl border transition-all ${
              isFavorite 
                ? 'bg-yellow-500/10 border-yellow-500/50 text-yellow-500' 
                : 'border-slate-800 bg-slate-900 text-slate-500 hover:text-yellow-500 hover:border-slate-700'
            }`} 
            title={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          >
            <Star size={18} className={isFavorite ? "fill-yellow-500" : ""} />
          </button>
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-sm">
        <div className="p-6 md:p-8 border-b border-slate-800/60 bg-slate-900/50 flex items-center gap-5">
          <div className="p-4 bg-gradient-to-br from-indigo-600 to-violet-700 text-white rounded-2xl shadow-xl shadow-indigo-600/20 border border-indigo-400/30">
            {getIcon(tool.icon, "size-8")}
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight">{tool.name}</h1>
            <p className="text-slate-400 text-sm mt-1 font-medium">{tool.description}</p>
          </div>
        </div>
        <div className="p-6 md:p-10">
          {renderToolBody()}
        </div>
      </div>
    </div>
  );
};
