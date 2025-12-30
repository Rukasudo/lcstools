
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain, SkipForward, Settings2, X, Check } from 'lucide-react';

type PomodoroMode = 'foco' | 'curto' | 'longo';

interface ModeConfig {
  label: string;
  minutes: number;
  color: string;
  bgColor: string;
  accentColor: string;
}

const DEFAULT_CONFIG: Record<PomodoroMode, ModeConfig> = {
  foco: { label: 'Foco', minutes: 25, color: 'text-indigo-400', bgColor: 'bg-indigo-600', accentColor: 'indigo' },
  curto: { label: 'Pausa Curta', minutes: 5, color: 'text-emerald-400', bgColor: 'bg-emerald-600', accentColor: 'emerald' },
  longo: { label: 'Pausa Longa', minutes: 15, color: 'text-fuchsia-400', bgColor: 'bg-fuchsia-600', accentColor: 'fuchsia' },
};

export const PomodoroTimer: React.FC = () => {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [mode, setMode] = useState<PomodoroMode>('foco');
  const [timeLeft, setTimeLeft] = useState(config.foco.minutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const initialTime = config[mode].minutes * 60;
  const progress = ((initialTime - timeLeft) / initialTime) * 100;

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audioRef.current.volume = 0.4;
  }, []);

  const handleComplete = useCallback(() => {
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
    
    audioRef.current?.play().catch(() => {});

    if (mode === 'foco') {
      const newSessions = sessions + 1;
      setSessions(newSessions);
      changeMode(newSessions % 4 === 0 ? 'longo' : 'curto');
    } else {
      changeMode('foco');
    }
  }, [mode, sessions]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isActive, timeLeft, handleComplete]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !showSettings) {
        e.preventDefault();
        setIsActive(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSettings]);

  const changeMode = (newMode: PomodoroMode) => {
    setMode(newMode);
    setTimeLeft(config[newMode].minutes * 60);
    setIsActive(false);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(config[mode].minutes * 60);
  };

  const skipSession = () => {
    if (confirm('Deseja pular para o próximo ciclo?')) {
      handleComplete();
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const updateConfig = (m: PomodoroMode, mins: number) => {
    const newMins = isNaN(mins) ? 1 : Math.max(1, Math.min(120, mins));
    const newConfig = { ...config, [m]: { ...config[m], minutes: newMins } };
    setConfig(newConfig);
    if (mode === m) setTimeLeft(newMins * 60);
  };

  return (
    <div className="flex flex-col items-center space-y-8 max-w-lg mx-auto">
      {/* Mode Selector */}
      <div className="flex p-1.5 bg-slate-950/80 backdrop-blur-md rounded-2xl border border-slate-800 w-full justify-between">
        {(Object.keys(config) as PomodoroMode[]).map((m) => (
          <button
            key={m}
            onClick={() => changeMode(m)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
              mode === m 
                ? `${config[m].bgColor} text-white shadow-lg scale-[1.02]` 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {config[m].label}
          </button>
        ))}
      </div>

      {/* Main Display Container */}
      <div className="relative group w-full aspect-square max-w-[320px] flex items-center justify-center">
        {/* Animated Background Glow */}
        <div className={`absolute inset-0 rounded-full blur-[60px] opacity-20 transition-colors duration-1000 ${
          mode === 'foco' ? 'bg-indigo-500' : mode === 'curto' ? 'bg-emerald-500' : 'bg-fuchsia-500'
        }`} />

        <svg className="w-full h-full -rotate-90 relative z-10">
          <circle
            cx="50%"
            cy="50%"
            r="46%"
            className="stroke-slate-900/50 fill-transparent"
            strokeWidth="6"
          />
          <circle
            cx="50%"
            cy="50%"
            r="46%"
            className={`fill-transparent transition-all duration-1000 ease-linear ${
              mode === 'foco' ? 'stroke-indigo-500' : mode === 'curto' ? 'stroke-emerald-500' : 'stroke-fuchsia-500'
            }`}
            strokeWidth="8"
            strokeDasharray="289%"
            strokeDashoffset={`${289 - (progress * 2.89)}%`}
            strokeLinecap="round"
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-1 z-20">
          <div className="text-7xl md:text-8xl font-black font-mono text-white tracking-tighter drop-shadow-xl">
            {formatTime(timeLeft)}
          </div>
          <div className={`text-[10px] font-black uppercase tracking-[0.4em] ${config[mode].color} animate-pulse`}>
            {isActive ? 'Em foco' : 'Pausado'}
          </div>
        </div>
      </div>

      {/* Main Controls */}
      <div className="flex items-center gap-4 w-full justify-center">
        <button 
          onClick={() => setShowSettings(true)}
          className="p-4 bg-slate-900 border border-slate-800 text-slate-500 rounded-2xl hover:text-white hover:border-slate-700 transition-all active:scale-90"
          title="Configurações"
        >
          <Settings2 size={22} />
        </button>

        <button 
          onClick={() => setIsActive(!isActive)}
          className={`h-20 flex-1 flex items-center justify-center rounded-[2rem] shadow-2xl transition-all duration-300 active:scale-95 border-b-4 ${
            isActive 
              ? 'bg-slate-900 text-white border-slate-800 active:border-b-0 translate-y-1' 
              : `${config[mode].bgColor} text-white hover:opacity-90 border-black/20 shadow-${mode}-600/20`
          }`}
        >
          {isActive ? <Pause size={32} fill="white" /> : <Play size={32} fill="white" className="ml-1" />}
          <span className="ml-3 font-black uppercase tracking-widest text-sm">
            {isActive ? 'Pausar' : 'Iniciar'}
          </span>
        </button>

        <button 
          onClick={skipSession}
          className="p-4 bg-slate-900 border border-slate-800 text-slate-500 rounded-2xl hover:text-white hover:border-slate-700 transition-all active:scale-90"
          title="Pular Ciclo"
        >
          <SkipForward size={22} />
        </button>
      </div>

      {/* Footer Info */}
      <div className="flex gap-4 w-full">
        <div className="flex-1 bg-slate-900/40 p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
          <div className={`p-2 bg-${config[mode].accentColor}-500/10 ${config[mode].color} rounded-lg`}>
            <Brain size={18} />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">Sessão</p>
            <p className="font-bold text-white text-sm">#{sessions + 1}</p>
          </div>
        </div>
        <button 
          onClick={resetTimer}
          className="flex-1 bg-slate-900/40 p-4 rounded-2xl border border-slate-800 flex items-center gap-3 hover:bg-slate-800 transition-colors group"
        >
          <div className="p-2 bg-slate-800 text-slate-400 rounded-lg group-hover:rotate-180 transition-transform duration-500">
            <RotateCcw size={18} />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">Resetar</p>
            <p className="font-bold text-white text-sm">Reiniciar</p>
          </div>
        </button>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-800 w-full max-sm rounded-[2.5rem] overflow-hidden shadow-2xl">
            <div className="p-8 space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-white flex items-center gap-3">
                  <Settings2 size={20} className="text-indigo-400" />
                  Configurações
                </h3>
                <button onClick={() => setShowSettings(false)} className="p-2 text-slate-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                {(Object.keys(config) as PomodoroMode[]).map((m) => (
                  <div key={m} className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-slate-500">
                      <span>{config[m].label} (min)</span>
                      <input 
                        type="number" 
                        min="1" 
                        max="120"
                        value={config[m].minutes}
                        onChange={(e) => updateConfig(m, parseInt(e.target.value))}
                        className="w-16 bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 text-white text-right focus:border-indigo-500 outline-none font-mono"
                      />
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="60" 
                      value={config[m].minutes}
                      onChange={(e) => updateConfig(m, parseInt(e.target.value))}
                      className={`w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-${config[m].accentColor}-500`}
                    />
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setShowSettings(false)}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/20"
              >
                <Check size={20} /> Salvar e Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
