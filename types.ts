
export type Tool = 'image' | 'edit' | 'text' | 'prompt-gen' | 'interactive' | '3d-model' | 'design' | 'storyboard' | 'experimental' | 'ui-ux-writer' | 'tone-analyzer' | 'persona-creator' | 'dialogue-simulator' | 'color-palette-generator' | 'world-builder' | 'creative-coder' | 'seo-optimizer' | 'pitch-writer' | 'market-analyzer' | 'game-mechanic-generator' | 'quest-generator' | 'meditation-script' | 'learning-assistant' | 'brand-identity-generator' | 'font-generator' | 'research-agent';
export type CreateFunction = string; // This is the art style ID
export type EditFunction = 'add-remove' | 'retouch' | 'style' | 'change-background' | 'expand-image' | 'colorize' | 'compose';
export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
export type ImageQuality = 'standard' | 'enhanced' | 'ultra';

// Image Customization
export type CameraAngle = 'default' | 'close-up' | 'medium-shot' | 'long-shot' | 'drone-view' | 'macro';
export type Lighting = 'default' | 'cinematic' | 'soft' | 'dramatic' | 'studio' | 'natural';

// Text Customization
export type TextAudience = 'default' | 'general' | 'experts' | 'children' | 'teenagers';
export type TextFormat = 'default' | 'paragraph' | 'bullet-points' | 'email' | 'social-media-post' | 'report';

// --- Extensive Customization Types ---

// Prompt Generator Customization
export type PromptComplexity = 'default' | 'simple' | 'detailed' | 'expert';
export type PromptLanguage = 'default' | 'pt-br' | 'en-us';
export type PromptStyle = 'default' | 'descriptive' | 'technical' | 'poetic';

// Dialogue Simulator Customization
export type DialogueScenario = 'default' | 'customer-service' | 'job-interview' | 'game-npc' | 'short-film' | 'podcast';
export type DialogueTone = 'default' | 'formal' | 'friendly' | 'humorous' | 'tense';
export type DialogueFormat = 'default' | 'screenplay' | 'transcript' | 'novel';

// Tone Analyzer Customization
export type AnalysisDepth = 'default' | 'quick-summary' | 'detailed-breakdown';
export type ToneSuggestionScope = 'default' | 'none' | 'subtle' | 'complete-rewrite';

// Storyboard Customization
export type StoryboardDetail = 'default' | 'simple-sketches' | 'detailed-scenes' | 'with-camera-notes';
export type StoryboardStyle = 'default' | 'comic-book' | 'architectural' | 'cinematic-noir';

// Color Palette Customization
export type ColorHarmony = 'default' | 'complementary' | 'analogous' | 'triadic' | 'monochromatic';
export type ColorInspiration = 'default' | 'nature' | 'urban' | 'cyberpunk' | 'vintage';

// UI/UX Writer Customization
export type UIComponentType = 'default' | 'login-screen' | 'dashboard' | 'onboarding-flow' | 'error-message' | 'button';
export type UITone = 'default' | 'professional' | 'friendly' | 'playful' | 'minimalist';
export type UIVerbosity = 'default' | 'concise' | 'normal' | 'detailed';

// Font Generator Customization
export type FontWeight = 'default' | 'light' | 'regular' | 'bold' | 'black';
export type FontContrast = 'default' | 'low' | 'medium' | 'high';
export type FontStyle = 'default' | 'serif' | 'sans-serif' | 'display' | 'script';

// Creative Coder Customization
export type CodeLanguage = 'default' | 'glsl' | 'p5js' | 'threejs' | 'svg' | 'python-turtle';
export type CodePurpose = 'default' | 'generative-art' | 'interactive-animation' | 'shader-effect' | 'data-visualization';
export type CodeExplanationLevel = 'default' | 'none' | 'commented' | 'full-explanation';

// Brand Identity Customization
export type BrandArchetype = 'default' | 'innocent' | 'sage' | 'explorer' | 'outlaw' | 'magician' | 'hero' | 'lover' | 'jester' | 'everyman' | 'caregiver' | 'ruler';
export type BrandVoice = 'default' | 'professional' | 'energetic' | 'trustworthy' | 'rebellious';

// Pitch Writer Customization
export type PitchFormat = 'default' | 'elevator-pitch' | 'email' | 'slide-deck-summary';
export type PitchAudience = 'default' | 'investors' | 'customers' | 'internal-team';

