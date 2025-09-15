


import React, { useState, useRef, useEffect, useCallback } from 'react';
import { inpaintImage } from '../services/geminiService';
import { Spinner } from './Spinner';

interface InteractiveImageEditorProps {
  imageBase64: string;
  onSave: (newImageBase64: string) => void;
  onClose: () => void;
}

interface Coords {
  x: number;
  y: number;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const InteractiveImageEditor: React.FC<InteractiveImageEditorProps> = ({ imageBase64, onSave, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [selection, setSelection] = useState<Rect | null>(null);
  const [startPoint, setStartPoint] = useState<Coords | null>(null);
  
  const resizeCanvas = useCallback(() => {
    if (canvasRef.current && imageRef.current) {
      const { width, height } = imageRef.current.getBoundingClientRect();
      canvasRef.current.width = width;
      canvasRef.current.height = height;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('resize', resizeCanvas);
    const imageElement = imageRef.current;
    if (imageElement) {
      imageElement.onload = resizeCanvas;
      if (imageElement.complete) {
          resizeCanvas();
      }
    }
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (imageElement) {
        imageElement.onload = null;
      }
    };
  }, [resizeCanvas]);

  useEffect(() => {
    if (canvasRef.current && selection) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        ctx.strokeStyle = 'rgba(0, 255, 255, 1)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(selection.x, selection.y, selection.w, selection.h);
      }
    } else if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  }, [selection]);

  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement>): Coords => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setStartPoint(getCanvasCoords(e));
    setSelection(null);
  };
  
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!startPoint) return;
    const currentPoint = getCanvasCoords(e);
    const newSelection = {
      x: Math.min(startPoint.x, currentPoint.x),
      y: Math.min(startPoint.y, currentPoint.y),
      w: Math.abs(startPoint.x - currentPoint.x),
      h: Math.abs(startPoint.y - currentPoint.y),
    };
    setSelection(newSelection);
  };
  
  const handleMouseUp = () => {
    setStartPoint(null);
  };

  const generateMask = (): string => {
    if (!selection || !imageRef.current) {
        throw new Error("Selection or image not available.");
    }
    const maskCanvas = document.createElement('canvas');
    const naturalWidth = imageRef.current.naturalWidth;
    const naturalHeight = imageRef.current.naturalHeight;
    maskCanvas.width = naturalWidth;
    maskCanvas.height = naturalHeight;

    const ctx = maskCanvas.getContext('2d');
    if (!ctx) throw new Error("Could not get mask canvas context.");
    
    // Black background
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, naturalWidth, naturalHeight);

    // White rectangle (scaled)
    const { width: displayWidth, height: displayHeight } = imageRef.current.getBoundingClientRect();
    const scaleX = naturalWidth / displayWidth;
    const scaleY = naturalHeight / displayHeight;

    ctx.fillStyle = 'white';
    ctx.fillRect(
      selection.x * scaleX,
      selection.y * scaleY,
      selection.w * scaleX,
      selection.h * scaleY
    );
    
    return maskCanvas.toDataURL('image/png').split(',')[1];
  };

  const handleFixText = async () => {
    if (!selection || !prompt.trim()) {
      setError("Por favor, selecione uma área na imagem e digite o texto corrigido.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    try {
      const maskBase64 = generateMask();
      const newImage = await inpaintImage(imageBase64, maskBase64, prompt);
      onSave(newImage);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ocorreu um erro desconhecido.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="glass-panel-light dark:glass-panel-dark rounded-lg shadow-xl w-full max-w-4xl flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
        <header className="p-4 flex justify-between items-center border-b border-black/10 dark:border-white/10">
          <h2 className="text-xl font-bold">Corrigir Texto na Imagem</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5" aria-label="Fechar">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <main className="p-6 flex-grow flex flex-col md:flex-row gap-6 min-h-0">
          <div className="relative w-full md:w-2/3 h-64 md:h-full flex items-center justify-center bg-black/20 rounded-lg">
            {isLoading && (
              <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-20 rounded-lg">
                <Spinner />
                <p className="text-white mt-2">Corrigindo...</p>
              </div>
            )}
            <img ref={imageRef} src={`data:image/jpeg;base64,${imageBase64}`} alt="Para editar" className="max-w-full max-h-full object-contain" />
            <canvas
              ref={canvasRef}
              className="absolute top-0 left-0 z-10 cursor-crosshair"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            />
          </div>
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            <div>
              <label htmlFor="inpaint-prompt" className="block text-sm font-semibold mb-2 text-gray-800 dark:text-gray-100">1. Selecione uma área na imagem</label>
              <p className="text-xs text-gray-500 dark:text-gray-400">Clique e arraste sobre o texto incorreto para criar uma seleção.</p>
            </div>
            <div>
              <label htmlFor="inpaint-prompt" className="block text-sm font-semibold mb-2 text-gray-800 dark:text-gray-100">2. Escreva o texto corrigido</label>
              <textarea
                id="inpaint-prompt"
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="Ex: Nulix AI"
                className="w-full form-input p-2 h-24 rounded-lg resize-none"
              />
            </div>
            {error && <p className="text-sm text-red-500 bg-red-500/10 p-2 rounded-md">{error}</p>}
            <div className="mt-auto flex flex-col gap-2">
                <button onClick={handleFixText} disabled={isLoading} className="btn-primary py-3 px-4 rounded-lg flex items-center justify-center gap-2">
                    {isLoading ? <Spinner color="on-accent" /> : '✍️'} Corrigir Texto
                </button>
                <button onClick={onClose} disabled={isLoading} className="w-full text-center text-sm p-2 text-gray-500 dark:text-gray-400 hover:underline">
                    Cancelar
                </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
