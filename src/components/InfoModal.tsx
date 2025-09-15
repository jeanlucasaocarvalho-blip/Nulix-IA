
import React from 'react';
import { CATEGORIES } from '../constants';

interface InfoModalProps {
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" 
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="glass-panel-light dark:glass-panel-dark rounded-lg shadow-xl w-full max-w-2xl flex flex-col max-h-[90vh]" 
        onClick={(e) => e.stopPropagation()}
      >
        <header className="p-4 flex justify-between items-center border-b border-black/10 dark:border-white/10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Sobre o Nulix AI</h2>
          <button 
            onClick={onClose} 
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
            aria-label="Fechar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <main className="p-6 overflow-y-auto space-y-4 text-gray-600 dark:text-gray-300">
          <p className="text-sm">
            Criado por: <span className="font-semibold text-blue-600 dark:text-blue-400">Jean Lucas Andrade Oliveira de Carvalho</span>.
          </p>
          <p>
            O Nulix AI é uma plataforma de criação e assistência de conteúdo extremamente avançada, global e modular, projetada para transformar suas ideias em realidade. Com um foco em qualidade máxima, o Nulix oferece um conjunto de ferramentas especializadas, inteligentes e integradas para produzir textos, imagens, vídeos, música e até mundos 3D. Nossa missão é fornecer um "superapp" criativo que seja poderoso para profissionais, mas intuitivo para iniciantes.
          </p>

           <div className="p-4 bg-cyan-400/10 border border-cyan-500/20 rounded-lg">
                <h4 className="font-bold text-md text-cyan-700 dark:text-[var(--accent-neon)] mb-2">Última Atualização: Agente de Pesquisa & Novo Visual!</h4>
                <ul className="list-disc list-inside space-y-2 pl-2 text-sm text-cyan-800 dark:text-gray-300">
                    <li>🔎 <strong>Agente de Pesquisa:</strong> Nova ferramenta que utiliza a Pesquisa Google para fornecer respostas atualizadas e com fontes.</li>
                    <li>💎 <strong>Interface Futurista:</strong> O design foi atualizado para uma estética "glassmorphism", com painéis semi-transparentes e detalhes em neon.</li>
                    <li>👍 <strong>Feedback de Conteúdo:</strong> Agora você pode avaliar os resultados gerados para ajudar a melhorar a IA.</li>
                </ul>
            </div>
          
          <h3 className="text-lg font-semibold pt-4 border-t border-black/10 dark:border-white/10 text-gray-900 dark:text-white">Funcionalidades e Ferramentas</h3>
           <div className="space-y-4">
                {CATEGORIES.map(category => (
                    <div key={category.name}>
                        <h4 className="font-bold text-md text-gray-800 dark:text-gray-200 mb-2">{category.name}</h4>
                        <ul className="list-none space-y-3 pl-2 text-sm">
                           {category.tools.map(tool => tool.enabled && (
                               <li key={tool.id} className="flex items-start">
                                  <span className="text-xl mr-3 mt-1">{tool.icon}</span>
                                  <div>
                                    <strong className="font-semibold text-gray-800 dark:text-gray-200">{tool.name}</strong>
                                    <p className="text-gray-500 dark:text-gray-400">{tool.description}</p>
                                  </div>
                               </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
          
          <h3 className="text-lg font-semibold pt-4 border-t border-black/10 dark:border-white/10 text-gray-900 dark:text-white">Utilidades e Visão</h3>
          <p>
            O objetivo do Nulix AI é ser um superapp de assistência criativa. Ele foi projetado para ser:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-4 text-sm">
            <li><strong>Global e Acessível:</strong> Disponível em múltiplos idiomas para usuários de todos os níveis, de iniciantes a profissionais.</li>
            <li><strong>Integrado:</strong> As ferramentas conversam entre si, permitindo que você use uma imagem gerada em um vídeo, ou um texto como base para um storyboard.</li>
            <li><strong>Inteligente e Adaptável:</strong> A IA aprende com seu estilo, oferecendo sugestões cada vez mais personalizadas e relevantes.</li>
            <li><strong>Evolução Contínua:</strong> O Nulix está em constante desenvolvimento, com novas ferramentas e funcionalidades sendo adicionadas para expandir seu poder criativo.</li>
          </ul>

        </main>
      </div>
    </div>
  );
};
