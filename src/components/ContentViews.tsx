
import React, { useState } from 'react';
import { Spinner } from './Spinner';

// --- Shared View Components ---
const ViewContainer: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div className="w-full max-w-3xl mx-auto space-y-4 h-full overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
        <h3 className="text-2xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100">{title}</h3>
        {children}
    </div>
);

const Section: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
     <div className="border-t border-black/10 dark:border-white/10 pt-3 mt-3">
        <h4 className="font-bold text-sm mb-2 text-[var(--accent-blue)]">{title}</h4>
        <div className="text-sm space-y-2 text-gray-700 dark:text-gray-300">{children}</div>
    </div>
);


// --- Specific Content Views ---

export const TextContentView: React.FC<{ content: string }> = ({ content }) => (
    <div className="w-full h-full p-4 bg-black/5 dark:bg-black/20 rounded-lg overflow-y-auto">
        <pre className="text-sm whitespace-pre-wrap font-sans text-gray-800 dark:text-gray-200">{content}</pre>
    </div>
);

export const GroundedSearchResultView: React.FC<{ content: string, metadata: any[] }> = ({ content, metadata }) => (
    <div className="w-full h-full flex flex-col max-w-4xl mx-auto">
        <div className="flex-grow p-4 bg-black/5 dark:bg-black/20 rounded-lg overflow-y-auto mb-4">
            <pre className="text-sm whitespace-pre-wrap font-sans text-gray-800 dark:text-gray-200">{content}</pre>
        </div>
        {metadata && metadata.length > 0 && (
            <div className="flex-shrink-0">
                <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">Fontes</h4>
                <div className="space-y-2">
                    {metadata.map((chunk, index) => (
                        <a 
                            key={index} 
                            href={chunk.web?.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="block p-2 bg-black/5 dark:bg-white/5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                        >
                            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 truncate">{chunk.web?.title || 'Fonte desconhecida'}</p>
                            <p className="text-xs text-gray-500 truncate">{chunk.web?.uri}</p>
                        </a>
                    ))}
                </div>
            </div>
        )}
    </div>
);

export const CodeView: React.FC<{ content: string }> = ({ content }) => (
     <div className="w-full h-full p-4 bg-black/80 text-gray-100 dark:text-gray-200 font-mono text-sm rounded-lg overflow-auto">
        <pre><code>{content}</code></pre>
    </div>
);


export const ColorPaletteView: React.FC<{ content: any }> = ({ content }) => (
    <div className="p-6 w-full max-w-lg mx-auto">
        <h3 className="text-2xl font-bold mb-2 text-center text-gray-800 dark:text-gray-100">{content.paletteName}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 text-center">{content.description}</p>
        <div className="flex flex-col sm:flex-row gap-2">
            {content.colors.map((color: { hex: string, name: string }) => (
                <div key={color.hex} className="flex-1 flex flex-col items-center p-2 bg-black/5 dark:bg-white/5 rounded-lg">
                    <div className="w-full h-24 rounded-md border border-black/10" style={{ backgroundColor: color.hex }}></div>
                    <p className="font-semibold text-sm mt-2 text-gray-800 dark:text-gray-200">{color.name}</p>
                    <p className="text-xs text-gray-500">{color.hex}</p>
                </div>
            ))}
        </div>
    </div>
);

export const PersonaView: React.FC<{ content: any }> = ({ content }) => (
    <div className="p-6 bg-black/5 dark:bg-white/5 rounded-lg w-full max-w-md mx-auto border border-black/10 dark:border-white/10">
        <div className="text-center mb-4">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{content.name}, {content.age}</h3>
            <p className="text-[var(--accent-blue)] font-semibold">{content.role}</p>
        </div>
        <p className="text-sm italic text-center mb-4 p-3 bg-white dark:bg-black/20 rounded-md text-gray-700 dark:text-gray-300">"{content.bio}"</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300">
            <div>
                <h4 className="font-bold mb-2 text-green-600 dark:text-green-400">Objetivos</h4>
                <ul className="list-disc list-inside space-y-1">
                    {content.goals.map((goal: string, index: number) => <li key={index}>{goal}</li>)}
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-2 text-red-600 dark:text-red-400">Frustrações</h4>
                <ul className="list-disc list-inside space-y-1">
                    {content.frustrations.map((frustration: string, index: number) => <li key={index}>{frustration}</li>)}
                </ul>
            </div>
        </div>
    </div>
);

export const SeoOptimizerView: React.FC<{ content: any }> = ({ content }) => (
    <ViewContainer title="Análise de SEO">
        <Section title="Análise e Recomendações">
             <p className="text-sm">{content.analysis}</p>
        </Section>
        <Section title="Palavras-chave">
             <p className="text-sm"><span className="font-semibold text-gray-500 dark:text-gray-400">Primária:</span> {content.primaryKeyword}</p>
             <p className="text-sm"><span className="font-semibold text-gray-500 dark:text-gray-400">Secundárias:</span> {content.secondaryKeywords.join(', ')}</p>
        </Section>
        <Section title="Sugestões de Otimização">
             <div className="p-3 bg-black/5 dark:bg-white/5 rounded">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Título Sugerido</p>
                <p className="text-sm font-semibold">{content.suggestedTitle}</p>
             </div>
             <div className="p-3 bg-black/5 dark:bg-white/5 rounded">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Meta Descrição Sugerida</p>
                <p className="text-sm">{content.suggestedMetaDescription}</p>
             </div>
        </Section>
    </ViewContainer>
);

export const UiUxWriterView: React.FC<{ content: any }> = ({ content }) => (
    <ViewContainer title={`Sugestões de Microcopy para: ${content.component}`}>
         {content.suggestions.map((sug: any, index: number) => (
            <div key={index} className="p-4 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-lg">
                <p className="text-sm mb-2"><span className="font-bold text-gray-600 dark:text-gray-400">Título: </span>{sug.title}</p>
                <p className="text-sm mb-2"><span className="font-bold text-gray-600 dark:text-gray-400">Corpo: </span>{sug.body}</p>
                <p className="text-sm mb-3 flex items-center gap-2"><span className="font-bold text-gray-600 dark:text-gray-400">CTA: </span><span className="bg-[var(--accent-blue)] text-[var(--accent-text)] text-xs font-bold py-1 px-2 rounded">{sug.cta}</span></p>
                <p className="text-xs italic text-gray-500 dark:text-gray-400 border-l-2 border-gray-300 dark:border-gray-500/30 pl-2">{sug.rationale}</p>
            </div>
         ))}
    </ViewContainer>
);

export const PitchView: React.FC<{ content: any }> = ({ content }) => (
    <ViewContainer title={content.title}>
        <p className="text-center text-lg italic text-gray-500 mb-4">"{content.tagline}"</p>
        <Section title="O Problema">
            <p>{content.problem}</p>
        </Section>
        <Section title="Nossa Solução">
            <p>{content.solution}</p>
        </Section>
         <Section title="Público-alvo">
            <p>{content.targetAudience}</p>
        </Section>
        <div className="text-center pt-4">
            <button className="btn-primary text-sm py-2 px-6 rounded-lg transition-transform hover:scale-105">{content.callToAction}</button>
        </div>
    </ViewContainer>
);

export const MarketAnalysisView: React.FC<{ content: any }> = ({ content }) => (
    <ViewContainer title="Análise de Mercado">
        <Section title="Resumo do Mercado">
            <p>{content.marketSummary}</p>
        </Section>
        <Section title="Principais Tendências">
            <ul className="list-disc list-inside space-y-1">{content.keyTrends.map((trend: string, i: number) => <li key={i}>{trend}</li>)}</ul>
        </Section>
         <Section title="Competidores">
            {content.competitors.map((c: any, i: number) => (
                <div key={i} className="p-3 bg-black/5 dark:bg-white/5 rounded-md mt-2">
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{c.name}</p>
                    <p><span className="font-bold text-green-600 dark:text-green-400">Forças:</span> {c.strengths}</p>
                    <p><span className="font-bold text-red-600 dark:text-red-400">Fraquezas:</span> {c.weaknesses}</p>
                </div>
            ))}
        </Section>
        <Section title="Oportunidades">
            <ul className="list-disc list-inside space-y-1">{content.opportunities.map((opp: string, i: number) => <li key={i}>{opp}</li>)}</ul>
        </Section>
    </ViewContainer>
);

export const GameMechanicView: React.FC<{ content: any }> = ({ content }) => (
    <ViewContainer title={`Mecânica: ${content.mechanicName}`}>
        <p className="text-center text-md italic text-gray-500 mb-4">"{content.concept}"</p>
        <Section title="Core Loop">
             <p>{content.coreLoop}</p>
        </Section>
        <Section title="Ações do Jogador">
            <ul className="list-disc list-inside space-y-1">{content.playerActions.map((action: string, i: number) => <li key={i}>{action}</li>)}</ul>
        </Section>
        <Section title="Regras Principais">
            <ul className="list-disc list-inside space-y-1">{content.rules.map((rule: string, i: number) => <li key={i}>{rule}</li>)}</ul>
        </Section>
    </ViewContainer>
);

export const QuestView: React.FC<{ content: any }> = ({ content }) => (
     <ViewContainer title={`Quest: ${content.questTitle}`}>
        <div className="text-center text-sm text-gray-600 dark:text-gray-400 mb-4 bg-black/5 dark:bg-white/5 p-3 rounded-lg">
            <p><strong>Missão de:</strong> {content.questGiver}</p>
            <p><strong>Objetivo:</strong> {content.objective}</p>
        </div>
        <Section title="Passos da Missão">
            <ol className="list-decimal list-inside space-y-1">
                {content.keySteps.map((step: string, i: number) => <li key={i}>{step}</li>)}
            </ol>
        </Section>
         <Section title="Recompensa">
             <p className="font-semibold text-yellow-600 dark:text-yellow-400">{content.reward}</p>
        </Section>
    </ViewContainer>
);

export const LearningAssistantView: React.FC<{ content: any }> = ({ content }) => {
    const [showAnswers, setShowAnswers] = useState<boolean[]>(Array(content.questions.length).fill(false));

    const toggleAnswer = (index: number) => {
        const newShowAnswers = [...showAnswers];
        newShowAnswers[index] = !newShowAnswers[index];
        setShowAnswers(newShowAnswers);
    };

    return (
        <ViewContainer title={`Quiz: ${content.topic}`}>
            {content.questions.map((q: any, i: number) => (
                <div key={i} className="p-4 border-b border-black/10 dark:border-white/10 last:border-b-0">
                    <p className="font-semibold mb-2 text-gray-800 dark:text-gray-200">{i + 1}. {q.question}</p>
                    <div className="space-y-1 mb-2">
                        {q.options.map((opt: string, optIndex: number) => (
                            <div key={optIndex} className={`p-2 rounded text-sm ${showAnswers[i] && optIndex === q.correctAnswerIndex ? 'bg-green-100 dark:bg-green-500/20 font-bold' : 'bg-black/5 dark:bg-white/5'}`}>
                                {String.fromCharCode(65 + optIndex)}. {opt}
                            </div>
                        ))}
                    </div>
                    <button onClick={() => toggleAnswer(i)} className="text-xs text-blue-500 hover:underline">
                        {showAnswers[i] ? 'Esconder Resposta' : 'Mostrar Resposta'}
                    </button>
                    {showAnswers[i] && (
                        <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-500/10 rounded text-xs">
                            <p className="font-bold text-blue-700 dark:text-blue-300">Explicação:</p>
                            <p>{q.explanation}</p>
                        </div>
                    )}
                </div>
            ))}
        </ViewContainer>
    );
};

export const BrandIdentityView: React.FC<{ content: any }> = ({ content }) => (
    <ViewContainer title={`Identidade Visual para: ${content.brandName}`}>
        <p className="text-center text-lg italic text-gray-500 mb-4">"{content.tagline}"</p>
        <Section title="Conceito do Logo">
            <p>{content.logoConcept}</p>
        </Section>
        <Section title="Paleta de Cores">
            <div className="flex gap-4">
                <div className="flex-1 text-center">
                    <div className="w-full h-16 rounded" style={{ backgroundColor: content.colorPalette.primary }}></div>
                    <p className="text-xs mt-1">Primária ({content.colorPalette.primary})</p>
                </div>
                <div className="flex-1 text-center">
                    <div className="w-full h-16 rounded" style={{ backgroundColor: content.colorPalette.secondary }}></div>
                    <p className="text-xs mt-1">Secundária ({content.colorPalette.secondary})</p>
                </div>
                <div className="flex-1 text-center">
                    <div className="w-full h-16 rounded" style={{ backgroundColor: content.colorPalette.accent }}></div>
                    <p className="text-xs mt-1">Destaque ({content.colorPalette.accent})</p>
                </div>
            </div>
        </Section>
        <Section title="Sugestão de Fontes">
            <div>
                <p className="text-gray-500 dark:text-gray-400 text-xs">TÍTULOS</p>
                <p className="text-2xl" style={{ fontFamily: content.fontPairing.heading, WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale" }}>{content.fontPairing.heading}</p>
            </div>
             <div>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-2">CORPO DE TEXTO</p>
                <p style={{ fontFamily: content.fontPairing.body, WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale" }}>{content.fontPairing.body}</p>
            </div>
        </Section>
    </ViewContainer>
);

export const FontGeneratorView: React.FC<{ content: any }> = ({ content }) => (
     <ViewContainer title={`Conceito de Fonte: ${content.fontName}`}>
        <p className="text-center text-lg italic text-gray-500 mb-4">Uma fonte {content.category}.</p>
         <Section title="Descrição">
            <p>{content.description}</p>
        </Section>
        <Section title="Características Principais">
             <ul className="list-disc list-inside space-y-1">{content.characteristics.map((c: string, i: number) => <li key={i}>{c}</li>)}</ul>
        </Section>
    </ViewContainer>
);
