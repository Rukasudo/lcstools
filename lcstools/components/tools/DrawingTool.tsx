
import React, { useRef, useState, useEffect } from 'react';
// Added missing Sparkles import
import { 
  Pencil, 
  Eraser, 
  Square, 
  Circle, 
  Minus, 
  Trash2, 
  Download,
  Sparkles
} from 'lucide-react';

type ToolType = 'brush' | 'eraser' | 'rect' | 'circle' | 'line';

export const DrawingTool: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [tool, setTool] = useState<ToolType>('brush');
  const [color, setColor] = useState('#6366f1'); // Indigo-500
  const [lineWidth, setLineWidth] = useState(5);
  const [isDrawing, setIsDrawing] = useState(false);
  const [snapshot, setSnapshot] = useState<ImageData | null>(null);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });

  const colors = [
    '#ffffff', // White
    '#6366f1', // Indigo
    '#ef4444', // Red
    '#22c55e', // Green
    '#eab308', // Yellow
    '#ec4899', // Pink
    '#000000', // Black
  ];

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        const rect = container.getBoundingClientRect();
        
        // Save current content
        const ctx = canvas.getContext('2d');
        const tempContent = ctx?.getImageData(0, 0, canvas.width, canvas.height);
        
        canvas.width = rect.width;
        canvas.height = 500; // Fixed height for consistency
        
        // Redraw content
        if (tempContent && ctx) {
          ctx.putImageData(tempContent, 0, 0);
        } else if (ctx) {
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const pos = getPos(e);
    setStartPos(pos);
    
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = tool === 'eraser' ? '#020617' : color;
      ctx.fillStyle = tool === 'eraser' ? '#020617' : color;
      setSnapshot(ctx.getImageData(0, 0, canvasRef.current!.width, canvasRef.current!.height));
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    const pos = getPos(e);

    if (tool === 'brush' || tool === 'eraser') {
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else {
      // Logic for shapes
      if (snapshot) ctx.putImageData(snapshot, 0, 0);
      
      if (tool === 'rect') {
        ctx.strokeRect(startPos.x, startPos.y, pos.x - startPos.x, pos.y - startPos.y);
      } else if (tool === 'circle') {
        ctx.beginPath();
        const radius = Math.sqrt(Math.pow(startPos.x - pos.x, 2) + Math.pow(startPos.y - pos.y, 2));
        ctx.arc(startPos.x, startPos.y, radius, 0, 2 * Math.PI);
        ctx.stroke();
      } else if (tool === 'line') {
        ctx.beginPath();
        ctx.moveTo(startPos.x, startPos.y);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
      }
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx && canvasRef.current) {
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  const downloadImage = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `desenho-lcstools-${Date.now()}.png`;
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-950/50 rounded-3xl border border-slate-800">
        <div className="flex items-center gap-2">
          {[
            { id: 'brush', icon: Pencil, label: 'Pincel' },
            { id: 'eraser', icon: Eraser, label: 'Borracha' },
            { id: 'rect', icon: Square, label: 'Retângulo' },
            { id: 'circle', icon: Circle, label: 'Círculo' },
            { id: 'line', icon: Minus, label: 'Linha' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTool(t.id as ToolType)}
              className={`p-3 rounded-xl transition-all ${
                tool === t.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 scale-110' 
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
              }`}
              title={t.label}
            >
              <t.icon size={20} />
            </button>
          ))}
        </div>

        <div className="h-8 w-px bg-slate-800 hidden md:block"></div>

        <div className="flex items-center gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => {
                setColor(c);
                if (tool === 'eraser') setTool('brush');
              }}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                color === c && tool !== 'eraser' ? 'border-white scale-125' : 'border-transparent'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        <div className="h-8 w-px bg-slate-800 hidden md:block"></div>

        <div className="flex items-center gap-4 flex-1 md:flex-none">
          <input 
            type="range" 
            min="1" 
            max="30" 
            value={lineWidth}
            onChange={(e) => setLineWidth(parseInt(e.target.value))}
            className="w-full md:w-32 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={clearCanvas}
            className="p-3 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
            title="Limpar Tela"
          >
            <Trash2 size={20} />
          </button>
          <button 
            onClick={downloadImage}
            className="p-3 bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 rounded-xl transition-all"
            title="Baixar Imagem"
          >
            <Download size={20} />
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div 
        ref={containerRef}
        className="relative bg-slate-950 rounded-[2rem] border-2 border-slate-800 overflow-hidden cursor-crosshair touch-none shadow-inner"
        style={{ height: '500px' }}
      >
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="absolute inset-0"
        />
        
        {/* Subtle Background Text */}
        {!isDrawing && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
            <Pencil size={120} className="text-white" />
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-3xl flex items-start gap-4">
        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
          <Sparkles size={20} />
        </div>
        <div className="space-y-1">
          <h5 className="font-bold text-white text-sm">Dica de Uso</h5>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Use as formas para criar diagramas rápidos ou a borracha para corrigir detalhes. Você pode ajustar a espessura do traço no seletor acima e baixar sua criação em formato PNG quando terminar.
          </p>
        </div>
      </div>
    </div>
  );
};
