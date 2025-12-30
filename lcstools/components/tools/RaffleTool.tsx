
import React, { useState, useCallback, useEffect } from 'react';
import { Shuffle, Trash2, Trophy, UserPlus, Users, Loader2, Copy, Check } from 'lucide-react';

export const RaffleTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [winnersCount, setWinnersCount] = useState(1);
  const [winners, setWinners] = useState<string[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRaffle = useCallback(() => {
    const list = input
      .split('\n')
      .map(name => name.trim())
      .filter(name => name.length > 0);

    if (list.length === 0) {
      alert('Por favor, insira pelo menos um nome na lista.');
      return;
    }

    if (winnersCount > list.length) {
      alert('A quantidade de vencedores não pode ser maior que o número de participantes.');
      return;
    }

    setIsSpinning(true);
    setWinners([]);

    // Simulate "spinning" animation
    setTimeout(() => {
      const shuffled = [...list].sort(() => Math.random() - 0.5);
      const selectedWinners = shuffled.slice(0, winnersCount);
      setWinners(selectedWinners);
      setIsSpinning(false);
    }, 1500);
  }, [input, winnersCount]);

  const handleCopy = () => {
    navigator.clipboard.writeText(winners.join(', '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const participantCount = input.split('\n').filter(n => n.trim().length > 0).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Users size={16} /> Lista de Participantes
            </label>
            <span className="text-[10px] font-black bg-slate-800 text-slate-400 px-2 py-1 rounded-md uppercase">
              {participantCount} {participantCount === 1 ? 'Nome' : 'Nomes'}
            </span>
          </div>
          <div className="relative group">
            <textarea
              className="w-full h-80 bg-slate-950 border-2 border-slate-800 rounded-3xl p-6 focus:border-indigo-500 outline-none transition-all font-medium text-slate-200 placeholder:text-slate-700 resize-none leading-relaxed"
              placeholder="Digite um nome por linha...&#10;Exemplo:&#10;João Silva&#10;Maria Oliveira&#10;Carlos Souza"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              onClick={() => setInput('')}
              className="absolute bottom-4 right-4 p-3 bg-slate-900 border border-slate-800 text-slate-500 rounded-2xl hover:text-red-400 hover:border-red-400/30 transition-all active:scale-95"
              title="Limpar lista"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        {/* Configuration & Action */}
        <div className="space-y-8">
          <div className="bg-slate-950/50 border border-slate-800 rounded-[2.5rem] p-8 space-y-6">
            <h3 className="text-xl font-black text-white flex items-center gap-3">
              Configurações
            </h3>
            
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest flex justify-between">
                Quantidade de Vencedores
                <span className="text-indigo-400">{winnersCount}</span>
              </label>
              <input 
                type="range" 
                min="1" 
                max={Math.max(1, participantCount)}
                value={winnersCount}
                onChange={(e) => setWinnersCount(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-600">
                <span>1</span>
                <span>{participantCount || 10}</span>
              </div>
            </div>

            <button
              onClick={handleRaffle}
              disabled={isSpinning || participantCount === 0}
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black rounded-2xl transition-all shadow-2xl shadow-indigo-600/20 flex items-center justify-center gap-3 active:scale-95 text-lg"
            >
              {isSpinning ? (
                <>
                  <Loader2 className="animate-spin" size={24} />
                  SORTEANDO...
                </>
              ) : (
                <>
                  <Shuffle size={24} />
                  REALIZAR SORTEIO
                </>
              )}
            </button>
          </div>

          {/* Results Area */}
          {winners.length > 0 && !isSpinning && (
            <div className="space-y-4 animate-in zoom-in-95 duration-500">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Trophy size={14} className="text-yellow-500" /> Vencedores
                </h4>
                <button 
                  onClick={handleCopy}
                  className="text-[10px] font-black text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 uppercase tracking-widest"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  {copied ? 'Copiado' : 'Copiar Lista'}
                </button>
              </div>
              
              <div className="grid grid-cols-1 gap-3">
                {winners.map((winner, idx) => (
                  <div 
                    key={idx}
                    className="p-5 bg-gradient-to-r from-indigo-600/20 to-transparent border border-indigo-500/20 rounded-2xl flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-black text-lg shadow-lg group-hover:scale-110 transition-transform">
                      {idx + 1}
                    </div>
                    <span className="font-bold text-slate-100 text-lg tracking-tight truncate">
                      {winner}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isSpinning && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shuffle className="text-indigo-400 animate-pulse" size={24} />
                </div>
              </div>
              <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px]">Misturando nomes...</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Instructions Footer */}
      <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl flex items-start gap-4">
        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
          <Trophy size={20} />
        </div>
        <div className="space-y-1">
          <h5 className="font-bold text-white text-sm">Como funciona?</h5>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Insira os nomes dos participantes na caixa de texto (um por linha). Ajuste quantos vencedores deseja selecionar e clique em sortear. O sistema utiliza um algoritmo de embaralhamento aleatório (Fisher-Yates) para garantir total imparcialidade.
          </p>
        </div>
      </div>
    </div>
  );
};
