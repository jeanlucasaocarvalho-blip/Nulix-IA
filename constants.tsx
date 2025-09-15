
import React, { lazy } from 'react';
import type { FunctionCardType, AspectRatio, EditFunction, ImageQuality, Tool, CameraAngle, Lighting, TextAudience, TextFormat, PromptComplexity, PromptLanguage, DialogueScenario, DialogueTone, AnalysisDepth, StoryboardDetail, ColorHarmony, UIComponentType, UITone, FontWeight, FontContrast, CodeLanguage, CodePurpose, BrandArchetype, PitchFormat, AnalysisFocus, TargetPlatform, GameGenre, QuestType, WorldGenre, ExperienceFormat, MeditationFocus, QuestionType, DifficultyLevel, PromptStyle, DialogueFormat, ToneSuggestionScope, StoryboardStyle, ColorInspiration, UIVerbosity, FontStyle, CodeExplanationLevel, BrandVoice, PitchAudience, MarketReportStyle, KeywordDensity, MechanicNovelty, QuestComplexity, WorldScope, NarrativeComplexity, MeditationStyle, LearningStyle } from './types';

// Lazy load all customizer components for code-splitting and improved performance
const ImageToolsCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.ImageToolsCustomizer })));
const EditToolCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.EditToolCustomizer })));
const TextToolCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.TextToolCustomizer })));
const PromptGenCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.PromptGenCustomizer })));
const DialogueSimulatorCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.DialogueSimulatorCustomizer })));
const ToneAnalyzerCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.ToneAnalyzerCustomizer })));
const StoryboardCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.StoryboardCustomizer })));
const ColorPaletteCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.ColorPaletteCustomizer })));
const UiUxWriterCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.UiUxWriterCustomizer })));
const FontGeneratorCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.FontGeneratorCustomizer })));
const CreativeCoderCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.CreativeCoderCustomizer })));
const BrandIdentityCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.BrandIdentityCustomizer })));
const PitchWriterCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.PitchWriterCustomizer })));
const MarketAnalyzerCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.MarketAnalyzerCustomizer })));
const PersonaCreatorCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.PersonaCreatorCustomizer })));
const SeoOptimizerCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.SeoOptimizerCustomizer })));
const GameMechanicCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.GameMechanicCustomizer })));
const QuestGeneratorCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.QuestGeneratorCustomizer })));
const WorldBuilderCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.WorldBuilderCustomizer })));
const InteractiveCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.InteractiveCustomizer })));
const ExperimentalCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.ExperimentalCustomizer })));
const MeditationScriptCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.MeditationScriptCustomizer })));
const LearningAssistantCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.LearningAssistantCustomizer })));
const ResearchAgentCustomizer = lazy(() => import('./components/ToolCustomizers').then(m => ({ default: m.ResearchAgentCustomizer })));


interface ToolDefinition {
  id: Tool;
  name: string;
  icon: string;
  description: string;
  enabled: boolean;
  customizer: React.FC<any>;
}

interface Category {
    name: string;
    tools: ToolDefinition[];
}

