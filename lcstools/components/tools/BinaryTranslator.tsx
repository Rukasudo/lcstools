
import React, { useState, useEffect } from 'react';
import { Copy, Check, Trash2, ArrowRightLeft, Binary, Type } from 'lucide-react';

export const BinaryTranslator: React.FC = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isToBinary, setIsToBinary] = useState(true);
  const [copied, setCopied] = useState(false);

  const textToBinary = (text: string) => {
    return text
      .split('')
      .map((char) => {
        const binary = char.charCodeAt(0).toString(2);
        return binary.padStart(8, '0');
      })
      .join(' ');
  };

  const binaryToText = (binary: string) => {
    try {
      // Remove any non-binary/space characters
      const cleanBinary = binary.replace(/[^01\s]/g, '');
      const bytes = cleanBinary.trim().split(/\s+/);
      return bytes
        .map((byte) => {
          if (!byte) return '';
          return String.fromCharCode(parseInt(byte, 2));
        })
        .join('');
    } catch (e) {
      return 'Erro: Código binário inválido';
    }
  };

  useEffect(() => {
    if (!input) {
      setOutput('');
      return;
    }

    if (isToBinary) {
      setOutput(textToBinary(input));
    } else {
      setOutput(binaryToText(input));
    }
  }, [input, isToBinary]);

  const handleSwap = () => {
    setIsToBinary(!isToBinary);
    setInput(output);
    setOutput(input);
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-center gap-6 justify-between bg-slate-950/50 p-6 rounded-[2rem] border border-slate-800">
        <div className="flex items-center gap-4 flex-1">
          <div className={`p-4 rounded-2xl ${isToBinary ? 'bg-indigo-600/20 text-indigo-400' : 'bg-violet-600/20 text-violet-400'} transition-colors`}>
            {isToBinary ? <Type size={24} /> : <Binary size={24} />}
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Origem</p>
            <h4 className="text-white font-bold">{isToBinary ? 'Texto Comum' : 'Código Binário'}</h4>
          </div>
        </div>

        <button 
          onClick={handleSwap}
          className="p-4 bg-slate-900 border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 rounded-full transition-all active:scale-95 group"
          title="Alternar sentido da tradução"
        >
          <ArrowRightLeft className="group-hover:rotate-180 transition-transform duration-500" />
        </button>

        <div className="flex items-center gap-4 flex-1 justify-end text-right">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Destino</p>
            <h4 className="text-white font-bold">{isToBinary ? 'Código Binário' : 'Texto Comum'}</h4>
          </div>
          <div className={`p-4 rounded-2xl ${!isToBinary ? 'bg-indigo-600/20 text-indigo-400' : 'bg-violet-600/20 text-violet-400'} transition-colors`}>
            {!isToBinary ? <Type size={24} /> : <Binary size={24} />}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Entrada */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest">
              Entrada ({isToBinary ? 'Texto' : 'Binário'})
            </label>
            <span className="text-[10px] font-black bg-slate-800 text-slate-400 px-2 py-1 rounded-md">
              {input.length} {input.length === 1 ? 'Caracter' : 'Caracteres'}
            </span>
          </div>
          <div className="relative group">
            <textarea
              className="w-full h-64 bg-slate-950 border-2 border-slate-800 rounded-3xl p-6 focus:border-indigo-500 outline-none transition-all font-mono text-slate-200 placeholder:text-slate-700 resize-none leading-relaxed"
              placeholder={isToBinary ? "Digite o texto para converter..." : "Digite o código binário (0 e 1)..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              onClick={() => setInput('')}
              className="absolute bottom-4 right-4 p-3 bg-slate-900 border border-slate-800 text-slate-500 rounded-2xl hover:text-red-400 hover:border-red-400/30 transition-all active:scale-95"
              title="Limpar"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        {/* Saída */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest">
              Saída ({!isToBinary ? 'Texto' : 'Binário'})
            </label>
            <button 
              onClick={handleCopy}
              className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-colors ${copied ? 'text-green-500' : 'text-indigo-400 hover:text-indigo-300'}`}
            >
              {copied ? <><Check size={12} /> Copiado</> : <><Copy size={12} /> Copiar</>}
            </button>
          </div>
          <div className="w-full h-64 bg-slate-900/50 border-2 border-slate-800 rounded-3xl p-6 font-mono text-slate-100 overflow-y-auto break-all whitespace-pre-wrap leading-relaxed shadow-inner">
            {output || <span className="text-slate-700 italic">O resultado aparecerá aqui...</span>}
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-[2rem] flex items-start gap-4">
        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
          <Binary size={20} />
        </div>
        <div className="space-y-1">
          <h5 className="font-bold text-white text-sm">Curiosidade Binária</h5>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            O sistema binário é a base de toda a computação moderna. Ele utiliza apenas dois dígitos, 0 e 1, para representar estados elétricos (ligado/desligado). Cada caractere de texto que você digita é convertido em um código ASCII ou Unicode, que por sua vez é traduzido para uma sequência de 8 bits (1 byte) de dados binários.
          </p>
        </div>
      </div>
    </div>
  );
};
