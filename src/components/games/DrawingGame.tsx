import React, { useRef, useState, useEffect } from 'react';
import { RefreshCw, Trash, Palette, Sparkles } from 'lucide-react';
import { UserType } from '../../types';

interface DrawingGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

interface DrawPoint {
  x: number;
  y: number;
  color: string;
  size: number;
  isDrawing: boolean;
}

export default function DrawingGame({ currentUser, ws, partnerOnline, onExit }: DrawingGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#E2B96B'); // Default gold
  const [size, setSize] = useState(4);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  const colors = [
    '#E2B96B', // Gold
    '#FF6584', // Pink
    '#38BDF8', // Cyan
    '#34D399', // Emerald
    '#A78BFA', // Purple
    '#FFFFFF'  // White
  ];

  // Set up local canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // We make canvas dynamic size based on its container
    canvas.width = 400;
    canvas.height = 300;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    contextRef.current = ctx;
  }, []);

  // Sync stroke styles when they change
  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
      contextRef.current.lineWidth = size;
    }
  }, [color, size]);

  // Sync canvas lines over WS
  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'draw_action' && data.drawData) {
          const { x1, y1, x2, y2, strokeColor, strokeSize, clear } = data.drawData;
          if (clear) {
            clearLocalCanvas();
          } else {
            drawRemoteLine(x1, y1, x2, y2, strokeColor, strokeSize);
          }
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws]);

  const drawRemoteLine = (x1: number, y1: number, x2: number, y2: number, strokeColor: string, strokeSize: number) => {
    const ctx = contextRef.current;
    if (!ctx) return;

    ctx.save();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeSize;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  };

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      if (e.touches.length === 0) return null;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    // Scale coordinates accurately to canvas size
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    return { x, y };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const pos = getCoordinates(e);
    if (!pos) return;

    setIsDrawing(true);
    lastPos.current = pos;
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !lastPos.current) return;
    e.preventDefault();

    const pos = getCoordinates(e);
    if (!pos) return;

    const ctx = contextRef.current;
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    // Broadcast the draw stroke instantly over WebSocket
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'draw_action',
        drawData: {
          x1: lastPos.current.x,
          y1: lastPos.current.y,
          x2: pos.x,
          y2: pos.y,
          strokeColor: color,
          strokeSize: size
        }
      }));
    }

    lastPos.current = pos;
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    lastPos.current = null;
  };

  const clearLocalCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const handleClear = () => {
    clearLocalCanvas();
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'draw_action',
        drawData: { clear: true }
      }));
    }
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Shared Canvas</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Connected! Draw together in real-time!' : '💻 Solo Mode'}
          </p>
        </div>
      </div>

      {/* Brush Tools */}
      <div className="flex flex-wrap justify-between items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl max-w-sm mx-auto">
        {/* Colors Palette */}
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`w-6 h-6 rounded-full border cursor-pointer transition-transform ${
                color === c ? 'scale-125 border-gold ring-2 ring-gold/20' : 'border-white/10 hover:scale-110'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        {/* Brush Size Slider */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-gray-400">Size: {size}px</span>
          <input
            type="range"
            min="2"
            max="12"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="w-20 accent-gold h-1 rounded bg-white/10 cursor-pointer"
          />
        </div>

        <button
          onClick={handleClear}
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 hover:text-white cursor-pointer"
          title="Clear Canvas"
        >
          <Trash className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Canvas Element with Border */}
      <div className="relative border-4 border-white/10 bg-black/40 rounded-3xl overflow-hidden shadow-2xl max-w-sm mx-auto aspect-[4/3]">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="w-full h-full cursor-crosshair block touch-none"
        />
        {!partnerOnline && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-dark-bg/80 border border-white/10 rounded-full px-3 py-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-gold" />
            <span className="text-[9px] font-mono text-gray-300">Scribble freely!</span>
          </div>
        )}
      </div>
    </div>
  );
}
