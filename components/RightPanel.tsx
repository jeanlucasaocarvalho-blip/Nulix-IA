
import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import type { 
    HistoryItem, HistoryItemMetadata, Tool, ToolOptions
} from '../types';
import { 
    LOADING_MESSAGES, TOOLS, EDIT_PLACEHOLDERS
} from '../constants';
import { Spinner } from './Spinner';
import { fileToBase64 } from '../services/geminiService';

// Lazy load Content Views for better performance
const TextContentView = lazy(() => import('./ContentViews').then(m => ({ default: m.TextContentView })));
const CodeView = lazy(() => import('./ContentViews').then(m => ({ default: m.CodeView })));
const ColorPaletteView = lazy(() => import('./ContentViews').then(m => ({ default: m.ColorPaletteView })));
const PersonaView = lazy(() => import('./ContentViews').then(m => ({ default: m.PersonaView })));
const SeoOptimizerView = lazy(() => import('./ContentViews').then(m => ({ default: m.SeoOptimizerView })));
const UiUxWriterView = lazy(() => import('./ContentViews').then(m => ({ default: m.UiUxWriterView })));
const PitchView = lazy(() => import('./ContentViews').then(m => ({ default: m.PitchView })));
const MarketAnalysisView = lazy(() => import('./ContentViews').then(m => ({ default: m.MarketAnalysisView })));
const GameMechanicView = lazy(() => import('./ContentViews').then(m => ({ default: m.GameMechanicView })));
const QuestView = lazy(() => import('./ContentViews').then(m => ({ default: m.QuestView })));
const LearningAssistantView = lazy(() => import('./ContentViews').then(m => ({ default: m.LearningAssistantView })));
const BrandIdentityView = lazy(() => import('./ContentViews').then(m => ({ default: m.BrandIdentityView })));
const FontGeneratorView = lazy(() => import('./ContentViews').then(m => ({ default: m.FontGeneratorView })));
const GroundedSearchResultView = lazy(() => import('./ContentViews').then(m => ({ default: m.GroundedSearchResultView })));


interface RightPanelProps {
  activeHistoryItem: HistoryItem | null;
  activeTool: Tool;
  isLoading: boolean;
  error: string | null;
  onEditActiveMedia: () => void;
  onEnhance: () => void;
  onGenerateVariations: () => void;
  onOpenInpainter: (item: HistoryItem) => void;
  history: HistoryItemMetadata[];
  onViewHistoryItem: (item: HistoryItemMetadata) => void;
  onRestoreFromHistory: (item: HistoryItemMetadata) => void;
  onDeleteHistoryItem: (id: string) => void;
  onUpdateHistoryItem: (id: string, updates: Partial<HistoryItem>) => Promise<void>;
  // Control Props
  prompt: string; setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  onRandomizePrompt: () => void;
  onRandomizeSeed: () => void;
  theme: 'dark' | 'light';
  toolOptions: ToolOptions;
  onToolOptionChange: (key: keyof ToolOptions, value: any) => void;
}

// --- RightPanel Specific Components ---
const LoadingScreen: React.FC<{ prompt: string; tool: Tool }> = ({ prompt, tool }) => {
    const [message, setMessage] = useState(LOADING_MESSAGES[0]);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessage(LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]);
        }, 2500);
        return () => clearInterval(interval);
    }, []);
    
    const toolInfo = TOOLS.find(t => t.id === tool);
    const baseMessage = `Criando com ${toolInfo?.name || 'Magia'}...`;

    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <Spinner className="w-24 h-24 mb-6" />
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">{baseMessage}</p>
            <p className="text-[var(--accent-neon)] mt-2 transition-opacity duration-500">{message}</p>
            {prompt && <p className="mt-6 text-sm text-gray-500 italic border-l-2 border-[var(--accent-neon)]/50 pl-3 text-left max-w-md">"{prompt}"</p>}
        </div>
    );
};

const getHistoryIcon = (tool: Tool) => {
    return TOOLS.find(t => t.id === tool)?.icon || '❓';
};

