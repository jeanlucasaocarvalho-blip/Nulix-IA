
import React, { useState } from 'react';
import type { 
    ToolOptions, CreateFunction, EditFunction, FunctionCardType, AspectRatio, ImageQuality, CameraAngle, Lighting,
    TextAudience, TextFormat,
    PromptComplexity, PromptLanguage, DialogueScenario, DialogueTone, AnalysisDepth, StoryboardDetail, ColorHarmony, UIComponentType, UITone, 
    FontWeight, FontContrast, CodeLanguage, CodePurpose, BrandArchetype, PitchFormat, AnalysisFocus, TargetPlatform, GameGenre, QuestType, 
    WorldGenre, ExperienceFormat, MeditationFocus, QuestionType, DifficultyLevel, PromptStyle, DialogueFormat, ToneSuggestionScope, StoryboardStyle, ColorInspiration, UIVerbosity, FontStyle, CodeExplanationLevel, BrandVoice, PitchAudience, MarketReportStyle, KeywordDensity, MechanicNovelty, QuestComplexity, WorldScope, NarrativeComplexity, MeditationStyle, LearningStyle
} from '../types';
import { 
    ART_STYLES, EDIT_FUNCTIONS, ASPECT_RATIOS, IMAGE_QUALITY_OPTIONS, TEXT_STYLES, 
    CAMERA_ANGLES, LIGHTING_STYLES, TEXT_AUDIENCES, TEXT_FORMATS, PROMPT_COMPLEXITIES, PROMPT_LANGUAGES, DIALOGUE_SCENARIOS, 
    DIALOGUE_TONES, ANALYSIS_DEPTHS, STORYBOARD_DETAILS, COLOR_HARMONIES, UI_COMPONENT_TYPES, UI_TONES, FONT_WEIGHTS, FONT_CONTRASTS, 
    CODE_LANGUAGES, CODE_PURPOSES, BRAND_ARCHETYPES, PITCH_FORMATS, ANALYSIS_FOCUSES, TARGET_PLATFORMS, GAME_GENRES, QUEST_TYPES, 
    WORLD_GENRES, EXPERIENCE_FORMATS, MEDITATION_FOCUSES, QUESTION_TYPES, DIFFICULTY_LEVELS,
    PROMPT_STYLES, DIALOGUE_FORMATS, TONE_SUGGESTION_SCOPES, STORYBOARD_STYLES, COLOR_INSPIRATIONS, UI_VERBOSITIES, FONT_STYLES,
    CODE_EXPLANATION_LEVELS, BRAND_VOICES, PITCH_AUDIENCES, MARKET_REPORT_STYLES, KEYWORD_DENSITIES, MECHANIC_NOVELTIES,
    QUEST_COMPLEXITIES, WORLD_SCOPES, NARRATIVE_COMPLEXITIES, MEDITATION_STYLES, LEARNING_STYLES
} from '../constants';
import { fileToBase64 } from '../services/geminiService';

interface CustomizerProps {
  toolOptions: ToolOptions;
  onToolOptionChange: (key: keyof ToolOptions, value: any) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
  onRandomizeSeed: () => void;
  theme: 'dark' | 'light';
  handleFileUpload: (file: File, key: keyof ToolOptions) => Promise<void>;
}

// --- Helper Components ---
const FunctionCard: React.FC<{ card: FunctionCardType; isActive: boolean; onClick: () => void; }> = ({ card, isActive, onClick }) => (
    <div
        data-function={card.id}
        className={`p-3 rounded-lg text-center cursor-pointer transition-all duration-200 ${isActive ? 'bg-[var(--accent-blue)] text-[var(--accent-text)] font-bold shadow-lg' : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'}`}
        onClick={onClick}
    >
        <div className="text-xl mb-1">{card.icon}</div>
        <div className="font-semibold text-xs">{card.name}</div>
    </div>
);

const SectionTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <h2 className={`text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2 ${className}`}>{children}</h2>
);

const modernInputClasses = "w-full form-input p-2 rounded-lg text-sm";
const twoColGrid = "grid grid-cols-2 gap-4";

