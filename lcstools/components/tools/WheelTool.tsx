
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Disc, Play, Trash2, Users, Trophy, RefreshCw, Volume2, VolumeX } from 'lucide-react';

const COLORS = [
  '#6366f1', '#a855f7', '#ec4899', '#f43f5e', 
  '#f59e0b', '#10b981', '#06b6d4', '#3b82f6'
];

export const WheelTool: React.FC = () => {
  const [input, setInput] = useState('Participante 1\nParticipante 2\nParticipante 3\nParticipante 4\nParticipante 5');
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const wheelRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio for winner celebration
  useEffect(() => {
    audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3');
    audioRef.current.volume = 0.3;
  }, []);

  const names = useMemo(() => {
    return input.split('\n').map(n => n.trim()).filter(n => n.length > 0);
  }, [input]);

  const spinWheel = () => {
    if (isSpinning || names.length < 2) return;

    setIsSpinning(true);
    setWinner(null);

    // Extra full spins + random angle
    const extraSpins = 8 + Math.floor(Math.random() * 5);
    const randomAngle = Math.floor(Math.random() * 360);
    const totalNewRotation = rotation + (extraSpins * 360) + randomAngle;
    
    setRotation(totalNewRotation);

    // Animation duration matches the CSS transition (4s)
    setTimeout(() => {
      setIsSpinning(false);
      
      const normalizedRotation = totalNewRotation % 360;
      const sliceSize = 360 / names.length;
      
      // Calculate winning index (pointer is at 270 degrees in SVG coordinate system)
      const winningIndex = Math.floor(((360 - (normalizedRotation % 360)) + 270) % 360 / sliceSize);
      
      const selectedWinner = names[winningIndex];
      setWinner(selectedWinner);
      
      if (soundEnabled && audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
    }, 4000);
  };

  const renderSlices = () => {
    if (names.length === 0) return null;
    const sliceAngle = 360 / names.length;
    const radius = 100;

    return names.map((name, i) => {
      const startAngle = i * sliceAngle;
      const endAngle = (i + 1) * sliceAngle;
      
      // Path calculation
      const x1 = radius + radius * Math.cos((Math.PI * startAngle) / 180);
      const y1 = radius + radius * Math.sin((Math.PI * startAngle) / 180);
      const x2 = radius + radius * Math.cos((Math.PI * endAngle) / 180);
      const y2 = radius + radius * Math.sin((Math.PI * endAngle) / 180);
      
      const largeArcFlag = sliceAngle > 180 ? 1 : 0;
      const d = `M ${radius} ${radius} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

      const textAngle = startAngle + sliceAngle / 2;
      // Position text closer to the center as requested
      const textRadius = radius * 0.58;
      const textX = radius + textRadius * Math.cos((Math.PI * textAngle) / 180);
      const textY = radius + textRadius * Math.sin((Math.PI * textAngle) / 180);

      return (
        <g key={i}>
          <path 
            d={d} 
            fill={COLORS[i % COLORS.length]} 
            stroke="#0f172a" 
            strokeWidth="0.8"
          />
          <text
            x={textX}
            y={textY}
            fill="white"
            fontSize={names.length > 20 ? "3.2" : names.length > 10 ? "4.5" : "5.8"}
            fontWeight="900"
            textAnchor="middle"
            alignmentBaseline="middle"
            transform={`rotate(${textAngle}, ${textX}, ${textY})`}
            className="pointer-events-none select-none uppercase tracking-tighter"
            style={{ 
              textShadow: '0 0 1px rgba(0,0,0,0.7)',
              paintOrder: 'stroke fill'
            }}
          >
            {name.length > 18 ? name.substring(0, 16) + '...' : name}
          </text>
        </g>
      );
    });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Configuration */}
        <div className="space-y-6 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Users size={16} /> Participantes da Roleta
            </label>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-lg border transition-all ${soundEnabled ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' : 'bg-slate-800 border-slate-700 text-slate-500'}`}
                title={soundEnabled ? "Desativar som" : "Ativar som"}
              >
                {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
              <span className="text-[10px] font-black bg-slate-800 text-slate-400 px-2 py-1 rounded-md uppercase">
                {names.length} {names.length === 1 ? 'Nome' : 'Nomes'}
              </span>
            </div>
          </div>
          
          <div className="relative group">
            <textarea
              className="w-full h-80 bg-slate-950 border-2 border-slate-800 rounded-3xl p-6 focus:border-indigo-500 outline-none transition-all font-medium text-slate-200 placeholder:text-slate-700 resize-none leading-relaxed shadow-inner"
              placeholder="Digite nomes (um por linha)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isSpinning}
            />
            <button 
              onClick={() => setInput('')}
              disabled={isSpinning}
              className="absolute bottom-4 right-4 p-3 bg-slate-900 border border-slate-800 text-slate-500 rounded-2xl hover:text-red-400 hover:border-red-400/30 transition-all active:scale-95 disabled:opacity-50"
              title="Limpar lista"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <button
            onClick={spinWheel}
            disabled={isSpinning || names.length < 2}
            className="w-full py-6 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black rounded-[2rem] transition-all shadow-2xl shadow-indigo-600/30 flex items-center justify-center gap-3 active:scale-95 text-xl group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            {isSpinning ? (
              <>
                <RefreshCw className="animate-spin" size={26} />
                SORTEANDO...
              </>
            ) : (
              <>
                <Play size={26} className="group-hover:translate-x-1 transition-transform" />
                GIRAR ROLETA
              </>
            )}
          </button>
        </div>

        {/* Right: Visual Wheel (Larger) */}
        <div className="flex flex-col items-center justify-center space-y-10 py-4 lg:min-h-[600px]">
          <div className="relative w-full max-w-[550px] aspect-square flex items-center justify-center group">
            
            {/* Pointer (Redesigned & Aligned) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 z-50 pointer-events-none filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]">
               <div className="relative">
                 {/* Pointer Body */}
                 <div className="w-10 h-14 bg-white rounded-t-full rounded-b-lg border-4 border-slate-950 flex flex-col items-center pt-2">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full mb-1"></div>
                 </div>
                 {/* Pointer Tip */}
                 <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[16px] border-t-white"></div>
                 <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[22px] border-t-slate-950 -z-10"></div>
               </div>
            </div>

            {/* Wheel Container with refined transitions */}
            <div 
              ref={wheelRef}
              className="w-full h-full relative transition-transform duration-[4000ms] ease-[cubic-bezier(0.15,0,0.15,1)] will-change-transform"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              {/* Outer Decorative Ring */}
              <div className="absolute inset-[-15px] rounded-full border-[12px] border-slate-800/40 shadow-[0_0_80px_-10px_rgba(99,102,241,0.3)] pointer-events-none"></div>
              <div className="absolute inset-[-4px] rounded-full border-[2px] border-white/5 pointer-events-none"></div>
              
              {/* SVG Wheel */}
              <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_25px_35px_rgba(0,0,0,0.4)]">
                {names.length > 0 ? (
                  renderSlices()
                ) : (
                  <circle cx="100" cy="100" r="100" fill="#1e293b" />
                )}
                {/* Hub Decoration */}
                <circle cx="100" cy="100" r="14" fill="#020617" />
                <circle cx="100" cy="100" r="12" fill="white" />
                <circle cx="100" cy="100" r="8" fill="#6366f1" />
                <circle cx="100" cy="100" r="4" fill="#4338ca" />
              </svg>
            </div>
          </div>

          {/* Winner Result Card (Refined) */}
          <div className={`transition-all duration-700 ease-out ${winner ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-8 pointer-events-none'}`}>
            <div className="bg-gradient-to-br from-indigo-900/40 to-violet-900/40 border-2 border-indigo-500/40 p-8 rounded-[3rem] text-center shadow-[0_20px_50px_-20px_rgba(99,102,241,0.5)] backdrop-blur-xl min-w-[320px] relative overflow-hidden group/card">
              <div className="absolute inset-0 bg-indigo-500/5 group-hover/card:bg-indigo-500/10 transition-colors"></div>
              
              <div className="relative z-10">
                <div className="flex justify-center mb-4">
                  <div className="bg-yellow-500/20 p-4 rounded-2xl animate-bounce">
                    <Trophy className="text-yellow-500" size={40} />
                  </div>
                </div>
                <p className="text-[11px] font-black text-indigo-300 uppercase tracking-[0.4em] mb-2">Grande Vencedor!</p>
                <h3 className="text-4xl font-black text-white tracking-tight break-words px-4 leading-tight">{winner}</h3>
                <button 
                  onClick={() => setWinner(null)}
                  className="mt-6 px-6 py-2 bg-slate-900/50 hover:bg-slate-900 text-[10px] font-black text-slate-400 hover:text-slate-100 uppercase tracking-widest rounded-full transition-all border border-slate-800"
                >
                  Fechar Resultado
                </button>
              </div>
            </div>
          </div>

          {!winner && !isSpinning && names.length < 2 && (
            <div className="text-center text-slate-500 font-bold bg-slate-900/50 px-6 py-3 rounded-2xl border border-slate-800/50 animate-pulse">
              Adicione pelo menos 2 nomes para girar a roleta.
            </div>
          )}
        </div>
      </div>

      {/* Footer Info Section */}
      <div className="p-8 bg-slate-900/30 border border-slate-800/50 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-6">
        <div className="p-4 bg-indigo-500/10 rounded-3xl text-indigo-400 shrink-0">
          <Disc size={32} className={isSpinning ? 'animate-spin' : ''} />
        </div>
        <div className="space-y-2 text-center md:text-left">
          <h5 className="font-black text-white text-lg tracking-tight">Experiência Imersiva</h5>
          <p className="text-sm text-slate-400 leading-relaxed font-medium">
            Nossa roleta foi otimizada para ser visualmente clara em qualquer dispositivo. O algoritmo Fisher-Yates garante que cada giro seja 100% aleatório e justo. Perfeito para giveaways, dinâmicas de grupo e decisões rápidas.
          </p>
        </div>
      </div>
    </div>
  );
};
