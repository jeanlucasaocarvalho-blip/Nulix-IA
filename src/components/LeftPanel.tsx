import React from 'react';
import type { Tool } from '../types';
import { CATEGORIES } from '../constants';

interface LeftPanelProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  setIsInfoModalOpen: (isOpen: boolean) => void;
}

const Logo = () => (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="nulix-grad-red-orange" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-red)" />
                <stop offset="100%" stopColor="var(--accent-orange)" />
            </linearGradient>
            <linearGradient id="nulix-grad-blue-yellow" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-blue)" />
                <stop offset="100%" stopColor="var(--accent-yellow)" />
            </linearGradient>
            <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur" />
                <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
        <g filter="url(#neon-glow)">
            <path d="M8 36 V 8" stroke="url(#nulix-grad-red-orange)" strokeWidth="4" strokeLinecap="round"/>
            <path d="M8 8 L 36 36" stroke="url(#nulix-grad-blue-yellow)" strokeWidth="4" strokeLinecap="round"/>
            <path d="M36 8 V 36" stroke="url(#nulix-grad-red-orange)" strokeWidth="4" strokeLinecap="round"/>
        </g>
    </svg>
);

const ToolSelector: React.FC<{ activeTool: Tool, setActiveTool: (tool: Tool) => void }> = ({ activeTool, setActiveTool }) => (
    <nav className="space-y-4">
        {CATEGORIES.map(category => (
            <div key={category.name}>
                <h3 className="px-3 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2">{category.name}</h3>
                <div className="space-y-1">
                    {category.tools.map(tool => (
                        <button
                            key={tool.id}
                            onClick={() => tool.enabled && setActiveTool(tool.id)}
                            title={tool.description}
                            className={`w-full flex items-center p-2.5 rounded-md text-left transition-all duration-200 group ${
                                activeTool === tool.id
                                    ? 'bg-gradient-to-r from-[var(--accent-red)] to-[var(--accent-orange)] text-[var(--accent-text)] font-bold shadow-lg shadow-[var(--accent-red)]/30'
                                    : 'text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5'
                            } ${!tool.enabled && 'opacity-40 cursor-not-allowed'}`}
                            disabled={!tool.enabled}
                        >
                            <span className={`text-xl mr-3 w-6 text-center transition-transform duration-300 ${activeTool === tool.id ? 'scale-110' : 'group-hover:scale-110'}`}>{tool.icon}</span>
                            <div className="flex-grow">
                                <p className={`text-sm ${activeTool === tool.id ? 'font-bold' : 'font-semibold'}`}>{tool.name}</p>
                                {!tool.enabled && <p className="text-xs opacity-70">(Em breve)</p>}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        ))}
    </nav>
);

export const LeftPanel: React.FC<LeftPanelProps> = ({ 
    activeTool, setActiveTool, theme, toggleTheme, setIsInfoModalOpen 
}) => {
    return (
        <div className={`left-panel hidden md:flex flex-col w-[280px] h-full ${theme === 'dark' ? 'glass-panel-dark' : 'glass-panel-light'} rounded-lg`}>
            {/* Header */}
            <header className="flex items-center justify-between p-4 border-b border-black/10 dark:border-white/10 flex-shrink-0">
                <div className="flex items-center gap-2">
                    <Logo />
                    <h1 className="text-xl font-black text-gray-800 dark:text-white tracking-tighter" style={{ textShadow: '0 0 5px var(--accent-red)'}}>NULIX</h1>
                </div>
                <div className="flex items-center gap-2">
                     <button onClick={() => setIsInfoModalOpen(true)} className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors" aria-label="About Nulix AI">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </button>
                    <button onClick={toggleTheme} className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors" aria-label="Toggle theme">
                        {theme === 'dark' ? 
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg> :
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                        }
                    </button>
                </div>
            </header>
            
            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-4">
                <ToolSelector activeTool={activeTool} setActiveTool={setActiveTool} />
            </div>
        </div>
    );
};