const MultiImageUploadArea: React.FC<{
    title: string;
    imageKey: keyof ToolOptions;
    maxImages: number;
    toolOptions: ToolOptions;
    onToolOptionChange: (key: keyof ToolOptions, value: any) => void;
}> = ({ title, imageKey, maxImages, toolOptions, onToolOptionChange }) => {
    const images = (toolOptions[imageKey] as string[]) || [];
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFileSelect = async (files: FileList | null) => {
        if (!files) return;
        const currentImages = [...images];
        for (let i = 0; i < files.length; i++) {
            if (currentImages.length >= maxImages) break;
            const file = files[i];
            try {
                const { base64 } = await fileToBase64(file);
                currentImages.push(base64);
            } catch (error) {
                console.error("Error converting file to base64", error);
            }
        }
        onToolOptionChange(imageKey, currentImages.slice(0, maxImages));
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        handleFileSelect(e.dataTransfer.files);
    };

    const removeImage = (index: number) => {
        const newImages = [...images];
        newImages.splice(index, 1);
        onToolOptionChange(imageKey, newImages);
    };
    
    return (
        <div>
            <SectionTitle>{title} (Até {maxImages})</SectionTitle>
            <div 
                className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-center cursor-pointer hover:border-[var(--accent-blue)] transition-colors min-h-[120px] flex items-center justify-center"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                <input 
                    type="file" 
                    accept="image/*" 
                    multiple 
                    ref={fileInputRef} 
                    className="hidden" 
                    onChange={(e) => handleFileSelect(e.target.files)} 
                />
                {images.length === 0 ? (
                    <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <p className="font-semibold mt-2 text-sm text-gray-700 dark:text-gray-300">Clique ou arraste imagens</p>
                        <p className="text-xs text-gray-500">PNG, JPG, WebP</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {images.map((image, index) => (
                            <div key={index} className="relative group aspect-square">
                                <img src={`data:image/jpeg;base64,${image}`} alt={`Upload preview ${index + 1}`} className="w-full h-full object-cover rounded-md" />
                                <button 
                                    onClick={(e) => { e.stopPropagation(); removeImage(index); }} 
                                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    &times;
                                </button>
                            </div>
                        ))}
                         {images.length < maxImages && (
                            <div className="aspect-square flex items-center justify-center bg-black/5 dark:bg-white/5 rounded-md hover:bg-black/10 dark:hover:bg-white/10">
                                <span className="text-2xl text-gray-400">+</span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// --- Customizer Components ---

export const ImageToolsCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange, onRandomizeSeed, handleFileUpload }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleRandomStyle = () => {
        const stylableFunctions = ART_STYLES.filter(s => s.id !== 'free' && s.id !== 'custom');
        const randomStyle = stylableFunctions[Math.floor(Math.random() * stylableFunctions.length)];
        onToolOptionChange('createFunction', randomStyle.id);
        setSearchTerm('');
    };

    const filteredArtStyles = ART_STYLES.filter(style =>
        style.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const ReferenceImageUpload = () => (
         <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Imagem de Referência (Opcional)</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg cursor-pointer hover:border-[var(--accent-blue)] transition-colors" onClick={() => document.getElementById('reference-image-upload')?.click()}>
                <input type="file" accept="image/*" id="reference-image-upload" className="hidden" onChange={(e) => e.target.files && handleFileUpload(e.target.files[0], 'referenceImage')} />
                {toolOptions.referenceImage ? (
                    <div className="relative group">
                        <img src={`data:image/jpeg;base64,${toolOptions.referenceImage}`} alt="Reference Preview" className="h-20 object-cover rounded-md" />
                        <button onClick={(e) => { e.stopPropagation(); onToolOptionChange('referenceImage', null); }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">X</button>
                    </div>
                ) : (
                    <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <p className="text-xs text-gray-500">Clique para enviar</p>
                    </div>
                )}
            </div>
        </div>
    );

    return (
         <div className="space-y-4">
            <details className="space-y-3" open>
                <summary className="cursor-pointer text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 list-none">
                    <SectionTitle>Opções Avançadas</SectionTitle>
                </summary>
                <div className="space-y-4 pt-2">
                    <ReferenceImageUpload />
                    <div>
                        <label htmlFor="negativePrompt" className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Prompt Negativo</label>
                        <textarea id="negativePrompt" value={toolOptions.negativePrompt} onChange={(e) => onToolOptionChange('negativePrompt', e.target.value)} placeholder="Ex: texto, marcas d'água, baixa qualidade" className={`${modernInputClasses} h-20`} />
                    </div>
                    <div className={twoColGrid}>
                        <div>
                            <label htmlFor="seed" className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Seed</label>
                            <div className="flex items-center gap-2">
                                <input type="text" id="seed" value={toolOptions.seed} onChange={(e) => onToolOptionChange('seed', e.target.value)} placeholder="Aleatório" className={`${modernInputClasses}`} />
                                <button onClick={onRandomizeSeed} title="Gerar seed aleatória" className="p-2 bg-black/5 dark:bg-white/5 rounded-lg text-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors">🎲</button>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="imageQuality" className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Qualidade da Imagem</label>
                            <select id="imageQuality" value={toolOptions.imageQuality} onChange={(e) => onToolOptionChange('imageQuality', e.target.value as ImageQuality)} className={`${modernInputClasses}`}>
                                {IMAGE_QUALITY_OPTIONS.map(opt => <option key={opt.id} value={opt.id}>{opt.name}</option>)}
                            </select>
                        </div>
                    </div>
                     <div className={twoColGrid}>
                         <div>
                            <label htmlFor="cameraAngle" className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Ângulo da Câmera</label>
                            <select id="cameraAngle" value={toolOptions.cameraAngle} onChange={(e) => onToolOptionChange('cameraAngle', e.target.value as CameraAngle)} className={`${modernInputClasses}`}>
                                {CAMERA_ANGLES.map(opt => <option key={opt.id} value={opt.id}>{opt.name}</option>)}
                            </select>
                        </div>
                         <div>
                            <label htmlFor="lighting" className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Iluminação</label>
                            <select id="lighting" value={toolOptions.lighting} onChange={(e) => onToolOptionChange('lighting', e.target.value as Lighting)} className={`${modernInputClasses}`}>
                                {LIGHTING_STYLES.map(opt => <option key={opt.id} value={opt.id}>{opt.name}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="chaos" className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Caos / Criatividade: {toolOptions.chaos}</label>
                        <input type="range" id="chaos" value={toolOptions.chaos} onChange={(e) => onToolOptionChange('chaos', parseInt(e.target.value))} min="0" max="100" step="25" className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                    </div>
                </div>
            </details>
            <div className="space-y-4">
                <div>
                    <div className="flex justify-between items-center mb-2">
                    <SectionTitle>Estilo de Arte</SectionTitle>
                    <button onClick={handleRandomStyle} title="Selecionar estilo aleatório" className="text-lg text-gray-500 dark:text-gray-400 hover:text-[var(--accent-blue)] transition-colors">🪄</button>
                    </div>
                    <input
                        type="text" placeholder="Pesquisar estilo..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                        className={`${modernInputClasses} mb-2`}
                    />
                    <select
                        value={toolOptions.createFunction} onChange={(e) => onToolOptionChange('createFunction', e.target.value as CreateFunction)}
                        className={`${modernInputClasses}`}
                    >
                        {filteredArtStyles.map(style => (<option key={style.id} value={style.id}>{style.name}</option>))}
                    </select>
                </div>
                <div>
                    <SectionTitle>Proporção</SectionTitle>
                    <div className="grid grid-cols-5 gap-2 mt-2">
                        {ASPECT_RATIOS.map(ratio => (
                            <button
                                key={ratio.id} onClick={() => onToolOptionChange('aspectRatio', ratio.id)}
                                className={`py-2 px-1 text-xs rounded-md font-semibold transition-colors ${toolOptions.aspectRatio === ratio.id ? 'bg-[var(--accent-blue)] text-[var(--accent-text)]' : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'}`}
                                title={ratio.name}
                            >
                                {ratio.id}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export const EditToolCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange, setPrompt, handleFileUpload }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const EditReferenceImageUpload = () => (
         <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Imagem de Referência/Estilo (Opcional)</label>
            <p className="text-xs text-gray-500 mb-2">Use para guiar a IA, por exemplo, para aplicar um estilo ou adicionar um objeto parecido.</p>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg cursor-pointer hover:border-[var(--accent-blue)] transition-colors" onClick={() => document.getElementById('edit-reference-image-upload')?.click()}>
                <input type="file" accept="image/*" id="edit-reference-image-upload" className="hidden" onChange={(e) => e.target.files && handleFileUpload(e.target.files[0], 'editReferenceImage')} />
                {toolOptions.editReferenceImage ? (
                    <div className="relative group">
                        <img src={`data:image/jpeg;base64,${toolOptions.editReferenceImage}`} alt="Reference Preview" className="h-20 object-cover rounded-md" />
                        <button onClick={(e) => { e.stopPropagation(); onToolOptionChange('editReferenceImage', null); }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">X</button>
                    </div>
                ) : (
                    <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <p className="text-xs text-gray-500">Enviar exemplo</p>
                    </div>
                )}
            </div>
        </div>
    );
    
    return (
         <div className="space-y-4">
            <MultiImageUploadArea
                title="Imagens para Editar"
                imageKey="editImages"
                maxImages={5}
                toolOptions={toolOptions}
                onToolOptionChange={onToolOptionChange}
            />

            <EditReferenceImageUpload />

            <div className="space-y-3">
                <SectionTitle>Ferramentas de Edição</SectionTitle>
                <div className="grid grid-cols-4 md:grid-cols-4 gap-2">
                    {EDIT_FUNCTIONS.map(card => <FunctionCard key={card.id} card={card} isActive={toolOptions.editFunction === card.id} onClick={() => onToolOptionChange('editFunction', card.id as EditFunction)} />)}
                </div>
            </div>
            {toolOptions.editFunction === 'style' && (
                <div className="space-y-2 pt-4 border-t border-black/10 dark:border-white/10">
                    <SectionTitle>Estilos de Arte</SectionTitle>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Selecione um estilo para preencher a instrução principal, ou descreva o seu próprio.</p>
                    <input
                        type="text" placeholder="Pesquisar estilo..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                        className={`${modernInputClasses}`}
                    />
                    <select
                        value={""} // Uncontrolled, just used for firing onChange
                        onChange={(e) => {
                            if (e.target.value) setPrompt(e.target.value);
                        }}
                        className={`${modernInputClasses}`}
                    >
                        <option value="">Selecione um estilo...</option>
                        {ART_STYLES.filter(style => style.name.toLowerCase().includes(searchTerm.toLowerCase())).map(style => (
                            <option key={style.id} value={style.name}>{style.name}</option>
                        ))}
                    </select>
                </div>
            )}
        </div>
    )
}

export const TextToolCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Estilo do Texto</label>
                <select value={toolOptions.textStyle} onChange={(e) => onToolOptionChange('textStyle', e.target.value)} className={`${modernInputClasses}`}>
                    {TEXT_STYLES.map(opt => <option key={opt.id} value={opt.id}>{opt.name}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Público-alvo</label>
                <select value={toolOptions.textAudience} onChange={(e) => onToolOptionChange('textAudience', e.target.value as TextAudience)} className={`${modernInputClasses}`}>
                    {TEXT_AUDIENCES.map(opt => <option key={opt.id} value={opt.id}>{opt.name}</option>)}
                </select>
            </div>
        </div>
         <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Formato</label>
            <select value={toolOptions.textFormat} onChange={(e) => onToolOptionChange('textFormat', e.target.value as TextFormat)} className={`${modernInputClasses}`}>
                {TEXT_FORMATS.map(opt => <option key={opt.id} value={opt.id}>{opt.name}</option>)}
            </select>
        </div>
    </div>
);

export const PromptGenCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className={twoColGrid}>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Complexidade</label><select value={toolOptions.promptComplexity} onChange={e => onToolOptionChange('promptComplexity', e.target.value as PromptComplexity)} className={`${modernInputClasses}`}>{PROMPT_COMPLEXITIES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Estilo</label><select value={toolOptions.promptStyle} onChange={e => onToolOptionChange('promptStyle', e.target.value as PromptStyle)} className={`${modernInputClasses}`}>{PROMPT_STYLES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const DialogueSimulatorCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Cenário</label><select value={toolOptions.dialogueScenario} onChange={e => onToolOptionChange('dialogueScenario', e.target.value as DialogueScenario)} className={`${modernInputClasses}`}>{DIALOGUE_SCENARIOS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Tom</label><select value={toolOptions.dialogueTone} onChange={e => onToolOptionChange('dialogueTone', e.target.value as DialogueTone)} className={`${modernInputClasses}`}>{DIALOGUE_TONES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Formato</label><select value={toolOptions.dialogueFormat} onChange={e => onToolOptionChange('dialogueFormat', e.target.value as DialogueFormat)} className={`${modernInputClasses}`}>{DIALOGUE_FORMATS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Nº de Personagens: {toolOptions.dialogueCharacters}</label><input type="range" min="1" max="5" value={toolOptions.dialogueCharacters} onChange={e => onToolOptionChange('dialogueCharacters', parseInt(e.target.value))} className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer" /></div>
    </div>
);

export const ToneAnalyzerCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className={twoColGrid}>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Profundidade</label><select value={toolOptions.analysisDepth} onChange={e => onToolOptionChange('analysisDepth', e.target.value as AnalysisDepth)} className={`${modernInputClasses}`}>{ANALYSIS_DEPTHS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Sugestões</label><select value={toolOptions.toneSuggestionScope} onChange={e => onToolOptionChange('toneSuggestionScope', e.target.value as ToneSuggestionScope)} className={`${modernInputClasses}`}>{TONE_SUGGESTION_SCOPES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const StoryboardCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Detalhe</label><select value={toolOptions.storyboardDetail} onChange={e => onToolOptionChange('storyboardDetail', e.target.value as StoryboardDetail)} className={`${modernInputClasses}`}>{STORYBOARD_DETAILS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Estilo</label><select value={toolOptions.storyboardStyle} onChange={e => onToolOptionChange('storyboardStyle', e.target.value as StoryboardStyle)} className={`${modernInputClasses}`}>{STORYBOARD_STYLES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Nº de Painéis: {toolOptions.storyboardPanels}</label><input type="range" min="3" max="12" value={toolOptions.storyboardPanels} onChange={e => onToolOptionChange('storyboardPanels', parseInt(e.target.value))} className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer" /></div>
    </div>
);

export const ColorPaletteCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Harmonia</label><select value={toolOptions.colorHarmony} onChange={e => onToolOptionChange('colorHarmony', e.target.value as ColorHarmony)} className={`${modernInputClasses}`}>{COLOR_HARMONIES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Inspiração</label><select value={toolOptions.colorInspiration} onChange={e => onToolOptionChange('colorInspiration', e.target.value as ColorInspiration)} className={`${modernInputClasses}`}>{COLOR_INSPIRATIONS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Nº de Cores: {toolOptions.colorCount}</label><input type="range" min="3" max="7" value={toolOptions.colorCount} onChange={e => onToolOptionChange('colorCount', parseInt(e.target.value))} className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer" /></div>
    </div>
);

export const UiUxWriterCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Componente</label><select value={toolOptions.uiComponentType} onChange={e => onToolOptionChange('uiComponentType', e.target.value as UIComponentType)} className={`${modernInputClasses}`}>{UI_COMPONENT_TYPES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Tom</label><select value={toolOptions.uiTone} onChange={e => onToolOptionChange('uiTone', e.target.value as UITone)} className={`${modernInputClasses}`}>{UI_TONES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Verbosidade</label><select value={toolOptions.uiVerbosity} onChange={e => onToolOptionChange('uiVerbosity', e.target.value as UIVerbosity)} className={`${modernInputClasses}`}>{UI_VERBOSITIES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const FontGeneratorCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Estilo</label><select value={toolOptions.fontStyle} onChange={e => onToolOptionChange('fontStyle', e.target.value as FontStyle)} className={`${modernInputClasses}`}>{FONT_STYLES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Peso</label><select value={toolOptions.fontWeight} onChange={e => onToolOptionChange('fontWeight', e.target.value as FontWeight)} className={`${modernInputClasses}`}>{FONT_WEIGHTS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Contraste</label><select value={toolOptions.fontContrast} onChange={e => onToolOptionChange('fontContrast', e.target.value as FontContrast)} className={`${modernInputClasses}`}>{FONT_CONTRASTS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const CreativeCoderCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Linguagem</label><select value={toolOptions.codeLanguage} onChange={e => onToolOptionChange('codeLanguage', e.target.value as CodeLanguage)} className={`${modernInputClasses}`}>{CODE_LANGUAGES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Propósito</label><select value={toolOptions.codePurpose} onChange={e => onToolOptionChange('codePurpose', e.target.value as CodePurpose)} className={`${modernInputClasses}`}>{CODE_PURPOSES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Explicação</label><select value={toolOptions.codeExplanationLevel} onChange={e => onToolOptionChange('codeExplanationLevel', e.target.value as CodeExplanationLevel)} className={`${modernInputClasses}`}>{CODE_EXPLANATION_LEVELS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const BrandIdentityCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Arquétipo</label><select value={toolOptions.brandArchetype} onChange={e => onToolOptionChange('brandArchetype', e.target.value as BrandArchetype)} className={`${modernInputClasses}`}>{BRAND_ARCHETYPES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Voz da Marca</label><select value={toolOptions.brandVoice} onChange={e => onToolOptionChange('brandVoice', e.target.value as BrandVoice)} className={`${modernInputClasses}`}>{BRAND_VOICES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Indústria/Setor</label><input type="text" value={toolOptions.brandIndustry} onChange={e => onToolOptionChange('brandIndustry', e.target.value)} placeholder="Ex: tecnologia, moda, alimentos" className={`${modernInputClasses}`} /></div>
    </div>
);

export const PitchWriterCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className={twoColGrid}>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Formato</label><select value={toolOptions.pitchFormat} onChange={e => onToolOptionChange('pitchFormat', e.target.value as PitchFormat)} className={`${modernInputClasses}`}>{PITCH_FORMATS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Público</label><select value={toolOptions.pitchAudience} onChange={e => onToolOptionChange('pitchAudience', e.target.value as PitchAudience)} className={`${modernInputClasses}`}>{PITCH_AUDIENCES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const MarketAnalyzerCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className={twoColGrid}>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Foco</label><select value={toolOptions.analysisFocus} onChange={e => onToolOptionChange('analysisFocus', e.target.value as AnalysisFocus)} className={`${modernInputClasses}`}>{ANALYSIS_FOCUSES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Estilo do Relatório</label><select value={toolOptions.marketReportStyle} onChange={e => onToolOptionChange('marketReportStyle', e.target.value as MarketReportStyle)} className={`${modernInputClasses}`}>{MARKET_REPORT_STYLES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const PersonaCreatorCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Nível de Detalhe</label><select value={toolOptions.personaDetailLevel} onChange={e => onToolOptionChange('personaDetailLevel', e.target.value as 'essential' | 'comprehensive')} className={`${modernInputClasses}`}><option value="essential">Essencial</option><option value="comprehensive">Abrangente</option></select></div>
);

export const SeoOptimizerCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className={twoColGrid}>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Plataforma</label><select value={toolOptions.targetPlatform} onChange={e => onToolOptionChange('targetPlatform', e.target.value as TargetPlatform)} className={`${modernInputClasses}`}>{TARGET_PLATFORMS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Densidade (Keyword)</label><select value={toolOptions.keywordDensity} onChange={e => onToolOptionChange('keywordDensity', e.target.value as KeywordDensity)} className={`${modernInputClasses}`}>{KEYWORD_DENSITIES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const GameMechanicCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className={twoColGrid}>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Gênero do Jogo</label><select value={toolOptions.gameGenre} onChange={e => onToolOptionChange('gameGenre', e.target.value as GameGenre)} className={`${modernInputClasses}`}>{GAME_GENRES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Novidade</label><select value={toolOptions.mechanicNovelty} onChange={e => onToolOptionChange('mechanicNovelty', e.target.value as MechanicNovelty)} className={`${modernInputClasses}`}>{MECHANIC_NOVELTIES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const QuestGeneratorCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className={twoColGrid}>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Tipo de Missão</label><select value={toolOptions.questType} onChange={e => onToolOptionChange('questType', e.target.value as QuestType)} className={`${modernInputClasses}`}>{QUEST_TYPES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Complexidade</label><select value={toolOptions.questComplexity} onChange={e => onToolOptionChange('questComplexity', e.target.value as QuestComplexity)} className={`${modernInputClasses}`}>{QUEST_COMPLEXITIES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const WorldBuilderCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className={twoColGrid}>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Gênero do Mundo</label><select value={toolOptions.worldGenre} onChange={e => onToolOptionChange('worldGenre', e.target.value as WorldGenre)} className={`${modernInputClasses}`}>{WORLD_GENRES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Escopo</label><select value={toolOptions.worldScope} onChange={e => onToolOptionChange('worldScope', e.target.value as WorldScope)} className={`${modernInputClasses}`}>{WORLD_SCOPES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const InteractiveCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className={twoColGrid}>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Formato</label><select value={toolOptions.experienceFormat} onChange={e => onToolOptionChange('experienceFormat', e.target.value as ExperienceFormat)} className={`${modernInputClasses}`}>{EXPERIENCE_FORMATS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Complexidade Narrativa</label><select value={toolOptions.narrativeComplexity} onChange={e => onToolOptionChange('narrativeComplexity', e.target.value as NarrativeComplexity)} className={`${modernInputClasses}`}>{NARRATIVE_COMPLEXITIES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const ExperimentalCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Combinação de Mídias</label><input type="text" value={toolOptions.mediaCombination} onChange={e => onToolOptionChange('mediaCombination', e.target.value)} placeholder="Ex: imagem + áudio, texto + vídeo" className={`${modernInputClasses}`} /></div>
);

export const MeditationScriptCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Foco</label><select value={toolOptions.meditationFocus} onChange={e => onToolOptionChange('meditationFocus', e.target.value as MeditationFocus)} className={`${modernInputClasses}`}>{MEDITATION_FOCUSES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Estilo</label><select value={toolOptions.meditationStyle} onChange={e => onToolOptionChange('meditationStyle', e.target.value as MeditationStyle)} className={`${modernInputClasses}`}>{MEDITATION_STYLES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Duração (min): {toolOptions.meditationDuration}</label><input type="range" min="2" max="20" value={toolOptions.meditationDuration} onChange={e => onToolOptionChange('meditationDuration', parseInt(e.target.value))} className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer" /></div>
    </div>
);

export const LearningAssistantCustomizer: React.FC<CustomizerProps> = ({ toolOptions, onToolOptionChange }) => (
    <div className="space-y-4">
        <div className={twoColGrid}>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Tipo de Questão</label><select value={toolOptions.questionType} onChange={e => onToolOptionChange('questionType', e.target.value as QuestionType)} className={`${modernInputClasses}`}>{QUESTION_TYPES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Nível de Dificuldade</label><select value={toolOptions.difficultyLevel} onChange={e => onToolOptionChange('difficultyLevel', e.target.value as DifficultyLevel)} className={`${modernInputClasses}`}>{DIFFICULTY_LEVELS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div><label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Estilo de Aprendizado</label><select value={toolOptions.learningStyle} onChange={e => onToolOptionChange('learningStyle', e.target.value as LearningStyle)} className={`${modernInputClasses}`}>{LEARNING_STYLES.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></div>
    </div>
);

export const ResearchAgentCustomizer: React.FC<CustomizerProps> = () => {
    return (
        <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">Esta ferramenta usa a Pesquisa Google para encontrar informações atualizadas. As fontes serão citadas no resultado.</p>
        </div>
    );
};