export const CATEGORIES: Category[] = [
    {
        name: 'Agentes Autônomos',
        tools: [
             { id: 'research-agent', name: 'Agente de Pesquisa', icon: '🔎', description: 'Use a Pesquisa Google para obter informações em tempo real.', enabled: true, customizer: ResearchAgentCustomizer },
        ]
    },
    {
        name: 'Criação de Mídia',
        tools: [
            { id: 'image', name: 'Gerador de Imagens', icon: '🖼️', description: 'Crie ilustrações, logos e imagens realistas.', enabled: true, customizer: ImageToolsCustomizer },
            { id: 'edit', name: 'Editor de Imagens', icon: '✂️', description: 'Retoque, componha e transforme suas imagens.', enabled: true, customizer: EditToolCustomizer },
        ]
    },
    {
        name: 'Criação de Textos',
        tools: [
            { id: 'text', name: 'Gerador de Textos', icon: '✍️', description: 'Escreva roteiros, artigos e prompts detalhados.', enabled: true, customizer: TextToolCustomizer },
            { id: 'prompt-gen', name: 'Gerador de Prompts', icon: '💡', description: 'Crie prompts criativos para uso interno ou externo.', enabled: true, customizer: PromptGenCustomizer },
            { id: 'dialogue-simulator', name: 'Simulador de Diálogos', icon: '💬', description: 'Crie roteiros para chatbots, jogos e narrativas ramificadas.', enabled: true, customizer: DialogueSimulatorCustomizer },
            { id: 'tone-analyzer', name: 'Analisador de Tom', icon: '🎭', description: 'Analise textos e sugira melhorias de tom e impacto emocional.', enabled: true, customizer: ToneAnalyzerCustomizer },
        ]
    },
     {
        name: 'Design e Prototipagem',
        tools: [
            { id: 'design', name: 'Gerador de Design', icon: '📐', description: 'Crie logos, layouts e elementos gráficos.', enabled: true, customizer: ImageToolsCustomizer },
            { id: '3d-model', name: 'Gerador de Modelos 3D', icon: '🧊', description: 'Modele objetos, cenários e mundos 3D.', enabled: true, customizer: ImageToolsCustomizer },
            { id: 'storyboard', name: 'Gerador de Storyboards', icon: '🎞️', description: 'Desenvolva storyboards para vídeos e animações.', enabled: true, customizer: StoryboardCustomizer },
            { id: 'color-palette-generator', name: 'Gerador de Paletas', icon: '🎨', description: 'Crie paletas de cores harmoniosas a partir de texto ou imagens.', enabled: true, customizer: ColorPaletteCustomizer },
            { id: 'ui-ux-writer', name: 'Assistente de UI/UX', icon: '🧭', description: 'Desenhe fluxos de usuário e escreva microcopy para interfaces.', enabled: true, customizer: UiUxWriterCustomizer },
            { id: 'font-generator', name: 'Gerador de Fontes', icon: '🔤', description: 'Crie conceitos de fontes tipográficas únicas.', enabled: true, customizer: FontGeneratorCustomizer },
            { id: 'creative-coder', name: 'Assistente de Código', icon: '💻', description: 'Gere snippets para arte generativa e shaders.', enabled: true, customizer: CreativeCoderCustomizer },
        ]
    },
    {
        name: 'Branding e Marketing',
        tools: [
             { id: 'brand-identity-generator', name: 'Identidade Visual', icon: '🏢', description: 'Crie um conceito de identidade de marca completo.', enabled: true, customizer: BrandIdentityCustomizer },
             { id: 'pitch-writer', name: 'Redator de Pitch', icon: '🚀', description: 'Crie pitches de vendas e apresentações de projetos.', enabled: true, customizer: PitchWriterCustomizer },
             { id: 'market-analyzer', name: 'Analisador de Mercado', icon: '📊', description: 'Analise tendências, competidores e oportunidades de mercado.', enabled: true, customizer: MarketAnalyzerCustomizer },
             { id: 'persona-creator', name: 'Gerador de Personas', icon: '👥', description: 'Crie personas de usuário detalhadas para marketing e design.', enabled: true, customizer: PersonaCreatorCustomizer },
             { id: 'seo-optimizer', name: 'Otimizador de SEO', icon: '📈', description: 'Analise textos e sugira palavras-chave para melhor visibilidade.', enabled: true, customizer: SeoOptimizerCustomizer },
        ]
    },
    {
        name: 'Desenvolvimento de Jogos e Mundos',
        tools: [
             { id: 'game-mechanic-generator', name: 'Gerador de Mecânicas', icon: '🎮', description: 'Crie mecânicas de jogo e sistemas de regras inovadores.', enabled: true, customizer: GameMechanicCustomizer },
             { id: 'quest-generator', name: 'Gerador de Quests', icon: '📜', description: 'Desenvolva missões e arcos de história para jogos e RPGs.', enabled: true, customizer: QuestGeneratorCustomizer },
             { id: 'world-builder', name: 'Construtor de Mundos', icon: '🗺️', description: 'Gere mapas, lore e histórias para mundos de fantasia ou ficção.', enabled: true, customizer: WorldBuilderCustomizer },
             { id: 'interactive', name: 'Experiências Interativas', icon: '✨', description: 'Desenvolva narrativas e experiências multimídia.', enabled: true, customizer: InteractiveCustomizer },
             { id: 'experimental', name: 'Ideias Experimentais', icon: '🧪', description: 'Combine mídias para criar conteúdos inovadores.', enabled: true, customizer: ExperimentalCustomizer },
        ]
    },
     {
        name: 'Bem-estar e Educação',
        tools: [
             { id: 'meditation-script', name: 'Roteiro de Meditação', icon: '🧘', description: 'Crie roteiros guiados para meditação, relaxamento e mindfulness.', enabled: true, customizer: MeditationScriptCustomizer },
             { id: 'learning-assistant', name: 'Assistente de Aprendizado', icon: '🎓', description: 'Crie quizzes e materiais de estudo interativos.', enabled: true, customizer: LearningAssistantCustomizer },
        ]
    },
];