export const RightPanel: React.FC<RightPanelProps> = (props) => {
  const { 
      activeHistoryItem, activeTool, isLoading, error, onEditActiveMedia, onEnhance, 
      onGenerateVariations, onOpenInpainter, history, onViewHistoryItem, 
      onRestoreFromHistory, onDeleteHistoryItem, prompt, onGenerate, setPrompt, onRandomizePrompt,
      toolOptions, onToolOptionChange, onUpdateHistoryItem
  } = props;

  const handleFileUpload = useCallback(async (file: File, key: keyof ToolOptions) => {
    try {
        const { base64 } = await fileToBase64(file);
        onToolOptionChange(key, base64);
    } catch (error) {
        console.error("Error converting file to base64", error);
    }
  }, [onToolOptionChange]);
  
  const ContentView: React.FC<{ item: HistoryItem }> = ({ item }) => {
    const renderContentSwitch = () => {
        switch(item.contentType) {
            case 'image':
                return item.imageBase64 ? <img loading="lazy" src={`data:image/jpeg;base64,${item.imageBase64}`} alt="Generated Art" className="w-full h-full object-contain rounded-lg" /> : null;
            case 'text':
                 return item.textContent ? <TextContentView content={item.textContent} /> : null;
            case 'code':
                 return item.textContent ? <CodeView content={item.textContent} /> : null;
            case 'color-palette':
                 return item.jsonContent ? <ColorPaletteView content={item.jsonContent} /> : null;
            case 'grounded-search':
                return item.textContent ? <GroundedSearchResultView content={item.textContent} metadata={item.groundingMetadata} /> : null;
            case 'json':
                if (!item.jsonContent) return null;
                if (item.tool === 'persona-creator') return <PersonaView content={item.jsonContent} />;
                if (item.tool === 'seo-optimizer') return <SeoOptimizerView content={item.jsonContent} />;
                if (item.tool === 'ui-ux-writer') return <UiUxWriterView content={item.jsonContent} />;
                if (item.tool === 'pitch-writer') return <PitchView content={item.jsonContent} />;
                if (item.tool === 'market-analyzer') return <MarketAnalysisView content={item.jsonContent} />;
                if (item.tool === 'game-mechanic-generator') return <GameMechanicView content={item.jsonContent} />;
                if (item.tool === 'quest-generator') return <QuestView content={item.jsonContent} />;
                if (item.tool === 'learning-assistant') return <LearningAssistantView content={item.jsonContent} />;
                if (item.tool === 'brand-identity-generator') return <BrandIdentityView content={item.jsonContent} />;
                if (item.tool === 'font-generator') return <FontGeneratorView content={item.jsonContent} />;
                return <TextContentView content={JSON.stringify(item.jsonContent, null, 2)} />;
            default:
                return <p>Tipo de conteúdo não suportado.</p>;
        }
    };

    return (
        <Suspense fallback={<div className="flex justify-center items-center h-full"><Spinner /></div>}>
            {renderContentSwitch()}
        </Suspense>
    );
};
  
  const downloadMedia = async () => {
    if (!activeHistoryItem) return;

    let url: string | null = null;
    let filename: string;
    
    switch(activeHistoryItem.contentType) {
      case 'image':
        url = `data:image/jpeg;base64,${activeHistoryItem.imageBase64}`;
        filename = `nulix-ai-image-${Date.now()}.jpg`;
        break;
      case 'text':
      case 'code':
        const blob = new Blob([activeHistoryItem.textContent || ''], { type: 'text/plain' });
        url = URL.createObjectURL(blob);
        filename = `nulix-ai-text-${Date.now()}.txt`;
        break;
      case 'json':
      case 'color-palette':
        const jsonBlob = new Blob([JSON.stringify(activeHistoryItem.jsonContent, null, 2)], { type: 'application/json' });
        url = URL.createObjectURL(jsonBlob);
        filename = `nulix-ai-data-${Date.now()}.json`;
        break;
      default:
        return;
    }

    if (!url) return;
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if(url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingScreen prompt={prompt} tool={activeTool} />;
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-4">
                <div className="text-6xl mb-4">😢</div>
                <div className="font-bold text-red-600 dark:text-red-500 text-xl">Ocorreu um Erro</div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 bg-black/5 dark:bg-white/5 p-3 rounded-lg max-w-md">{error}</p>
            </div>
        )
    }

    if (activeHistoryItem) {
      const canEnhance = activeHistoryItem.contentType === 'image';
      const isImage = activeHistoryItem.contentType === 'image';
      const actionButtonClasses = "bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors text-xs";
      const enhanceButtonClasses = "border-2 border-[var(--accent-neon)] text-[var(--accent-neon)] hover:bg-[var(--accent-neon)] hover:text-[var(--accent-text)] font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors text-xs";
      const [feedback, setFeedback] = useState(activeHistoryItem.feedback);

      const handleFeedback = (newFeedback: 'good' | 'bad') => {
        const finalFeedback = feedback === newFeedback ? undefined : newFeedback;
        setFeedback(finalFeedback);
        onUpdateHistoryItem(activeHistoryItem.id, { feedback: finalFeedback });
      };

      return (
        <div className="flex flex-col w-full h-full">
            <div className="relative w-full flex-grow mb-4 min-h-0 flex items-center justify-center">
              <ContentView item={activeHistoryItem} />
            </div>
             <div className="flex flex-col items-center gap-4">
                <div className="flex justify-center flex-wrap gap-2">
                    <button className={actionButtonClasses} onClick={onEditActiveMedia}>✏️ Editar</button>
                    {isImage && <button className={actionButtonClasses} onClick={() => onOpenInpainter(activeHistoryItem)}>✍️ Corrigir Texto</button>}
                    {isImage && <button className={actionButtonClasses} onClick={onGenerateVariations}>🎨 Variações</button>}
                    <button className={actionButtonClasses} onClick={downloadMedia}>💾 Download</button>
                    {canEnhance && <button className={enhanceButtonClasses} onClick={onEnhance}>✨ Melhorar</button>}
                </div>
                 <div className="flex items-center gap-2 bg-black/5 dark:bg-white/5 p-1 rounded-full">
                    <button 
                        onClick={() => handleFeedback('good')}
                        className={`p-2 rounded-full transition-colors text-lg ${feedback === 'good' ? 'bg-green-500/30' : 'hover:bg-black/10 dark:hover:bg-white/10'}`}
                        aria-label="Good result"
                    >
                        👍
                    </button>
                    <button 
                         onClick={() => handleFeedback('bad')}
                         className={`p-2 rounded-full transition-colors text-lg ${feedback === 'bad' ? 'bg-red-500/30' : 'hover:bg-black/10 dark:hover:bg-white/10'}`}
                         aria-label="Bad result"
                    >
                        👎
                    </button>
                </div>
            </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 dark:text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mb-4 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>
        </svg>
        <div className="text-2xl font-bold text-gray-700 dark:text-gray-300 tracking-tight">Seu Espaço Criativo</div>
        <p className="text-gray-500">Suas criações aparecerão aqui.</p>
      </div>
    );
  };
  
    const renderToolContent = () => {
        const tool = TOOLS.find(t => t.id === activeTool);
        if (!tool || !tool.enabled) {
            return (
                <div className="text-center p-8 bg-black/10 dark:bg-white/5 rounded-lg h-full flex flex-col items-center justify-center">
                    <p className="font-semibold text-gray-700 dark:text-gray-300">Ferramenta em desenvolvimento.</p>
                    <p className="text-sm text-gray-500">Volte em breve para mais novidades!</p>
                </div>
            );
        }
        
        const placeholders: Record<string, string> = {
            'edit': EDIT_PLACEHOLDERS[toolOptions.editFunction as 'add-remove'],
            'seo-optimizer': "Cole aqui o texto que você deseja otimizar...",
            'persona-creator': "Ex: um gamer casual que joga no celular",
            'brand-identity-generator': "Ex: uma marca de café artesanal e sustentável",
            'default': "Ex: Um astronauta surfando em um anel de Saturno"
        };
        const placeholder = placeholders[activeTool] || placeholders['default'];
        const modernInputClasses = "w-full form-input rounded-lg text-sm transition-shadow placeholder:text-gray-500 dark:placeholder:text-gray-400";
        
        const SectionTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
            <h2 className={`text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2 ${className}`}>{children}</h2>
        );
        
        const promptSection = (
            <div className="prompt-section relative space-y-2">
                <div className="flex justify-between items-center">
                    <SectionTitle>Sua Ideia ou Instrução</SectionTitle>
                    {(activeTool === 'image') && <button onClick={onRandomizePrompt} title="Gerar prompt aleatório" className="text-lg text-gray-500 dark:text-gray-400 hover:text-[var(--accent-neon)] transition-colors">🎲</button>}
                </div>
                <textarea 
                    className={`${modernInputClasses} p-3 h-28 resize-none`}
                    placeholder={placeholder}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
            </div>
        );

        const CustomizationSection: React.FC<{ children: React.ReactNode }> = ({ children }) => (
            <div className="space-y-4 pt-4 mt-4 border-t border-black/10 dark:border-white/10">
                <SectionTitle>Personalização</SectionTitle>
                {children}
            </div>
        );
        
        const CustomizerComponent = tool.customizer;
        
        const customizerProps = {
            toolOptions,
            onToolOptionChange,
            prompt,
            setPrompt,
            onRandomizeSeed: props.onRandomizeSeed,
            theme: props.theme,
            handleFileUpload: handleFileUpload,
        };

        return (
            <div className="space-y-4 h-full flex flex-col">
                {promptSection}
                <div className="flex-grow">
                  <CustomizationSection>
                    <Suspense fallback={<div className="flex justify-center items-center h-48"><Spinner /></div>}>
                      <CustomizerComponent {...customizerProps} />
                    </Suspense>
                  </CustomizationSection>
                </div>
            </div>
        )
    };
  
  const controlsKey = activeTool;
  const resultsKey = (isLoading ? 'loading' : '') + (activeHistoryItem?.id || 'welcome') + (error || '');
  
  return (
    <main className={`right-panel flex-1 ${props.theme === 'dark' ? 'glass-panel-dark' : 'glass-panel-light'} rounded-lg h-full max-h-full overflow-y-auto`}>
        <div className="p-4 md:p-6 lg:p-8">
            {/* --- Controls Section --- */}
            <section id="controls" className="max-w-4xl mx-auto content-wrapper" key={controlsKey}>
                {renderToolContent()}
                 <div className="pt-4 mt-4">
                    <div className="flex items-center justify-between p-3 bg-black/5 dark:bg-zinc-800/50 rounded-lg mb-4">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">🤖</span>
                            <div>
                            <label htmlFor="high-accuracy-toggle" className="font-semibold text-gray-800 dark:text-gray-200 text-sm">Modo Multi-IA</label>
                            <p className="text-xs text-gray-500">Usa um sistema de correção para maior qualidade.</p>
                            </div>
                        </div>
                        <button
                            id="high-accuracy-toggle"
                            role="switch"
                            aria-checked={toolOptions.highAccuracyMode}
                            onClick={() => onToolOptionChange('highAccuracyMode', !toolOptions.highAccuracyMode)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${toolOptions.highAccuracyMode ? 'bg-[var(--accent-blue)]' : 'bg-gray-300 dark:bg-gray-600'}`}
                        >
                            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${toolOptions.highAccuracyMode ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>

                    <button 
                        className="w-full btn-primary py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={onGenerate}
                        disabled={isLoading}
                    >
                        {isLoading ? <Spinner color="on-accent" /> : '🚀'}
                        <span>{isLoading ? 'Criando...' : 'Gerar'}</span>
                    </button>
                </div>
            </section>
            
            <div className="my-8 border-b border-black/10 dark:border-white/10 max-w-4xl mx-auto" />

            {/* --- Results Section --- */}
            <section id="results" className="min-h-[50vh] flex items-center justify-center content-wrapper" key={resultsKey}>
              {renderContent()}
            </section>
            
            {/* --- History Section --- */}
            {history.length > 0 && (
                <section className="history-section border-t border-black/10 dark:border-white/10 pt-6 mt-8 max-w-4xl mx-auto">
                    <h2 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-3 px-1">Histórico</h2>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3">
                        {history.map((item) => (
                            <div key={item.id} className="aspect-square group relative rounded-lg overflow-hidden cursor-pointer bg-black/5 dark:bg-white/5 ring-1 ring-black/10 dark:ring-white/10 hover:ring-2 hover:ring-[var(--accent-neon)] transition-all duration-300" onClick={() => onViewHistoryItem(item)}>
                               <div className="w-full h-full flex items-center justify-center">
                                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{getHistoryIcon(item.tool)}</span>
                                </div>
                                 <div className="absolute inset-0 bg-black/80 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button title="Restaurar" className="p-2 bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-full text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors" onClick={(e) => { e.stopPropagation(); onRestoreFromHistory(item); }}>✏️</button>
                                    <button title="Excluir" className="p-2 bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-full text-lg hover:bg-red-600 transition-colors" onClick={(e) => { e.stopPropagation(); onDeleteHistoryItem(item.id); }}>🗑️</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    </main>
  );
};
