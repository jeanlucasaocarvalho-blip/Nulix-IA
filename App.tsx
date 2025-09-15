
import React, { useState, useCallback, useEffect } from 'react';
import { LeftPanel } from './components/LeftPanel';
import { RightPanel } from './components/RightPanel';
import { InfoModal } from './components/InfoModal';
import { InteractiveImageEditor } from './components/InteractiveImageEditor';
import { 
    generateImage, editImage, enhanceImage,
    generateGenericText, generateStructuredContent, groundedSearch,
    personaSchema, colorPaletteSchema, seoOptimizerSchema, uiUxWriterSchema,
    pitchWriterSchema, marketAnalyzerSchema, gameMechanicSchema, questGeneratorSchema,
    learningAssistantSchema, brandIdentitySchema, fontGeneratorSchema
} from './services/geminiService';
import { RANDOM_PROMPTS } from './constants';
import type { 
  Tool, HistoryItem, HistoryItemMetadata,
  ToolOptions
} from './types';

// --- IndexedDB Helper ---
const DB_NAME = 'NulixAIHistoryDB';
const DB_VERSION = 1;
const STORE_NAME = 'historyItems';

const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject("Error opening IndexedDB.");
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
};

const saveItemToDB = async (item: HistoryItem) => {
  try {
    const db = await openDB();
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    store.put(item);
    return new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = (event) => {
        console.error("Transaction error:", transaction.error);
        reject(transaction.error);
      };
    });
  } catch (e) {
    console.error("Error saving to DB:", e);
    if (e instanceof DOMException && e.name === 'QuotaExceededError') {
      throw new Error("A cota de armazenamento foi excedida. Tente limpar o histórico.");
    }
    throw new Error("Failed to save history to IndexedDB");
  }
};


const getItemFromDB = async (id: string): Promise<HistoryItem | undefined> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE_NAME, 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.get(id);
        request.onerror = () => reject("Error fetching item from DB.");
        request.onsuccess = () => resolve(request.result);
    });
};

const getAllItemsFromDB = async (): Promise<HistoryItem[]> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();
    request.onerror = () => reject("Error fetching items from DB.");
    request.onsuccess = () => resolve(request.result.sort((a, b) => parseInt(b.id) - parseInt(a.id)));
  });
};

const deleteItemFromDB = async (id: string) => {
  const db = await openDB();
  return new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);
    request.onerror = () => reject("Error deleting item from DB.");
    request.onsuccess = () => resolve();
  });
}
// --- End IndexedDB Helper ---

const initialToolOptions: ToolOptions = {
  highAccuracyMode: false,
  createFunction: 'free',
  editFunction: 'add-remove',
  aspectRatio: '1:1',
  imageQuality: 'standard',
  textStyle: 'default',
  negativePrompt: '',
  seed: '',
  editImages: [],
  referenceImage: null,
  editReferenceImage: null,
  cameraAngle: 'default',
  lighting: 'default',
  chaos: 0,
  textAudience: 'default',
  textFormat: 'default',
  promptComplexity: 'default',
  promptLanguage: 'default',
  promptStyle: 'default',
  dialogueScenario: 'default',
  dialogueTone: 'default',
  dialogueCharacters: 2,
  dialogueFormat: 'default',
  analysisDepth: 'default',
  toneSuggestionScope: 'default',
  storyboardPanels: 6,
  storyboardDetail: 'default',
  storyboardStyle: 'default',
  colorHarmony: 'default',
  colorCount: 5,
  colorInspiration: 'default',
  uiComponentType: 'default',
  uiTone: 'default',
  uiVerbosity: 'default',
  fontWeight: 'default',
  fontContrast: 'default',
  fontStyle: 'default',
  codeLanguage: 'default',
  codePurpose: 'default',
  codeExplanationLevel: 'default',
  brandArchetype: 'default',
  brandIndustry: '',
  brandVoice: 'default',
  pitchFormat: 'default',
  pitchAudience: 'default',
  analysisFocus: 'default',
  marketReportStyle: 'default',
  personaDetailLevel: 'essential',
  targetPlatform: 'default',
  keywordDensity: 'default',
  gameGenre: 'default',
  mechanicNovelty: 'default',
  questType: 'default',
  questComplexity: 'default',
  worldGenre: 'default',
  worldScope: 'default',
  experienceFormat: 'default',
  narrativeComplexity: 'default',
  mediaCombination: 'image+text',
  meditationFocus: 'default',
  meditationDuration: 5,
  meditationStyle: 'default',
  questionType: 'default',
  difficultyLevel: 'default',
  learningStyle: 'default',
};