// Flatten TOOLS for easy lookup
export const TOOLS: ToolDefinition[] = CATEGORIES.flatMap(category => category.tools);

export const ART_STYLES: { id: string; name: string }[] = [
  { id: '3d-model', name: 'Modelo 3D' },
  { id: 'abstract', name: 'Abstrato' },
  { id: 'sticker', name: 'Adesivo' },
  { id: 'anime', name: 'Anime (Detalhado)' },
  { id: 'watercolor', name: 'Aquarela' },
  { id: 'art-deco', name: 'Art Déco' },
  { id: 'conceptual-art', name: 'Arte Conceitual' },
  { id: 'line-art', name: 'Arte de Linha' },
  { id: 'phonk-art', name: 'Arte Phonk' },
  { id: 'pixel-art', name: 'Pixel Art' },
  { id: 'pop-art', name: 'Pop Art' },
  { id: 'cartoon', name: 'Cartoon' },
  { id: 'cel-shading', name: 'Cel Shading' },
  { id: 'cinematic', name: 'Cinematográfico' },
  { id: 'cyberpunk', name: 'Cyberpunk' },
  { id: 'sketch', name: 'Esboço (Sketch)' },
  { id: 'disney', name: 'Estilo Disney' },
  { id: 'fantasy', name: 'Fantasia' },
  { id: 'photorealistic', name: 'Fotorrealista' },
  { id: 'futuristic', name: 'Futurista' },
  { id: 'glitch-art', name: 'Glitch Art' },
  { id: 'gothic', name: 'Gótico' },
  { id: 'graffiti', name: 'Grafite' },
  { id: 'hyperrealistic', name: 'Hiper-realista' },
  { id: 'comic-book', name: 'História em Quadrinhos' },
  { id: 'impressionism', name: 'Impressionismo' },
  { id: 'isometric', name: 'Isométrico' },
  { id: 'logo', name: 'Logo' },
  { id: 'low-poly', name: 'Low Poly' },
  { id: 'minimalist', name: 'Minimalista' },
  { id: 'noir', name: 'Noir' },
  { id: 'oil-painting', name: 'Pintura a Óleo (Clássica)' },
  { id: 'origami', name: 'Origami' },
  { id: 'custom', name: 'Personalizado' },
  { id: 'free', name: 'Prompt Livre' },
  { id: 'psychedelic', name: 'Psicodélico' },
  { id: 'retro', name: 'Retrô' },
  { id: 'steampunk', name: 'Steampunk' },
  { id: 'surrealism', name: 'Surrealismo' },
  { id: 'tribal', name: 'Tribal' },
  { id: 'ukiyo-e', name: 'Ukiyo-e' },
  { id: 'vaporwave', name: 'Vaporwave' },
].sort((a, b) => a.name.localeCompare(b.name));


export const EDIT_FUNCTIONS: FunctionCardType[] = [
  { id: 'add-remove', icon: '➕', name: 'Adicionar/Remover' },
  { id: 'retouch', icon: '🎯', name: 'Retoque Fino' },
  { id: 'style', icon: '🎭', name: 'Aplicar Estilo' },
  { id: 'change-background', icon: '🏞️', name: 'Mudar Fundo' },
  { id: 'expand-image', icon: '↔️', name: 'Expandir Imagem' },
  { id: 'colorize', icon: '🌈', name: 'Colorir Foto' },
  { id: 'compose', icon: '🖼️', name: 'Unir Imagens', requiresMultiple: true },
];