// Market Analyzer Customization
export type AnalysisFocus = 'default' | 'swot' | 'trends' | 'competitors' | 'customer-segmentation';
export type MarketReportStyle = 'default' | 'bullet-points' | 'executive-summary' | 'deep-dive-report';

// SEO Optimizer Customization
export type TargetPlatform = 'default' | 'blog-post' | 'product-page' | 'landing-page' | 'youtube-description';
export type KeywordDensity = 'default' | 'low' | 'balanced' | 'high';

// Game Mechanic Customization
export type GameGenre = 'default' | 'rpg' | 'fps' | 'strategy' | 'puzzle' | 'platformer' | 'survival';
export type MechanicNovelty = 'default' | 'classic' | 'twist-on-classic' | 'highly-innovative';

// Quest Generator Customization
export type QuestType = 'default' | 'main-story' | 'side-quest' | 'fetch-quest' | 'escort-mission' | 'bounty-hunt';
export type QuestComplexity = 'default' | 'simple' | 'multi-step' | 'branching-paths';

// World Builder Customization
export type WorldGenre = 'default' | 'high-fantasy' | 'sci-fi' | 'dystopian' | 'steampunk' | 'cyberpunk' | 'post-apocalyptic';
export type WorldScope = 'default' | 'single-city' | 'kingdom' | 'continent' | 'planet' | 'galaxy';

// Interactive Experiences Customization
export type ExperienceFormat = 'default' | 'text-adventure' | 'choice-based-narrative' | 'interactive-poem' | 'branching-scenario';
export type NarrativeComplexity = 'default' | 'linear' | 'simple-branching' | 'complex-web';

// Meditation Script Customization
export type MeditationFocus = 'default' | 'breathing' | 'body-scan' | 'gratitude' | 'stress-relief' | 'sleep';
export type MeditationStyle = 'default' | 'guided-imagery' | 'mindfulness' | 'transcendental';

// Learning Assistant Customization
export type QuestionType = 'default' | 'multiple-choice' | 'true-false' | 'open-ended' | 'fill-in-the-blanks';
export type DifficultyLevel = 'default' | 'easy' | 'medium' | 'hard';
export type LearningStyle = 'default' | 'visual' | 'auditory' | 'kinesthetic' | 'reading-writing';


export interface FunctionCardType {
  id: CreateFunction | EditFunction;
  icon: string;
  name: string;
  requiresMultiple?: boolean;
}

export type ContentType = 'image' | 'text' | 'json' | 'color-palette' | 'code' | 'grounded-search';

export interface HistoryItem {
  id: string;
  tool: Tool;
  prompt: string;
  contentType: ContentType;
  
  // --- Global Option ---
  highAccuracyMode?: boolean;
  
  // --- Feedback ---
  feedback?: 'good' | 'bad';

  // --- Content Fields ---
  imageBase64?: string;
  textContent?: string;
  jsonContent?: any;
  groundingMetadata?: any;

  // --- Metadata for specific tools ---
  // image tool ('create' mode)
  createFunction?: CreateFunction;
  aspectRatio?: AspectRatio;
  negativePrompt?: string;
  imageQuality?: ImageQuality;
  referenceImage?: string;
  cameraAngle?: CameraAngle;
  lighting?: Lighting;
  chaos?: number;
  seed?: string;
  
  // edit tool ('edit' mode)
  editFunction?: EditFunction;
  editImages?: string[];
  editReferenceImage?: string;
  
  // text tools
  textStyle?: string;
  textAudience?: TextAudience;
  textFormat?: TextFormat;
  
  // prompt-gen tool
  promptComplexity?: PromptComplexity;
  promptLanguage?: PromptLanguage;
  promptStyle?: PromptStyle;

  // dialogue-simulator tool
  dialogueScenario?: DialogueScenario;
  dialogueTone?: DialogueTone;
  dialogueCharacters?: number;
  dialogueFormat?: DialogueFormat;

  // tone-analyzer tool
  analysisDepth?: AnalysisDepth;
  toneSuggestionScope?: ToneSuggestionScope;

  // storyboard tool
  storyboardPanels?: number;
  storyboardDetail?: StoryboardDetail;
  storyboardStyle?: StoryboardStyle;
  
  // color-palette-generator tool
  colorHarmony?: ColorHarmony;
  colorCount?: number;
  colorInspiration?: ColorInspiration;

  // ui-ux-writer tool
  uiComponentType?: UIComponentType;
  uiTone?: UITone;
  uiVerbosity?: UIVerbosity;

