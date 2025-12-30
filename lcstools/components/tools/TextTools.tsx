
import React, { useState, useEffect } from 'react';
import { Copy, Check, Trash2 } from 'lucide-react';

export const TextTools: React.FC<{ toolId: string }> = ({ toolId }) => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    switch (toolId) {
      case 'case-converter':
        // No action needed here, handled by buttons
        break;
      case 'char-counter':
        setOutput(`Caracteres: ${input.length}\nPalavras: ${input.trim() ? input.trim().split(/\s+/).length : 0}\nLinhas: ${input ? input.split('\n').length : 0}`);
        break;
      case 'lorem-ipsum':
        // Static button action
        break;
    }
  }, [input, toolId]);

  const handleCopy = () => {
    const textToCopy = toolId === 'char-counter' ? input : (output || input);
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toUpper = () => setInput(input.toUpperCase());
  const toLower = () => setInput(input.toLowerCase());
  const toTitle = () => setInput(input.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()));
  
  const generateLorem = () => {
    const lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
    setInput(lorem);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Seu texto:</label>
        <textarea 
          className="w-full h-48 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-mono text-sm"
          placeholder="Cole ou digite aqui..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {toolId === 'case-converter' && (
          <>
            <button onClick={toUpper} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors">MAIÚSCULAS</button>
            <button onClick={toLower} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors">minúsculas</button>
            <button onClick={toTitle} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors">Título Da Página</button>
          </>
        )}
        {toolId === 'lorem-ipsum' && (
          <button onClick={generateLorem} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors">Gerar Lorem Ipsum</button>
        )}
        
        <div className="flex-grow"></div>
        
        <button onClick={() => setInput('')} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Limpar">
          <Trash2 size={20} />
        </button>
        <button 
          onClick={handleCopy} 
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${copied ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
        >
          {copied ? <><Check size={16} /> Copiado!</> : <><Copy size={16} /> Copiar</>}
        </button>
      </div>

      {toolId !== 'case-converter' && toolId !== 'lorem-ipsum' && (
        <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Resultado:</label>
          <div className="w-full min-h-[100px] bg-slate-100 dark:bg-slate-800 rounded-xl p-4 font-mono text-sm whitespace-pre-wrap">
            {output || <span className="text-slate-400 italic">O resultado aparecerá aqui em tempo real...</span>}
          </div>
        </div>
      )}
    </div>
  );
};