export const EDIT_PLACEHOLDERS: { [key in EditFunction]: string } = {
    'add-remove': 'Ex: adicione um chapéu de sol na pessoa',
    'retouch': 'Ex: remova o arranhão na parede',
    'style': 'Ex: estilo de pintura Van Gogh',
    'change-background': 'Ex: um fundo de praia com coqueiros',
    'expand-image': 'Ex: continue a cena para a direita',
    'colorize': '(deixe em branco para colorização automática)',
    'compose': 'Ex: coloque a pessoa da imagem 1 no cenário da imagem 2',
};

export const TEXT_STYLES = [
  { id: 'default', name: 'Padrão' },
  { id: 'formal', name: 'Formal' },
  { id: 'informal', name: 'Informal' },
  { id: 'persuasive', name: 'Persuasivo' },
  { id: 'poetic', name: 'Poético' },
  { id: 'technical', name: 'Técnico' },
  { id: 'narrative', name: 'Narrativo (Storytelling)' },
  { id: 'screenplay', name: 'Roteiro de Vídeo' },
  { id: 'humorous', name: 'Humorístico' },
];

export const RANDOM_PROMPTS: string[] = [
  "Um gato samurai em Marte, contemplando o pôr do sol alienígena.",
  "Uma biblioteca infinita dentro de uma garrafa, com livros voadores.",
  "Robôs steampunk servindo chá em um jardim vitoriano flutuante.",
  "Uma cidade cyberpunk subaquática iluminada por águas-vivas neon.",
  "Um unicórnio feito de cristal correndo por uma floresta de cogumelos gigantes.",
  "Um astronauta descobrindo um antigo portal de pedra em uma lua deserta.",
  "Um dragão dormindo em uma montanha de moedas de ouro e placas de vídeo.",
  "Músicos de jazz tocando instrumentos flutuantes em uma rua parisiense chuvosa.",
  "Uma raposa com traje de detetive investigando um mistério em uma floresta noir.",
  "O interior de um relógio cósmico, com planetas como engrenagens.",
];

export const ASPECT_RATIOS: { id: AspectRatio; name: string }[] = [
  { id: '1:1', name: 'Quadrado' },
  { id: '16:9', name: 'Paisagem' },
  { id: '9:16', name: 'Retrato' },
  { id: '4:3', name: 'Clássico' },
  { id: '3:4', name: 'Vertical' },
];

export const IMAGE_QUALITY_OPTIONS: { id: ImageQuality; name: string }[] = [
    { id: 'standard', name: 'Padrão' },
    { id: 'enhanced', name: 'Melhorada' },
    { id: 'ultra', name: 'Ultra Detalhada' },
];

export const CAMERA_ANGLES: { id: CameraAngle; name: string }[] = [
    { id: 'default', name: 'Padrão' },
    { id: 'close-up', name: 'Close-up' },
    { id: 'medium-shot', name: 'Plano Médio' },
    { id: 'long-shot', name: 'Plano Aberto' },
    { id: 'drone-view', name: 'Vista de Drone' },
    { id: 'macro', name: 'Macro' },
];

export const LIGHTING_STYLES: { id: Lighting; name: string }[] = [
    { id: 'default', name: 'Padrão' },
    { id: 'cinematic', name: 'Cinematográfica' },
    { id: 'soft', name: 'Luz Suave' },
    { id: 'dramatic', name: 'Dramática' },
    { id: 'studio', name: 'Estúdio' },
    { id: 'natural', name: 'Luz Natural' },
];

export const TEXT_AUDIENCES: { id: TextAudience; name: string }[] = [
    { id: 'default', name: 'Padrão' },
    { id: 'general', name: 'Público Geral' },
    { id: 'experts', name: 'Especialistas' },
    { id: 'children', name: 'Crianças' },
    { id: 'teenagers', name: 'Adolescentes' },
];

export const TEXT_FORMATS: { id: TextFormat; name: string }[] = [
    { id: 'default', name: 'Padrão' },
    { id: 'paragraph', name: 'Parágrafo' },
    { id: 'bullet-points', name: 'Lista (bullet points)' },
    { id: 'email', name: 'E-mail' },
    { id: 'social-media-post', name: 'Post para Rede Social' },
    { id: 'report', name: 'Relatório' },
];