// Memoizing panels for performance
const MemoizedLeftPanel = React.memo(LeftPanel);
const MemoizedRightPanel = React.memo(RightPanel);


function App() {
  // --- General App State ---
  const [activeTool, setActiveTool] = useState<Tool>('image');
  const [theme, setTheme] = useState<'dark' | 'light'>(
    (typeof window !== 'undefined' && localStorage.getItem('nulix-theme') === 'light') ? 'light' : 'dark'
  );
  const [prompt, setPrompt] = useState<string>('');
  const [activeHistoryItem, setActiveHistoryItem] = useState<HistoryItem | null>(null);
  const [history, setHistory] = useState<HistoryItemMetadata[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState<boolean>(false);
  const [inpaintingItem, setInpaintingItem] = useState<HistoryItem | null>(null);

  // --- Consolidated Tool Options State ---
  const [toolOptions, setToolOptions] = useState<ToolOptions>(initialToolOptions);

  const handleToolOptionChange = useCallback(<K extends keyof ToolOptions>(key: K, value: ToolOptions[K]) => {
    setToolOptions(prev => ({ ...prev, [key]: value }));
  }, []);

 useEffect(() => {
    const loadHistory = async () => {
        try {
            const items = await getAllItemsFromDB();
            const metadata = items.map(({ imageBase64, textContent, jsonContent, editImages, referenceImage, groundingMetadata, ...meta }) => meta);
            setHistory(metadata);
        } catch (error) {
            console.error("Failed to load history from IndexedDB", error);
            setError("Não foi possível carregar o histórico.");
        }
    };
    loadHistory();
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('nulix-theme', newTheme);
    if (newTheme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  const switchTool = (newTool: Tool) => {
    setActiveHistoryItem(null);
    setPrompt('');
    setError(null);
    setToolOptions(initialToolOptions); // Reset all tool options
    setActiveTool(newTool);

    // Smart defaults for certain tools
    if (newTool === 'design') {
        handleToolOptionChange('createFunction', 'logo');
    } else if (newTool === '3d-model') {
        handleToolOptionChange('createFunction', '3d-model');
    } else {
        handleToolOptionChange('createFunction', 'free');
    }
  };
  
  const handleUpdateHistory = useCallback(async () => {
      try {
        const items = await getAllItemsFromDB();
        const metadata = items.map(({ imageBase64, textContent, jsonContent, editImages, referenceImage, editReferenceImage, groundingMetadata, ...meta }) => meta);
        setHistory(metadata);
      } catch (e) {
          console.error("Failed to update history", e);
          setError("Falha ao atualizar o histórico. O armazenamento pode estar cheio.");
      }
  }, []);

  const handleGenerate = useCallback(async (variationSourceItem: HistoryItem | null = null) => {
    const sourceTool = variationSourceItem?.tool ?? activeTool;
    const source = variationSourceItem ?? { 
        prompt, 
        tool: sourceTool, 
        ...toolOptions
    };

    if (!source.prompt && !['edit', 'colorize', 'image'].includes(source.tool) && !source.referenceImage) {
        setError("Por favor, forneça uma ideia ou instrução."); return;
    }
    if (source.tool === 'edit' && source.editImages?.length === 0) {
        setError("Por favor, envie uma imagem para editar."); return;
    }
    
    setIsLoading(true);
    setError(null);
    setActiveHistoryItem(null);

    // --- Multi-IA Mode Instructions ---
    const highAccuracySystemInstruction = "You are the lead in a multi-agent AI system. Your goal is to produce the most accurate, detailed, and high-quality response possible. Before finalizing your answer, internally review and critique it from multiple perspectives (e.g., a fact-checker, a style editor, a domain expert) to correct any potential errors or omissions.";
    const highAccuracyImagePromptPrefix = "masterpiece, ultra-high quality, meticulous detail, product of a collaborative AI art team, self-corrected for flaws, ";
    const systemInstruction = source.highAccuracyMode ? highAccuracySystemInstruction : undefined;


    try {
      let newHistoryItem: HistoryItem | null = null;
      const itemId = Date.now().toString();
      const commonProps = { id: itemId, prompt: source.prompt, tool: source.tool };
      const optionsToSave = { ...toolOptions };
       // Clear large data from options before saving to history metadata
      optionsToSave.editImages = [];
      optionsToSave.referenceImage = null;
      optionsToSave.editReferenceImage = null;


      switch (source.tool) {
        case 'image':
        case 'design':
        case '3d-model': {
            const finalPrompt = source.highAccuracyMode ? highAccuracyImagePromptPrefix + source.prompt : source.prompt;
            const result = await generateImage(finalPrompt, source.createFunction, source.aspectRatio, source.negativePrompt, source.seed, source.imageQuality, source.referenceImage, source.cameraAngle, source.lighting, source.chaos);
            newHistoryItem = {
                ...commonProps, ...optionsToSave, contentType: 'image', imageBase64: result,
                createFunction: source.createFunction, aspectRatio: source.aspectRatio, negativePrompt: source.negativePrompt, imageQuality: source.imageQuality, referenceImage: source.referenceImage, cameraAngle: source.cameraAngle, lighting: source.lighting, chaos: source.chaos, highAccuracyMode: source.highAccuracyMode,
                seed: source.seed
            };
            break;
        }
        case 'edit': {
            if (!source.editImages || source.editImages.length === 0) throw new Error("Please upload an image to edit.");
            const result = await editImage(source.prompt, source.editFunction, source.editImages, source.editReferenceImage);
            newHistoryItem = {
                ...commonProps, ...optionsToSave, contentType: 'image', imageBase64: result,
                editFunction: source.editFunction, editImages: source.editImages, editReferenceImage: source.editReferenceImage, highAccuracyMode: source.highAccuracyMode
            };
            break;
        }
        case 'text': {
            const finalPrompt = `Estilo: ${source.textStyle}. Público: ${source.textAudience}. Formato: ${source.textFormat}. Tópico: ${source.prompt}`;
            const result = await generateGenericText(finalPrompt, systemInstruction);
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'text', textContent: result, textStyle: source.textStyle, textAudience: source.textAudience, textFormat: source.textFormat, highAccuracyMode: source.highAccuracyMode };
            break;
        }
         case 'prompt-gen': {
            const finalPrompt = `Generate a prompt about "${source.prompt}". Complexity: ${source.promptComplexity}. Language: ${source.promptLanguage}. Style: ${source.promptStyle}.`;
            const result = await generateGenericText(finalPrompt, source.highAccuracyMode ? systemInstruction : "You are a prompt engineering expert.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'text', textContent: result, promptComplexity: source.promptComplexity, promptLanguage: source.promptLanguage, promptStyle: source.promptStyle, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'dialogue-simulator': {
            const finalPrompt = `Write a dialogue for ${source.dialogueCharacters} characters. Scenario: ${source.dialogueScenario}. Tone: ${source.dialogueTone}. Format: ${source.dialogueFormat}. Topic: ${source.prompt}`;
            const result = await generateGenericText(finalPrompt, source.highAccuracyMode ? systemInstruction : "You are a screenwriter.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'text', textContent: result, dialogueScenario: source.dialogueScenario, dialogueTone: source.dialogueTone, dialogueCharacters: source.dialogueCharacters, dialogueFormat: source.dialogueFormat, highAccuracyMode: source.highAccuracyMode };
            break;
        }
         case 'tone-analyzer': {
            const finalPrompt = `Analyze the tone of the following text with a ${source.analysisDepth} approach. Suggest ${source.toneSuggestionScope} changes to improve it: "${source.prompt}"`;
            const result = await generateGenericText(finalPrompt, source.highAccuracyMode ? systemInstruction : "You are an expert in sentiment analysis and communication.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'text', textContent: result, analysisDepth: source.analysisDepth, toneSuggestionScope: source.toneSuggestionScope, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'storyboard': {
             const finalPrompt = `Create a storyboard with ${source.storyboardPanels} panels for the following scene: "${source.prompt}". The storyboard should have ${source.storyboardDetail} and be in a ${source.storyboardStyle} style.`;
            const result = await generateGenericText(finalPrompt, source.highAccuracyMode ? systemInstruction : "You are a storyboard artist. Describe each panel visually, including camera angles and character actions.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'text', textContent: result, storyboardPanels: source.storyboardPanels, storyboardDetail: source.storyboardDetail, storyboardStyle: source.storyboardStyle, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'world-builder': {
            const finalPrompt = `Build a world concept based on the theme: "${source.prompt}". The genre is ${source.worldGenre} and the scope is a ${source.worldScope}.`;
            const result = await generateGenericText(finalPrompt, source.highAccuracyMode ? systemInstruction : "You are a world-building expert for fantasy and sci-fi novels and games.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'text', textContent: result, worldGenre: source.worldGenre, worldScope: source.worldScope, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'interactive': {
            const finalPrompt = `Create an interactive experience in the format of a ${source.experienceFormat} with ${source.narrativeComplexity} complexity, based on this idea: "${source.prompt}".`;
            const result = await generateGenericText(finalPrompt, source.highAccuracyMode ? systemInstruction : "You are a writer of interactive fiction and choice-based narratives.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'text', textContent: result, experienceFormat: source.experienceFormat, narrativeComplexity: source.narrativeComplexity, highAccuracyMode: source.highAccuracyMode };
            break;
        }
         case 'experimental': {
            const finalPrompt = `Generate an experimental and innovative creative idea combining ${source.mediaCombination} based on the theme: "${source.prompt}".`;
            const result = await generateGenericText(finalPrompt, source.highAccuracyMode ? systemInstruction : "You are an avant-garde creative director.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'text', textContent: result, mediaCombination: source.mediaCombination, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'meditation-script': {
             const finalPrompt = `Write a guided meditation script of about ${source.meditationDuration} minutes. The focus is on ${source.meditationFocus} and the style is ${source.meditationStyle}. The user's intention is: "${source.prompt}".`;
            const result = await generateGenericText(finalPrompt, source.highAccuracyMode ? systemInstruction : "You are a mindfulness and meditation guide.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'text', textContent: result, meditationFocus: source.meditationFocus, meditationDuration: source.meditationDuration, meditationStyle: source.meditationStyle, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'creative-coder': {
             const finalPrompt = `Generate a code snippet for ${source.codeLanguage} with the purpose of ${source.codePurpose}, based on the idea: "${source.prompt}". Provide ${source.codeExplanationLevel} explanation.`;
            const result = await generateGenericText(finalPrompt, source.highAccuracyMode ? systemInstruction : "You are a creative coding assistant. Generate code snippets for creative purposes (e.g., GLSL shaders, p5.js, Processing). Provide only the raw code block, without markdown formatting, unless a full explanation is requested.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'code', textContent: result, codeLanguage: source.codeLanguage, codePurpose: source.codePurpose, codeExplanationLevel: source.codeExplanationLevel, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'persona-creator': {
            const finalPrompt = `Create a user persona based on the following description. The level of detail should be ${source.personaDetailLevel}: "${source.prompt}"`;
            const result = await generateStructuredContent(finalPrompt, personaSchema, systemInstruction);
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, personaDetailLevel: source.personaDetailLevel, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'color-palette-generator': {
            const finalPrompt = `Generate a color palette with ${source.colorCount} colors, using a ${source.colorHarmony} harmony, based on the following theme and inspiration of ${source.colorInspiration}: "${source.prompt}".`;
            const result = await generateStructuredContent(finalPrompt, colorPaletteSchema, systemInstruction);
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'color-palette', jsonContent: result, colorHarmony: source.colorHarmony, colorCount: source.colorCount, colorInspiration: source.colorInspiration, highAccuracyMode: source.highAccuracyMode };
            break;
        }
         case 'brand-identity-generator': {
            const finalPrompt = `Generate a complete brand identity concept for an industry related to "${source.brandIndustry}". The core idea is "${source.prompt}", the brand archetype is ${source.brandArchetype}, and the brand voice is ${source.brandVoice}.`;
            const result = await generateStructuredContent(finalPrompt, brandIdentitySchema, source.highAccuracyMode ? systemInstruction : "You are a branding expert.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, brandArchetype: source.brandArchetype, brandIndustry: source.brandIndustry, brandVoice: source.brandVoice, highAccuracyMode: source.highAccuracyMode };
            break;
        }
         case 'font-generator': {
             const finalPrompt = `Design a unique font concept of the style ${source.fontStyle}. The desired weight is ${source.fontWeight} with ${source.fontContrast} contrast. The concept is: "${source.prompt}".`;
            const result = await generateStructuredContent(finalPrompt, fontGeneratorSchema, source.highAccuracyMode ? systemInstruction : "You are a typographer.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, fontWeight: source.fontWeight, fontContrast: source.fontContrast, fontStyle: source.fontStyle, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'seo-optimizer': {
            const finalPrompt = `Analyze the following text for SEO and provide optimizations for the target platform: ${source.targetPlatform}. The keyword density should be ${source.keywordDensity}. Text: "${source.prompt}"`;
            const result = await generateStructuredContent(finalPrompt, seoOptimizerSchema, systemInstruction);
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, targetPlatform: source.targetPlatform, keywordDensity: source.keywordDensity, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'ui-ux-writer': {
            const finalPrompt = `Generate microcopy suggestions for a ${source.uiComponentType} component. The tone should be ${source.uiTone} and the verbosity ${source.uiVerbosity}. The purpose is: "${source.prompt}".`;
            const result = await generateStructuredContent(finalPrompt, uiUxWriterSchema, source.highAccuracyMode ? systemInstruction : "You are a UI/UX writer.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, uiComponentType: source.uiComponentType, uiTone: source.uiTone, uiVerbosity: source.uiVerbosity, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'pitch-writer': {
            const finalPrompt = `Create a compelling pitch in the format of a ${source.pitchFormat} for an audience of ${source.pitchAudience}, for the following idea: "${source.prompt}".`;
            const result = await generateStructuredContent(finalPrompt, pitchWriterSchema, source.highAccuracyMode ? systemInstruction : "You are a pitch writer.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, pitchFormat: source.pitchFormat, pitchAudience: source.pitchAudience, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'market-analyzer': {
            const finalPrompt = `Analyze the market for the following product/idea: "${source.prompt}". Focus the analysis on: ${source.analysisFocus}. Present it in a ${source.marketReportStyle} format.`;
            const result = await generateStructuredContent(finalPrompt, marketAnalyzerSchema, source.highAccuracyMode ? systemInstruction : "You are a market analyst.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, analysisFocus: source.analysisFocus, marketReportStyle: source.marketReportStyle, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'game-mechanic-generator': {
            const finalPrompt = `Create a ${source.mechanicNovelty} game mechanic for a ${source.gameGenre} game based on the following theme: "${source.prompt}".`;
            const result = await generateStructuredContent(finalPrompt, gameMechanicSchema, source.highAccuracyMode ? systemInstruction : "You are a game designer.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, gameGenre: source.gameGenre, mechanicNovelty: source.mechanicNovelty, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'quest-generator': {
            const finalPrompt = `Create a ${source.questType} with ${source.questComplexity} complexity for a game based on the following idea: "${source.prompt}".`;
            const result = await generateStructuredContent(finalPrompt, questGeneratorSchema, source.highAccuracyMode ? systemInstruction : "You are a narrative designer.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, questType: source.questType, questComplexity: source.questComplexity, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'learning-assistant': {
            const finalPrompt = `Create a quiz based on the following topic: "${source.prompt}". The questions should be ${source.questionType} with a ${source.difficultyLevel} difficulty level. The content should be tailored for a ${source.learningStyle} learning style.`;
            const result = await generateStructuredContent(finalPrompt, learningAssistantSchema, source.highAccuracyMode ? systemInstruction : "You are a learning assistant.");
            newHistoryItem = { ...commonProps, ...optionsToSave, contentType: 'json', jsonContent: result, questionType: source.questionType, difficultyLevel: source.difficultyLevel, learningStyle: source.learningStyle, highAccuracyMode: source.highAccuracyMode };
            break;
        }
        case 'research-agent': {
            const response = await groundedSearch(source.prompt);
            const groundingMetadata = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
            newHistoryItem = {
                ...commonProps, ...optionsToSave, contentType: 'grounded-search', 
                textContent: response.text, groundingMetadata: groundingMetadata, 
                highAccuracyMode: source.highAccuracyMode
            };
            break;
        }
        default:
            throw new Error("Ferramenta selecionada não está implementada.");
      }
      
      if (newHistoryItem) {
        await saveItemToDB(newHistoryItem);
        await handleUpdateHistory();
        setActiveHistoryItem(newHistoryItem);
      }
    } catch (e: any) {
      setError(e.message || "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [activeTool, prompt, toolOptions, handleUpdateHistory]);

  const handleGenerateVariations = useCallback(() => {
    if (activeHistoryItem && activeHistoryItem.contentType === 'image') {
        handleGenerate(activeHistoryItem);
    }
  }, [activeHistoryItem, handleGenerate]);

  const handleEnhance = useCallback(async () => {
    if (!activeHistoryItem) return;
    setIsLoading(true);
    setError(null);
    
    try {
        let newHistoryItem: HistoryItem;
        const currentItem = await getItemFromDB(activeHistoryItem.id);
        if (!currentItem) throw new Error("Item do histórico não encontrado.");

        if (currentItem.contentType === 'image' && currentItem.imageBase64) {
            const result = await enhanceImage(currentItem.imageBase64);
            newHistoryItem = {
                ...currentItem, id: Date.now().toString(), imageBase64: result,
                prompt: `Enhanced version of: ${currentItem.prompt}`
            };
        } else {
            throw new Error("Apenas imagens podem ser melhoradas.");
        }

        await saveItemToDB(newHistoryItem);
        await handleUpdateHistory();
        setActiveHistoryItem(newHistoryItem);

    } catch (e: any) {
        setError(e.message || "An unknown error occurred.");
    } finally {
        setIsLoading(false);
    }
  }, [activeHistoryItem, handleUpdateHistory]);
  
  const handleUpdateHistoryItem = useCallback(async (id: string, updates: Partial<HistoryItem>) => {
    try {
        const item = await getItemFromDB(id);
        if (!item) throw new Error("Item do histórico não encontrado para atualização.");
        
        const updatedItem = { ...item, ...updates };
        await saveItemToDB(updatedItem);
        
        if (activeHistoryItem?.id === id) {
            setActiveHistoryItem(updatedItem);
        }
        
        await handleUpdateHistory();
    } catch (e: any) {
        console.error("Failed to update history item:", e);
        setError(`Não foi possível salvar as alterações: ${e.message}`);
    }
  }, [activeHistoryItem, handleUpdateHistory]);

  const handleOpenInpainter = (item: HistoryItem) => {
    setInpaintingItem(item);
  };

  const handleInpaintSave = async (newImageBase64: string) => {
      if (!inpaintingItem) return;
      
      const newHistoryItem: HistoryItem = {
          ...inpaintingItem,
          id: Date.now().toString(),
          imageBase64: newImageBase64,
          prompt: `Correção de texto na imagem: ${inpaintingItem.prompt}`,
      };
      
      try {
        await saveItemToDB(newHistoryItem);
        await handleUpdateHistory();
        setActiveHistoryItem(newHistoryItem);
        setInpaintingItem(null); // Close modal on success
      } catch(e) {
          console.error("Failed to save inpainted image", e);
          setError("Falha ao salvar a imagem corrigida.");
      }
  };


  const restoreFromHistory = async (itemMeta: HistoryItemMetadata) => {
    const item = await getItemFromDB(itemMeta.id);
    if (!item) {
        setError("Não foi possível carregar o item do histórico.");
        return;
    }
      
    setActiveTool(item.tool);
    setPrompt(item.prompt || '');

    const restoredOptions: Partial<ToolOptions> = {};
    Object.keys(initialToolOptions).forEach(key => {
        if (item.hasOwnProperty(key)) {
            const itemKey = key as keyof HistoryItem;
            (restoredOptions as any)[itemKey] = item[itemKey];
        }
    });
    setToolOptions({ ...initialToolOptions, ...restoredOptions });
    
    setActiveHistoryItem(null);
  };
  
  const editActiveMedia = async () => {
    if (!activeHistoryItem) return;
    
    const fullItem = await getItemFromDB(activeHistoryItem.id);
    if (!fullItem) return;
    
    if(fullItem.contentType === 'image') {
        setActiveTool('edit');
        setPrompt('');
        handleToolOptionChange('editFunction', 'add-remove');
        handleToolOptionChange('editImages', fullItem.imageBase64 ? [fullItem.imageBase64] : []);
        handleToolOptionChange('referenceImage', null);
        handleToolOptionChange('editReferenceImage', null);
        setActiveHistoryItem(null);
    } else {
        restoreFromHistory(fullItem);
    }
  };

  const viewHistoryItem = async (itemMeta: HistoryItemMetadata) => {
    try {
      const fullItem = await getItemFromDB(itemMeta.id);
      if (fullItem) {
        setActiveHistoryItem(fullItem);
      }
    } catch(e) {
      console.error(e);
      setError("Não foi possível carregar o item do histórico.");
    }
  };

  const deleteHistoryItem = async (idToDelete: string) => {
    try {
        await deleteItemFromDB(idToDelete);
        await handleUpdateHistory();
        if (activeHistoryItem?.id === idToDelete) {
            setActiveHistoryItem(null);
        }
    } catch (error) {
        console.error("Failed to delete item from DB", error);
        setError("Não foi possível excluir o item do histórico.");
    }
  };

  const randomizePrompt = () => {
    const randomPrompt = RANDOM_PROMPTS[Math.floor(Math.random() * RANDOM_PROMPTS.length)];
    setPrompt(randomPrompt);
  };

  return (
    <div className="w-screen h-screen p-2 md:p-4 box-border flex gap-2 md:gap-4">
      <MemoizedLeftPanel
        activeTool={activeTool}
        setActiveTool={switchTool}
        theme={theme}
        toggleTheme={toggleTheme}
        setIsInfoModalOpen={setIsInfoModalOpen}
      />
      <MemoizedRightPanel
        activeHistoryItem={activeHistoryItem}
        activeTool={activeTool}
        isLoading={isLoading}
        error={error}
        onEditActiveMedia={editActiveMedia}
        onEnhance={handleEnhance}
        onGenerateVariations={handleGenerateVariations}
        onOpenInpainter={handleOpenInpainter}
        history={history}
        onViewHistoryItem={viewHistoryItem}
        onRestoreFromHistory={restoreFromHistory}
        onDeleteHistoryItem={deleteHistoryItem}
        onUpdateHistoryItem={handleUpdateHistoryItem}
        // Controls props
        prompt={prompt} setPrompt={setPrompt}
        onGenerate={() => handleGenerate()}
        onRandomizePrompt={randomizePrompt}
        onRandomizeSeed={() => handleToolOptionChange('seed', String(Math.floor(Math.random() * 1_000_000_000)))}
        theme={theme}
        toolOptions={toolOptions}
        onToolOptionChange={handleToolOptionChange}
      />
      {isInfoModalOpen && (
        <InfoModal onClose={() => setIsInfoModalOpen(false)} />
      )}
      {inpaintingItem && inpaintingItem.imageBase64 && (
        <InteractiveImageEditor
            imageBase64={inpaintingItem.imageBase64}
            onSave={handleInpaintSave}
            onClose={() => setInpaintingItem(null)}
        />
      )}
    </div>
  );
}

export default App;
