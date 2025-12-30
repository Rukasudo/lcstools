
import React, { useState, useCallback } from 'react';
import { RefreshCw, Calculator, Copy, Check, Delete, Equal, Minus, Plus, X, Divide, Dices, Shuffle } from 'lucide-react';

export const MathTools: React.FC<{ toolId: string }> = ({ toolId }) => {
  const [val, setVal] = useState<string>('1');
  const [copied, setCopied] = useState(false);

  // Calculator State
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [calcFormula, setCalcFormula] = useState('');

  // Random Number State
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(1);
  const [unique, setUnique] = useState(true);
  const [randomResults, setRandomResults] = useState<number[]>([]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateRandomNumbers = useCallback(() => {
    const results: number[] = [];
    const range = max - min + 1;

    if (unique && count > range) {
      alert(`Não é possível gerar ${count} números únicos em um intervalo de ${range} valores.`);
      return;
    }

    if (unique) {
      const pool = Array.from({ length: range }, (_, i) => min + i);
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        results.push(pool.splice(randomIndex, 1)[0]);
      }
    } else {
      for (let i = 0; i < count; i++) {
        results.push(Math.floor(Math.random() * range) + min);
      }
    }
    setRandomResults(results);
  }, [min, max, count, unique]);

  const renderRandomNumber = () => {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Mínimo</label>
            <input 
              type="number" 
              value={min} 
              onChange={(e) => setMin(parseInt(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:border-indigo-500 font-mono text-xl"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Máximo</label>
            <input 
              type="number" 
              value={max} 
              onChange={(e) => setMax(parseInt(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:border-indigo-500 font-mono text-xl"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Quantidade</label>
            <input 
              type="number" 
              min="1"
              max="100"
              value={count} 
              onChange={(e) => setCount(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
              className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:border-indigo-500 font-mono text-xl"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={unique}
                onChange={() => setUnique(!unique)}
              />
              <div className="w-12 h-6 bg-slate-800 rounded-full peer peer-checked:bg-indigo-600 transition-colors"></div>
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>
            </div>
            <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">Números não repetidos</span>
          </label>

          <button 
            onClick={generateRandomNumbers}
            className="flex-grow sm:flex-grow-0 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3 active:scale-95"
          >
            <Shuffle size={20} />
            SORTEAR
          </button>
        </div>

        {randomResults.length > 0 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Números Sorteados</h4>
              <button 
                onClick={() => handleCopy(randomResults.join(', '))}
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-2"
              >
                <Copy size={14} /> Copiar Todos
              </button>
            </div>
            <div className="flex flex-wrap gap-3 p-6 bg-slate-950/50 border border-slate-800 rounded-[2rem]">
              {randomResults.map((n, i) => (
                <div 
                  key={i} 
                  className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg animate-in zoom-in duration-300"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderLength = () => {
    const num = parseFloat(val) || 0;
    const units = [
      { name: 'Milímetros (mm)', val: num * 1000 },
      { name: 'Centímetros (cm)', val: num * 100 },
      { name: 'Metros (m)', val: num },
      { name: 'Quilômetros (km)', val: num / 1000 },
      { name: 'Polegadas (in)', val: num * 39.3701 },
      { name: 'Pés (ft)', val: num * 3.28084 },
    ];

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {units.map(u => (
          <div key={u.name} className="p-4 bg-slate-800/50 rounded-xl border border-slate-800 flex justify-between items-center group">
            <div className="space-y-1">
              <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">{u.name}</span>
              <p className="font-mono text-lg font-bold text-white">{u.val.toLocaleString('pt-BR', { maximumFractionDigits: 5 })}</p>
            </div>
            <button onClick={() => handleCopy(u.val.toString())} className="opacity-0 group-hover:opacity-100 p-2 text-indigo-400 hover:bg-slate-800 rounded-lg transition-all">
              <Copy size={16} />
            </button>
          </div>
        ))}
      </div>
    );
  };

  const renderWeight = () => {
    const num = parseFloat(val) || 0;
    const units = [
      { name: 'Gramas (g)', val: num * 1000 },
      { name: 'Quilos (kg)', val: num },
      { name: 'Toneladas (t)', val: num / 1000 },
      { name: 'Libras (lb)', val: num * 2.20462 },
      { name: 'Onças (oz)', val: num * 35.274 },
    ];

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {units.map(u => (
          <div key={u.name} className="p-4 bg-slate-800/50 rounded-xl border border-slate-800 flex justify-between items-center group">
            <div className="space-y-1">
              <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">{u.name}</span>
              <p className="font-mono text-lg font-bold text-white">{u.val.toLocaleString('pt-BR', { maximumFractionDigits: 5 })}</p>
            </div>
            <button onClick={() => handleCopy(u.val.toString())} className="opacity-0 group-hover:opacity-100 p-2 text-indigo-400 hover:bg-slate-800 rounded-lg transition-all">
              <Copy size={16} />
            </button>
          </div>
        ))}
      </div>
    );
  };

  const renderTemp = () => {
    const num = parseFloat(val) || 0;
    const units = [
      { name: 'Celsius (°C)', val: num },
      { name: 'Fahrenheit (°F)', val: (num * 9/5) + 32 },
      { name: 'Kelvin (K)', val: num + 273.15 },
    ];

    return (
      <div className="grid grid-cols-1 gap-4 mt-6">
        {units.map(u => (
          <div key={u.name} className="p-4 bg-slate-800/50 rounded-xl border border-slate-800 flex justify-between items-center group">
            <div className="space-y-1">
              <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">{u.name}</span>
              <p className="font-mono text-lg font-bold text-white">{u.val.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}</p>
            </div>
            <button onClick={() => handleCopy(u.val.toString())} className="opacity-0 group-hover:opacity-100 p-2 text-indigo-400 hover:bg-slate-800 rounded-lg transition-all">
              <Copy size={16} />
            </button>
          </div>
        ))}
      </div>
    );
  };

  const renderTime = () => {
    const num = parseFloat(val) || 0;
    const units = [
      { name: 'Segundos', val: num * 3600 },
      { name: 'Minutos', val: num * 60 },
      { name: 'Horas', val: num },
      { name: 'Dias', val: num / 24 },
      { name: 'Semanas', val: num / (24 * 7) },
      { name: 'Meses (30 dias)', val: num / (24 * 30) },
    ];

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {units.map(u => (
          <div key={u.name} className="p-4 bg-slate-800/50 rounded-xl border border-slate-800 flex justify-between items-center group">
            <div className="space-y-1">
              <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">{u.name}</span>
              <p className="font-mono text-lg font-bold text-white">{u.val.toLocaleString('pt-BR', { maximumFractionDigits: 5 })}</p>
            </div>
            <button onClick={() => handleCopy(u.val.toString())} className="opacity-0 group-hover:opacity-100 p-2 text-indigo-400 hover:bg-slate-800 rounded-lg transition-all">
              <Copy size={16} />
            </button>
          </div>
        ))}
      </div>
    );
  };

  const renderPercentage = () => {
    const [num, setNum] = useState('100');
    const [perc, setPerc] = useState('10');
    const n = parseFloat(num) || 0;
    const p = parseFloat(perc) || 0;
    
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-400">Valor:</label>
            <input type="number" value={num} onChange={(e) => setNum(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:border-indigo-500" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-400">Porcentagem (%):</label>
            <input type="number" value={perc} onChange={(e) => setPerc(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:border-indigo-500" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 bg-indigo-900/20 border border-indigo-500/10 rounded-2xl">
            <p className="text-xs text-indigo-400 font-bold mb-1 uppercase tracking-wider">Resultado ({p}%)</p>
            <p className="text-2xl font-black text-white">{(n * p / 100).toLocaleString('pt-BR')}</p>
          </div>
          <div className="p-5 bg-emerald-900/20 border border-emerald-500/10 rounded-2xl">
            <p className="text-xs text-emerald-400 font-bold mb-1 uppercase tracking-wider">Com Aumento</p>
            <p className="text-2xl font-black text-white">{(n * (1 + p/100)).toLocaleString('pt-BR')}</p>
          </div>
          <div className="p-5 bg-rose-900/20 border border-rose-500/10 rounded-2xl">
            <p className="text-xs text-rose-400 font-bold mb-1 uppercase tracking-wider">Com Desconto</p>
            <p className="text-2xl font-black text-white">{(n * (1 - p/100)).toLocaleString('pt-BR')}</p>
          </div>
        </div>
      </div>
    );
  };

  const renderBasicCalc = () => {
    const addToDisplay = (val: string) => {
      if (calcDisplay === '0' && !['+', '-', '*', '/'].includes(val)) {
        setCalcDisplay(val);
      } else {
        setCalcDisplay(prev => prev + val);
      }
    };

    const clearCalc = () => {
      setCalcDisplay('0');
      setCalcFormula('');
    };

    const calculate = () => {
      try {
        const sanitized = calcDisplay.replace(/[^-0-9+*/.]/g, '');
        const result = eval(sanitized); 
        setCalcFormula(calcDisplay + ' =');
        setCalcDisplay(String(Number(result.toFixed(8))));
      } catch (e) {
        setCalcDisplay('Erro');
      }
    };

    const deleteLast = () => {
      setCalcDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
    };

    const buttons = [
      { label: 'C', action: clearCalc, color: 'text-rose-400' },
      { label: 'DEL', action: deleteLast, color: 'text-slate-400', icon: <Delete size={20} /> },
      { label: '/', action: () => addToDisplay('/'), color: 'text-indigo-400', icon: <Divide size={20} /> },
      { label: '*', action: () => addToDisplay('*'), color: 'text-indigo-400', icon: <X size={20} /> },
      { label: '7', action: () => addToDisplay('7') },
      { label: '8', action: () => addToDisplay('8') },
      { label: '9', action: () => addToDisplay('9') },
      { label: '-', action: () => addToDisplay('-'), color: 'text-indigo-400', icon: <Minus size={20} /> },
      { label: '4', action: () => addToDisplay('4') },
      { label: '5', action: () => addToDisplay('5') },
      { label: '6', action: () => addToDisplay('6') },
      { label: '+', action: () => addToDisplay('+'), color: 'text-indigo-400', icon: <Plus size={20} /> },
      { label: '1', action: () => addToDisplay('1') },
      { label: '2', action: () => addToDisplay('2') },
      { label: '3', action: () => addToDisplay('3') },
      { label: '=', action: calculate, color: 'bg-indigo-600 text-white', rowSpan: true, icon: <Equal size={20} /> },
      { label: '0', action: () => addToDisplay('0'), colSpan: true },
      { label: '.', action: () => addToDisplay('.') },
    ];

    return (
      <div className="max-w-xs mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="mb-6 bg-slate-950 p-6 rounded-2xl text-right border border-slate-800 shadow-inner">
          <div className="text-slate-500 text-sm h-6 font-mono overflow-hidden whitespace-nowrap">{calcFormula}</div>
          <div className="text-white text-3xl font-black font-mono overflow-hidden whitespace-nowrap">{calcDisplay}</div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.action}
              className={`
                h-14 flex items-center justify-center rounded-xl text-lg font-bold transition-all
                ${btn.color || 'bg-slate-800 hover:bg-slate-700 text-slate-100'}
                ${btn.colSpan ? 'col-span-2' : ''}
                ${btn.rowSpan ? 'row-span-2 h-auto' : ''}
                active:scale-95
              `}
            >
              {btn.icon || btn.label}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {['unit-length', 'unit-weight', 'unit-temp', 'unit-time'].includes(toolId) && (
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            {toolId === 'unit-length' ? 'Metros (m):' : 
             toolId === 'unit-weight' ? 'Quilos (kg):' : 
             toolId === 'unit-temp' ? 'Celsius (°C):' : 
             'Horas (h):'}
          </label>
          <div className="relative">
            <input 
              type="number" 
              className="w-full bg-slate-950 border-2 border-slate-800 rounded-2xl p-5 pl-14 focus:border-indigo-500 outline-none transition-all font-mono text-2xl font-black text-white"
              value={val}
              onChange={(e) => setVal(e.target.value)}
            />
            <div className="absolute left-5 inset-y-0 flex items-center text-indigo-500">
              <RefreshCw size={24} />
            </div>
          </div>
        </div>
      )}

      {toolId === 'unit-length' && renderLength()}
      {toolId === 'unit-weight' && renderWeight()}
      {toolId === 'unit-temp' && renderTemp()}
      {toolId === 'unit-time' && renderTime()}
      {toolId === 'percentage' && renderPercentage()}
      {toolId === 'basic-calc' && renderBasicCalc()}
      {toolId === 'random-number' && renderRandomNumber()}
      
      {copied && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-sm font-bold animate-bounce z-50">
          <Check size={18} /> Valor copiado para a área de transferência!
        </div>
      )}
    </div>
  );
};