// --- New Extensive Customization Constants ---

export const PROMPT_COMPLEXITIES: { id: PromptComplexity; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'simple', name: 'Simples' }, { id: 'detailed', name: 'Detalhado' }, { id: 'expert', name: 'Nível Expert' }
];
export const PROMPT_LANGUAGES: { id: PromptLanguage; name: string }[] = [
    { id: 'default', name: 'Padrão (Português)' }, { id: 'pt-br', name: 'Português (BR)' }, { id: 'en-us', name: 'Inglês (US)' }
];
export const PROMPT_STYLES: { id: PromptStyle; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'descriptive', name: 'Descritivo' }, { id: 'technical', name: 'Técnico' }, { id: 'poetic', name: 'Poético' }
];

export const DIALOGUE_SCENARIOS: { id: DialogueScenario; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'customer-service', name: 'Atendimento ao Cliente' }, { id: 'job-interview', name: 'Entrevista de Emprego' }, { id: 'game-npc', name: 'NPC de Jogo' }, { id: 'short-film', name: 'Curta-metragem' }, { id: 'podcast', name: 'Podcast' }
];
export const DIALOGUE_TONES: { id: DialogueTone; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'formal', name: 'Formal' }, { id: 'friendly', name: 'Amigável' }, { id: 'humorous', name: 'Humorístico' }, { id: 'tense', name: 'Tenso' }
];
export const DIALOGUE_FORMATS: { id: DialogueFormat; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'screenplay', name: 'Roteiro (Screenplay)' }, { id: 'transcript', name: 'Transcrição' }, { id: 'novel', name: 'Estilo de Livro' }
];

export const ANALYSIS_DEPTHS: { id: AnalysisDepth; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'quick-summary', name: 'Resumo Rápido' }, { id: 'detailed-breakdown', name: 'Análise Detalhada' }
];
export const TONE_SUGGESTION_SCOPES: { id: ToneSuggestionScope; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'none', name: 'Nenhuma' }, { id: 'subtle', name: 'Sutis' }, { id: 'complete-rewrite', name: 'Reescrita Completa' }
];

export const STORYBOARD_DETAILS: { id: StoryboardDetail; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'simple-sketches', name: 'Esboços Simples' }, { id: 'detailed-scenes', name: 'Cenas Detalhadas' }, { id: 'with-camera-notes', name: 'Com Notas de Câmera' }
];
export const STORYBOARD_STYLES: { id: StoryboardStyle; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'comic-book', name: 'Quadrinhos' }, { id: 'architectural', name: 'Arquitetônico' }, { id: 'cinematic-noir', name: 'Cinematográfico Noir' }
];

export const COLOR_HARMONIES: { id: ColorHarmony; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'complementary', name: 'Complementar' }, { id: 'analogous', name: 'Análoga' }, { id: 'triadic', name: 'Triádica' }, { id: 'monochromatic', name: 'Monocromática' }
];
export const COLOR_INSPIRATIONS: { id: ColorInspiration; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'nature', name: 'Natureza' }, { id: 'urban', name: 'Urbano' }, { id: 'cyberpunk', name: 'Cyberpunk' }, { id: 'vintage', name: 'Vintage' }
];

export const UI_COMPONENT_TYPES: { id: UIComponentType; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'login-screen', name: 'Tela de Login' }, { id: 'dashboard', name: 'Dashboard' }, { id: 'onboarding-flow', name: 'Fluxo de Onboarding' }, { id: 'error-message', name: 'Mensagem de Erro' }, { id: 'button', name: 'Botão (CTA)' }
];
export const UI_TONES: { id: UITone; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'professional', name: 'Profissional' }, { id: 'friendly', name: 'Amigável' }, { id: 'playful', name: 'Divertido' }, { id: 'minimalist', name: 'Minimalista' }
];
export const UI_VERBOSITIES: { id: UIVerbosity; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'concise', name: 'Conciso' }, { id: 'normal', name: 'Normal' }, { id: 'detailed', name: 'Detalhado' }
];