  // font-generator tool
  fontWeight?: FontWeight;
  fontContrast?: FontContrast;
  fontStyle?: FontStyle;
  
  // creative-coder tool
  codeLanguage?: CodeLanguage;
  codePurpose?: CodePurpose;
  codeExplanationLevel?: CodeExplanationLevel;

  // brand-identity-generator tool
  brandArchetype?: BrandArchetype;
  brandIndustry?: string;
  brandVoice?: BrandVoice;

  // pitch-writer tool
  pitchFormat?: PitchFormat;
  pitchAudience?: PitchAudience;

  // market-analyzer tool
  analysisFocus?: AnalysisFocus;
  marketReportStyle?: MarketReportStyle;

  // persona-creator
  personaDetailLevel?: 'essential' | 'comprehensive';

  // seo-optimizer
  targetPlatform?: TargetPlatform;
  keywordDensity?: KeywordDensity;

  // game-mechanic-generator
  gameGenre?: GameGenre;
  mechanicNovelty?: MechanicNovelty;
  
  // quest-generator
  questType?: QuestType;
  questComplexity?: QuestComplexity;
  
  // world-builder
  worldGenre?: WorldGenre;
  worldScope?: WorldScope;
  
  // interactive
  experienceFormat?: ExperienceFormat;
  narrativeComplexity?: NarrativeComplexity;
  
  // experimental
  mediaCombination?: string;

  // meditation-script
  meditationFocus?: MeditationFocus;
  meditationDuration?: number;
  meditationStyle?: MeditationStyle;

  // learning-assistant
  questionType?: QuestionType;
  difficultyLevel?: DifficultyLevel;
  learningStyle?: LearningStyle;
}

// Omit large data fields for metadata
export type HistoryItemMetadata = Omit<HistoryItem, 'imageBase64' | 'textContent' | 'jsonContent' | 'editImages' | 'referenceImage' | 'editReferenceImage' | 'groundingMetadata'>;

export interface ToolOptions {
  highAccuracyMode: boolean;
  createFunction: CreateFunction;
  editFunction: EditFunction;
  aspectRatio: AspectRatio;
  imageQuality: ImageQuality;
  textStyle: string;
  negativePrompt: string;
  editImages: string[];
  referenceImage: string | null;
  editReferenceImage: string | null;
  cameraAngle: CameraAngle;
  lighting: Lighting;
  chaos: number;
  textAudience: TextAudience;
  textFormat: TextFormat;
  promptComplexity: PromptComplexity;
  promptLanguage: PromptLanguage;
  promptStyle: PromptStyle;
  dialogueScenario: DialogueScenario;
  dialogueTone: DialogueTone;
  dialogueCharacters: number;
  dialogueFormat: DialogueFormat;
  analysisDepth: AnalysisDepth;
  toneSuggestionScope: ToneSuggestionScope;
  storyboardPanels: number;
  storyboardDetail: StoryboardDetail;
  storyboardStyle: StoryboardStyle;
  colorHarmony: ColorHarmony;
  colorCount: number;
  colorInspiration: ColorInspiration;
  uiComponentType: UIComponentType;
  uiTone: UITone;
  uiVerbosity: UIVerbosity;
  fontWeight: FontWeight;
  fontContrast: FontContrast;
  fontStyle: FontStyle;
  codeLanguage: CodeLanguage;
  codePurpose: CodePurpose;
  codeExplanationLevel: CodeExplanationLevel;
  brandArchetype: BrandArchetype;
  brandIndustry: string;
  brandVoice: BrandVoice;
  pitchFormat: PitchFormat;
  pitchAudience: PitchAudience;
  analysisFocus: AnalysisFocus;
  marketReportStyle: MarketReportStyle;
  personaDetailLevel: 'essential' | 'comprehensive';
  targetPlatform: TargetPlatform;
  keywordDensity: KeywordDensity;
  gameGenre: GameGenre;
  mechanicNovelty: MechanicNovelty;
  questType: QuestType;
  questComplexity: QuestComplexity;
  worldGenre: WorldGenre;
  worldScope: WorldScope;
  experienceFormat: ExperienceFormat;
  narrativeComplexity: NarrativeComplexity;
  mediaCombination: string;
  meditationFocus: MeditationFocus;
  meditationDuration: number;
  meditationStyle: MeditationStyle;
  questionType: QuestionType;
  difficultyLevel: DifficultyLevel;
  learningStyle: LearningStyle;
  seed: string;
}