export const FONT_WEIGHTS: { id: FontWeight; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'light', name: 'Light' }, { id: 'regular', name: 'Regular' }, { id: 'bold', name: 'Bold' }, { id: 'black', name: 'Black' }
];
export const FONT_CONTRASTS: { id: FontContrast; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'low', name: 'Baixo' }, { id: 'medium', name: 'Médio' }, { id: 'high', name: 'Alto' }
];
export const FONT_STYLES: { id: FontStyle; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'serif', name: 'Serifada' }, { id: 'sans-serif', name: 'Sem Serifa' }, { id: 'display', name: 'Display' }, { id: 'script', name: 'Cursiva' }
];

export const CODE_LANGUAGES: { id: CodeLanguage; name: string }[] = [
    { id: 'default', name: 'Padrão (Detectar)' }, { id: 'glsl', name: 'GLSL' }, { id: 'p5js', name: 'p5.js' }, { id: 'threejs', name: 'Three.js' }, { id: 'svg', name: 'SVG' }, { id: 'python-turtle', name: 'Python (Turtle)' }
];
export const CODE_PURPOSES: { id: CodePurpose; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'generative-art', name: 'Arte Generativa' }, { id: 'interactive-animation', name: 'Animação Interativa' }, { id: 'shader-effect', name: 'Efeito de Shader' }, { id: 'data-visualization', name: 'Visualização de Dados' }
];
export const CODE_EXPLANATION_LEVELS: { id: CodeExplanationLevel; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'none', name: 'Nenhuma' }, { id: 'commented', name: 'Código Comentado' }, { id: 'full-explanation', name: 'Explicação Completa' }
];

export const BRAND_ARCHETYPES: { id: BrandArchetype; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'innocent', name: 'O Inocente' }, { id: 'sage', name: 'O Sábio' }, { id: 'explorer', name: 'O Explorador' }, { id: 'outlaw', name: 'O Fora da Lei' }, { id: 'magician', name: 'O Mago' }, { id: 'hero', name: 'O Herói' }, { id: 'lover', name: 'O Amante' }, { id: 'jester', name: 'O Bobo da Corte' }, { id: 'everyman', name: 'O Cara Comum' }, { id: 'caregiver', name: 'O Cuidador' }, { id: 'ruler', name: 'O Governante' }
];
export const BRAND_VOICES: { id: BrandVoice; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'professional', name: 'Profissional' }, { id: 'energetic', name: 'Energética' }, { id: 'trustworthy', name: 'Confiável' }, { id: 'rebellious', name: 'Rebelde' }
];

export const PITCH_FORMATS: { id: PitchFormat; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'elevator-pitch', name: 'Elevator Pitch' }, { id: 'email', name: 'E-mail' }, { id: 'slide-deck-summary', name: 'Resumo para Slides' }
];
export const PITCH_AUDIENCES: { id: PitchAudience; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'investors', name: 'Investidores' }, { id: 'customers', name: 'Clientes' }, { id: 'internal-team', name: 'Equipe Interna' }
];

export const ANALYSIS_FOCUSES: { id: AnalysisFocus; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'swot', name: 'Análise SWOT' }, { id: 'trends', name: 'Tendências' }, { id: 'competitors', name: 'Competidores' }, { id: 'customer-segmentation', name: 'Segmentação de Clientes' }
];
export const MARKET_REPORT_STYLES: { id: MarketReportStyle; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'bullet-points', name: 'Lista (Bullet Points)' }, { id: 'executive-summary', name: 'Resumo Executivo' }, { id: 'deep-dive-report', name: 'Relatório Aprofundado' }
];

export const TARGET_PLATFORMS: { id: TargetPlatform; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'blog-post', name: 'Post de Blog' }, { id: 'product-page', name: 'Página de Produto' }, { id: 'landing-page', name: 'Landing Page' }, { id: 'youtube-description', name: 'Descrição de YouTube' }
];
export const KEYWORD_DENSITIES: { id: KeywordDensity; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'low', name: 'Baixa' }, { id: 'balanced', name: 'Balanceada' }, { id: 'high', name: 'Alta' }
];

export const GAME_GENRES: { id: GameGenre; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'rpg', name: 'RPG' }, { id: 'fps', name: 'FPS' }, { id: 'strategy', name: 'Estratégia' }, { id: 'puzzle', name: 'Puzzle' }, { id: 'platformer', name: 'Plataforma' }, { id: 'survival', name: 'Sobrevivência' }
];
export const MECHANIC_NOVELTIES: { id: MechanicNovelty; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'classic', name: 'Clássica' }, { id: 'twist-on-classic', name: 'Variação de um Clássico' }, { id: 'highly-innovative', name: 'Altamente Inovadora' }
];

export const QUEST_TYPES: { id: QuestType; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'main-story', name: 'Missão Principal' }, { id: 'side-quest', name: 'Missão Secundária' }, { id: 'fetch-quest', name: 'Missão de Coleta' }, { id: 'escort-mission', name: 'Missão de Escolta' }, { id: 'bounty-hunt', name: 'Caça a Recompensa' }
];
export const QUEST_COMPLEXITIES: { id: QuestComplexity; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'simple', name: 'Simples' }, { id: 'multi-step', name: 'Múltiplas Etapas' }, { id: 'branching-paths', name: 'Caminhos Ramificados' }
];

export const WORLD_GENRES: { id: WorldGenre; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'high-fantasy', name: 'Alta Fantasia' }, { id: 'sci-fi', name: 'Ficção Científica' }, { id: 'dystopian', name: 'Distopia' }, { id: 'steampunk', name: 'Steampunk' }, { id: 'cyberpunk', name: 'Cyberpunk' }, { id: 'post-apocalyptic', name: 'Pós-apocalíptico' }
];
export const WORLD_SCOPES: { id: WorldScope; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'single-city', name: 'Uma Cidade' }, { id: 'kingdom', name: 'Um Reino' }, { id: 'continent', name: 'Um Continente' }, { id: 'planet', name: 'Um Planeta' }, { id: 'galaxy', name: 'Uma Galáxia' }
];

export const EXPERIENCE_FORMATS: { id: ExperienceFormat; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'text-adventure', name: 'Aventura em Texto' }, { id: 'choice-based-narrative', name: 'Narrativa de Escolhas' }, { id: 'interactive-poem', name: 'Poema Interativo' }, { id: 'branching-scenario', name: 'Cenário Ramificado' }
];
export const NARRATIVE_COMPLEXITIES: { id: NarrativeComplexity; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'linear', name: 'Linear' }, { id: 'simple-branching', name: 'Ramificação Simples' }, { id: 'complex-web', name: 'Teia Complexa' }
];

export const MEDITATION_FOCUSES: { id: MeditationFocus; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'breathing', name: 'Respiração' }, { id: 'body-scan', name: 'Escaneamento Corporal' }, { id: 'gratitude', name: 'Gratidão' }, { id: 'stress-relief', name: 'Alívio de Estresse' }, { id: 'sleep', name: 'Sono' }
];
export const MEDITATION_STYLES: { id: MeditationStyle; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'guided-imagery', name: 'Visualização Guiada' }, { id: 'mindfulness', name: 'Mindfulness' }, { id: 'transcendental', name: 'Transcendental' }
];

export const QUESTION_TYPES: { id: QuestionType; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'multiple-choice', name: 'Múltipla Escolha' }, { id: 'true-false', name: 'Verdadeiro ou Falso' }, { id: 'open-ended', name: 'Resposta Aberta' }, { id: 'fill-in-the-blanks', name: 'Preencher Lacunas' }
];
export const DIFFICULTY_LEVELS: { id: DifficultyLevel; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'easy', name: 'Fácil' }, { id: 'medium', name: 'Médio' }, { id: 'hard', name: 'Difícil' }
];
export const LEARNING_STYLES: { id: LearningStyle; name: string }[] = [
    { id: 'default', name: 'Padrão' }, { id: 'visual', name: 'Visual' }, { id: 'auditory', name: 'Auditivo' }, { id: 'kinesthetic', name: 'Cinestésico' }, { id: 'reading-writing', name: 'Leitura/Escrita' }
];

export const LOADING_MESSAGES: string[] = [
    "Consultando as musas digitais...",
    "Misturando cores na paleta neural...",
    "Renderizando pixels com precisão quântica...",
    "Polindo os detalhes da sua obra-prima...",
];
