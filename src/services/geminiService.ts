import { GoogleGenAI, Modality, Type, GenerateContentResponse } from "@google/genai";
import type { CreateFunction, AspectRatio, EditFunction, ImageQuality, CameraAngle, Lighting, TextAudience, TextFormat } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY as string });

// --- Module-level, highly-specific instruction for text accuracy ---
const textAccuracyInstruction = `
    ULTRA-CRITICAL INSTRUCTION: TEXT ACCURACY IN PORTUGUESE.
    Your most important task is to render or modify text with perfect spelling.
    -   LANGUAGE: Portuguese (Brazil).
    -   REQUIREMENT: The text must be rendered EXACTLY as requested by the user, character for character. Pay extreme attention to accents and special characters (like ç, á, ã, etc.).
    -   VERIFICATION: Double-check your spelling before finalizing the image.
    -   PRIORITY: Text accuracy is the absolute #1 priority, above all other image attributes. Do not add, remove, or change any words or letters.`;


const getMimeTypeFromBase64 = (base64: string): string => {
    const signature = base64.substring(0, 20); // Check the first few characters for signatures
    if (signature.startsWith('iVBO')) return 'image/png';
    if (signature.startsWith('R0lG')) return 'image/gif';
    if (signature.startsWith('UklG')) return 'image/webp';
    return 'image/jpeg'; // Default for JPG and others
};

/**
 * Analyzes a prompt to extract specific text to be rendered and creates a modified prompt
 * for the image generator that leaves a placeholder for the text.
 * @param prompt The original user prompt.
 * @returns An object containing the text to render and the modified prompt.
 */
async function extractTextFromPrompt(prompt: string): Promise<{ text: string | null; modifiedPrompt: string }> {
    // A simple regex to quickly find quoted text might be a good first pass
    const quoteRegex = /['"“](.*?)['"”]/;
    const match = prompt.match(quoteRegex);

    // If there's a clear quote and it's a significant part of the prompt, use it.
    if (match && match[1] && match[1].trim().length > 0) {
        const text = match[1].trim();
        const modifiedPrompt = prompt.replace(quoteRegex, " with a blank space for text ").replace(/says|saying|titled|with the words|with the text/gi, "").trim();
        return { text, modifiedPrompt };
    }

    // Fallback to AI for more complex cases
    try {
        const schema = {
            type: Type.OBJECT,
            properties: {
                textToRender: {
                    type: Type.STRING,
                    description: "The exact text that should be written or rendered in the image (e.g., a company name for a logo, a word on a sign). If no specific text should be rendered, return null.",
                },
                promptForImage: {
                    type: Type.STRING,
                    description: "A modified version of the original prompt, suitable for an image generation model. This prompt should describe the scene but instruct the model to leave a blank space, banner, or suitable area for the text to be added later. For example, for 'a storefront with a sign that says OPEN', the modified prompt could be 'a storefront with a blank sign'.",
                }
            },
            required: ["textToRender", "promptForImage"]
        };

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: {
                parts: [{
                    text: `Analyze the following user prompt for an image generation task. Your goal is to identify if there is specific text that needs to be written in the image.

                    1.  Extract the **exact** text to be rendered.
                    2.  Rewrite the prompt to describe the scene **without** the text, but with a placeholder for it.

                    Original prompt: "${prompt}"`
                }]
            },
            config: {
                responseMimeType: "application/json",
                responseSchema: schema,
            },
        });

        const result = JSON.parse(response.text);
        if (result.textToRender && result.textToRender.trim().length > 0 && result.textToRender.toLowerCase() !== 'null') {
            return { text: result.textToRender.trim(), modifiedPrompt: result.promptForImage };
        }
    } catch (e) {
        console.error("Error extracting text from prompt, proceeding without text rendering:", e);
    }
    
    return { text: null, modifiedPrompt: prompt };
}

const addWatermark = (base64Image: string): Promise<string> => {
    return new Promise((resolve) => {
        const mimeType = getMimeTypeFromBase64(base64Image);
        const img = new Image();
        img.src = `data:${mimeType};base64,${base64Image}`;
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                resolve(base64Image); // Return original if context fails
                return;
            }

            // Draw original image
            ctx.drawImage(img, 0, 0);

            // Watermark properties
            const watermarkText = 'Nulix AI Generator';
            const padding = Math.max(20, img.width * 0.015);
            let fontSize = img.width / 40;
            if (fontSize > 64) fontSize = 64;
            if (fontSize < 12) fontSize = 12;

            ctx.font = `bold ${fontSize}px Arial`;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'bottom';
            
            // Add a subtle shadow for better visibility
            ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
            ctx.shadowBlur = 5;
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 2;
            
            ctx.fillText(watermarkText, canvas.width - padding, canvas.height - padding);

            // Get watermarked image as base64
            resolve(canvas.toDataURL(mimeType).split(',')[1]);
        };
        img.onerror = () => {
            // On error, return the original image to not break the flow
            resolve(base64Image);
        };
    });
};

export const fileToBase64 = (file: File): Promise<{base64: string, type: string}> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        const result = reader.result as string;
        const [meta, data] = result.split(',');
        const type = meta.split(':')[1].split(';')[0];
        resolve({ base64: data, type: type });
    };
    reader.onerror = error => reject(error);
  });
};

const getCreatePrompt = (
    basePrompt: string, style: CreateFunction, quality: ImageQuality,
    cameraAngle: CameraAngle, lighting: Lighting, chaos: number
): string => {
    const qualityModifiers: { [key in ImageQuality]?: string } = {
        'enhanced': 'high quality, sharp, detailed, professional photography',
        'ultra': 'masterpiece, hyperrealistic, photorealistic, ultra-detailed, 8k resolution, Unreal Engine 5 render, cinematic lighting, intricate details, sharp focus',
    };

    const stylePrompts: { [key: string]: string } = {
        '3d-model': '3d model, rendered in octane, cinematic lighting, detailed',
        'abstract': 'abstract art, non-representational, geometric shapes, bold colors',
        'sticker': 'sticker style, vector art, vibrant colors, white background, clean edges',
        'anime': 'detailed anime style, vibrant, cinematic, studio ghibli and makoto shinkai inspired',
        'watercolor': 'watercolor painting, soft edges, vibrant colors, paper texture',
        'art-deco': 'art deco style, elegant, geometric patterns, gold and black, 1920s style',
        'conceptual-art': 'concept art, detailed, atmospheric, for a video game, cinematic',
        'line-art': 'line art, black and white, minimalist, clean lines',
        'phonk-art': 'phonk art style, 90s Memphis visuals, drifting cars, dark, gritty, VHS aesthetic, cowbell',
        'pixel-art': 'pixel art, 16-bit, retro gaming style, detailed',
        'pop-art': 'pop art, vibrant colors, bold outlines, Andy Warhol style',
        'cartoon': 'modern cartoon style, vibrant, clean lines, pixar animation style',
        'cel-shading': 'cel shading, anime look, bold outlines, flat colors, video game style',
        'cinematic': 'cinematic shot, dramatic lighting, detailed, 8k, film grain',
        'cyberpunk': 'cyberpunk style, neon lighting, futuristic city, dystopian, blade runner aesthetic',
        'sketch': 'pencil sketch style, hand-drawn, rough lines, charcoal texture, black and white',
        'photo-studio': 'professional studio photography, clean background, high detail, studio lighting, soft shadows, 8k, photorealistic',
        'disney': 'disney pixar animation style, 3d render, cute, vibrant colors',
        'fantasy': 'epic fantasy art, detailed, majestic, lord of the rings style, atmospheric lighting',
        'photorealistic': 'photorealistic, 8k, sharp focus, detailed, high quality photo',
        'futuristic': 'futuristic style, sleek, advanced technology, sci-fi, chrome and neon',
        'glitch-art': 'glitch art style, datamoshing, CRT screen distortion, vibrant neon colors, digital artifacts',
        'gothic': 'gothic art style, dark, mysterious, ornate details, medieval architecture, dramatic',
        'graffiti': 'graffiti street art style, spray paint, vibrant colors, bold lettering, urban',
        'hyperrealistic': 'hyperrealistic, extremely detailed, lifelike, 8k resolution, Unreal Engine 5 render',
        'comic-book': 'comic book style, bold lines, cel shading, dynamic action, marvel comics style',
        'impressionism': 'impressionism style, claude monet, soft brush strokes, natural light, plein air',
        'isometric': 'isometric 3d, clean design, vibrant colors, detailed, diorama',
        'logo': `clean vector logo for a company, minimalist, professional, typography based on the word "${basePrompt}"`,
        'low-poly': 'low poly art, simple shapes, vibrant colors, minimalist, 3d render',
        'minimalist': 'minimalist style, simple, clean, few colors, negative space',
        'noir': 'film noir style, black and white, high contrast, dramatic shadows, 1940s detective aesthetic',
        'oil-painting': 'classic oil painting, thick brush strokes, classic art style, Rembrandt lighting',
        'origami': 'origami paper art style, folded paper, clean lines, geometric',
        'custom': '',
        'free': '',
        'psychedelic': 'psychedelic art, vibrant swirling colors, fractal patterns, trippy visuals, 60s rock poster style',
        'retro': 'retro 80s style, neon grids, synthwave aesthetic, vibrant pinks and blues',
        'steampunk': 'steampunk, gears, clockwork, victorian aesthetic, brass and copper',
        'surrealism': 'surrealism, dreamlike, strange, salvador dali style, unexpected juxtapositions',
        'tribal': 'tribal art style, bold patterns, earthy tones, indigenous patterns',
        'ukiyo-e': 'ukiyo-e Japanese woodblock print style, Hokusai, traditional, elegant lines',
        'vaporwave': 'vaporwave aesthetic, roman busts, pastel pinks and blues, 90s computer graphics, nostalgic',
    };
    
    const cameraAnglePrompts: { [key in CameraAngle]?: string } = {
        'close-up': 'close-up shot', 'medium-shot': 'medium shot', 'long-shot': 'long shot, wide angle',
        'drone-view': 'drone view, aerial shot', 'macro': 'macro photography',
    };

    const lightingPrompts: { [key in Lighting]?: string } = {
        'cinematic': 'cinematic lighting, dramatic shadows', 'soft': 'soft light, diffused lighting',
        'dramatic': 'dramatic lighting, high contrast', 'studio': 'studio lighting, professional',
        'natural': 'natural light, morning light',
    };
    
    const chaosPrompts: { [key: number]: string } = {
        25: 'a little bit weird, unusual', 50: 'surreal, strange, bizarre',
        75: 'highly surreal, abstract, psychedelic, experimental', 100: 'maximum chaos, nonsense, pure abstraction, avant-garde'
    };
    const chaosDescriptor = chaos > 0 ? Object.entries(chaosPrompts).reduce((acc, [key, value]) => chaos >= parseInt(key) ? value : acc, '') : '';


    const qualityDescriptor = qualityModifiers[quality] || '';
    const styleDescriptor = stylePrompts[style] || '';
    const angleDescriptor = cameraAnglePrompts[cameraAngle] || '';
    const lightingDescriptor = lightingPrompts[lighting] || '';
    
    if (style === 'logo') return styleDescriptor;
    
    const fullPrompt = [qualityDescriptor, styleDescriptor, angleDescriptor, lightingDescriptor, chaosDescriptor, basePrompt]
        .filter(Boolean).join(', ');
        
    return fullPrompt.trim().replace(/^,|,$/g, '');
}

export const generateImage = async (prompt: string, func: CreateFunction, aspectRatio: AspectRatio, negativePrompt: string, imageQuality: ImageQuality, referenceImage: string | null, cameraAngle: CameraAngle, lighting: Lighting, chaos: number): Promise<string> => {
    try {
        if (referenceImage) {
            const fullPrompt = `Based on the style, composition, and subject of the provided image, create a new and unique image that also incorporates the following theme: "${prompt}". Do not just copy the image. Re-imagine it. ${textAccuracyInstruction}`;
             const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image-preview',
                contents: {
                    parts: [
                        { inlineData: { data: referenceImage, mimeType: getMimeTypeFromBase64(referenceImage) } },
                        { text: fullPrompt },
                    ],
                },
                config: {
                    responseModalities: [Modality.IMAGE, Modality.TEXT],
                },
            });

            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    return addWatermark(part.inlineData.data);
                }
            }
            throw new Error("No image was generated from the reference.");
        }

        const { text: textToRender, modifiedPrompt } = await extractTextFromPrompt(prompt);
        const fullPrompt = getCreatePrompt(modifiedPrompt, func, imageQuality, cameraAngle, lighting, chaos);
        
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const config: any = {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: aspectRatio,
        };

        if (negativePrompt) {
            config.negativePrompt = negativePrompt;
        }
        
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: fullPrompt,
            config: config,
        });

        if (!response.generatedImages || response.generatedImages.length === 0) {
            throw new Error("No image was generated.");
        }

        let resultImage = response.generatedImages[0].image.imageBytes;

        if (textToRender) {
            const textInpaintPrompt = `
                TASK: PERFECT TEXT RENDERING (INPAINTING)
                LANGUAGE: PORTUGUESE (BRAZIL)
                
                CRITICAL MISSION: You must render text onto the provided image. The text MUST BE an EXACT, character-for-character match to the user's request. Spelling is the #1 priority.
                
                TEXT TO RENDER: "${textToRender}"
                
                INSTRUCTIONS:
                1.  Locate the blank area on the image designed for text.
                2.  Render the text EXACTLY as shown above. DO NOT misspell, add, or omit any characters. The text is in PORTUGUESE. Pay extreme attention to accents and special characters (like ç, á, ã, etc.).
                3.  Match the style, perspective, and lighting of the surrounding image so the text looks natural.
                4.  BEFORE finalizing, internally verify your rendered text against the requested text: "${textToRender}". If it's not a perfect match, you MUST correct it. Failure to render the text correctly is a critical failure.
            `;

            const textResponse = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image-preview',
                contents: {
                    parts: [
                        { inlineData: { data: resultImage, mimeType: getMimeTypeFromBase64(resultImage) } },
                        { text: textInpaintPrompt },
                    ],
                },
                config: {
                    responseModalities: [Modality.IMAGE, Modality.TEXT],
                },
            });

            let foundImage = false;
            for (const part of textResponse.candidates[0].content.parts) {
                if (part.inlineData) {
                    resultImage = part.inlineData.data;
                    foundImage = true;
                    break; 
                }
            }
            if (!foundImage) {
                 console.warn("Text inpainting step did not return an image, returning base image.");
            }
        }
        
        return addWatermark(resultImage);

    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate image.");
    }
};

export const editImage = async (prompt: string, func: EditFunction, editImages: string[], referenceImage?: string | null): Promise<string> => {
    try {
        if (!editImages || editImages.length === 0) {
            throw new Error("No images provided for editing.");
        }
        
        const strictEditingInstruction = `
            CRITICAL INSTRUCTION: You are a precise photo editor. Your ONLY job is to perform the user's specific request.
            - DO NOT alter the original image's composition, framing, or aspect ratio.
            - DO NOT add any external elements like phone frames, mockups, or extra objects unless the user explicitly asks for them.
            - The output MUST be a direct modification of the source image, maintaining its original context.
            - If the user asks to "add a hat", you add only a hat. Nothing else changes.`;

        const parts: ({ text: string } | { inlineData: { data: string, mimeType: string } })[] = [];
        
        if (referenceImage) {
            parts.push({ text: "I need you to edit an image for me. The first image I'm giving you is the one you need to modify. Let's call it the **Source Image**." });
            parts.push({ inlineData: { data: editImages[0], mimeType: getMimeTypeFromBase64(editImages[0]) } });

            parts.push({ text: "Great. Now, the second image I'm providing is just for style inspiration. Do not edit this one. Let's call it the **Reference Image**." });
            parts.push({ inlineData: { data: referenceImage, mimeType: getMimeTypeFromBase64(referenceImage) } });
            
            parts.push({ text: `Here is my request: "${prompt}". Remember, the final result must be an edited version of the **Source Image**, not the Reference Image.\n\n${strictEditingInstruction}\n\n${textAccuracyInstruction}` });

        } else {
            let simplePrompt = "";

            switch (func) {
                case 'add-remove':
                    simplePrompt = `Task: Add or remove something from the image. User request: ${prompt}.`;
                    break;
                case 'retouch':
                    simplePrompt = `Task: Perform a fine-grained retouch on the image. User request: ${prompt}. Examples: remove blemishes, fix small tears, correct colors in a specific area.`;
                    break;
                case 'style':
                    simplePrompt = `Task: Apply a new artistic style to the entire image. The new style is: ${prompt}.`;
                    break;
                case 'change-background':
                    simplePrompt = `Task: Change the background of this image. The new background should be: ${prompt}. Keep the main subject untouched.`;
                    break;
                case 'expand-image':
                    simplePrompt = `Task: Expand the image (outpainting). The user wants to see what's beyond the current frame. Use this description for the new content: ${prompt}. If the prompt is empty, creatively expand the image based on its content.`;
                    break;
                case 'colorize':
                    simplePrompt = `Task: Colorize this black and white image. Apply realistic and natural colors. The user might provide some hints: ${prompt}`;
                    break;
                 case 'compose':
                    simplePrompt = `Task: Compose the provided images together into a single, cohesive scene. User instruction on how to merge them: ${prompt}`;
                    break;
                default:
                    simplePrompt = prompt;
            }

            const imagesToProcess = func === 'compose' ? editImages : [editImages[0]];
            imagesToProcess.forEach(imgBase64 => {
                parts.push({ inlineData: { data: imgBase64, mimeType: getMimeTypeFromBase64(imgBase64) } });
            });

            const finalInstruction = [simplePrompt, strictEditingInstruction, textAccuracyInstruction].join('\n\n');
            parts.push({ text: finalInstruction });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: parts,
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });
        
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return addWatermark(part.inlineData.data);
            }
        }
        throw new Error("No edited image was returned.");

    } catch (error) {
        console.error("Error editing image:", error);
        throw new Error("Failed to edit image.");
    }
};

export const inpaintImage = async (originalImage: string, maskImage: string, prompt: string): Promise<string> => {
    try {
        const inpaintPrompt = `
            TASK: PRECISION INPAINTING FOR TEXT CORRECTION
            You are provided with three inputs:
            1.  The 'Original Image'.
            2.  A 'Mask Image' (black with a white shape indicating the area to change).
            3.  A 'User Prompt' with the new content.

            CRITICAL MISSION: Replace the content inside the masked area of the Original Image with the content from the User Prompt.
            USER PROMPT: "${prompt}"

            INSTRUCTIONS:
            1.  Use the Mask Image to identify the precise region to change. Do not alter anything outside the white area of the mask.
            2.  Render the new content from the User Prompt.
            3.  If the prompt is text, it MUST BE an EXACT, character-for-character match. Spelling is the #1 priority. This is for PORTUGUESE (BRAZIL), so pay extreme attention to accents (ç, á, ã).
            4.  The new content must seamlessly blend with the Original Image in terms of style, perspective, lighting, and texture.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [
                    { inlineData: { data: originalImage, mimeType: getMimeTypeFromBase64(originalImage) } },
                    { inlineData: { data: maskImage, mimeType: 'image/png' } },
                    { text: inpaintPrompt },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });
        
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                // The inpainting model doesn't add a watermark, so we don't need to add one here.
                // It's modifying an already-watermarked image.
                return part.inlineData.data;
            }
        }
        throw new Error("No inpainted image was returned.");

    } catch (error) {
        console.error("Error inpainting image:", error);
        throw new Error("Failed to inpaint image.");
    }
};

export const enhanceImage = async (image: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [
                    { inlineData: { data: image, mimeType: getMimeTypeFromBase64(image) } },
                    { text: "Enhance this image. Improve sharpness, details, lighting, and overall quality. Make it look more professional and high-resolution." },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });
        
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return addWatermark(part.inlineData.data);
            }
        }
        throw new Error("No enhanced image was returned.");

    } catch (error) {
        console.error("Error enhancing image:", error);
        throw new Error("Failed to enhance image.");
    }
};

// --- NEW Text and Structured Content Generation ---

export const generateGenericText = async (prompt: string, systemInstruction?: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [{ text: prompt }] },
            config: {
                ...(systemInstruction && { systemInstruction }),
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error generating generic text:", error);
        throw new Error("Falha ao gerar texto.");
    }
};

export const groundedSearch = async (prompt: string): Promise<GenerateContentResponse> => {
    try {
        const response = await ai.models.generateContent({
           model: "gemini-2.5-flash",
           contents: prompt,
           config: {
             tools: [{googleSearch: {}}],
           },
        });
        return response;
    } catch (error) {
        console.error("Error with grounded search:", error);
        throw new Error("Falha ao realizar a pesquisa.");
    }
};

export const generateStructuredContent = async (prompt: string, schema: any, systemInstruction?: string): Promise<any> => {
     try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: { parts: [{ text: prompt }] },
            config: {
                ...(systemInstruction && { systemInstruction }),
                responseMimeType: "application/json",
                responseSchema: schema,
            },
        });
        return JSON.parse(response.text);
    } catch (error) {
        console.error("Error generating structured content:", error);
        throw new Error("Falha ao gerar conteúdo estruturado.");
    }
};

// --- Schemas for Structured Content ---

export const personaSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Nome fictício da persona." },
    age: { type: Type.INTEGER, description: "Idade da persona." },
    role: { type: Type.STRING, description: "Profissão ou papel principal da persona." },
    bio: { type: Type.STRING, description: "Uma biografia curta e envolvente." },
    goals: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Principais objetivos e motivações." },
    frustrations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Principais frustrações e pontos de dor." },
  },
  required: ["name", "age", "role", "bio", "goals", "frustrations"]
};

export const colorPaletteSchema = {
    type: Type.OBJECT,
    properties: {
        paletteName: { type: Type.STRING, description: "Um nome criativo para a paleta de cores." },
        colors: {
            type: Type.ARRAY,
            description: "Uma lista de 3 a 7 códigos de cores hexadecimais.",
            items: { 
                type: Type.OBJECT,
                properties: {
                    hex: { type: Type.STRING, description: "O código de cor hexadecimal (ex: '#RRGGBB')." },
                    name: { type: Type.STRING, description: "Um nome descritivo para a cor." },
                },
                required: ["hex", "name"],
            }
        },
        description: { type: Type.STRING, description: "Uma breve descrição do mood e uso da paleta." }
    },
    required: ["paletteName", "colors", "description"]
};

export const seoOptimizerSchema = {
    type: Type.OBJECT,
    properties: {
        primaryKeyword: { type: Type.STRING, description: "A principal palavra-chave identificada no texto." },
        secondaryKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Uma lista de palavras-chave secundárias relevantes." },
        suggestedTitle: { type: Type.STRING, description: "Uma sugestão de título otimizado para SEO (máx. 60 caracteres)." },
        suggestedMetaDescription: { type: Type.STRING, description: "Uma sugestão de meta descrição (máx. 160 caracteres)." },
        analysis: { type: Type.STRING, description: "Uma breve análise do texto e recomendações para melhoria." },
    },
    required: ["primaryKeyword", "secondaryKeywords", "suggestedTitle", "suggestedMetaDescription", "analysis"]
};

export const uiUxWriterSchema = {
    type: Type.OBJECT,
    properties: {
        component: { type: Type.STRING, description: "O componente de UI para o qual o texto foi escrito (ex: 'Botão de Login', 'Tela de Boas-Vindas')." },
        suggestions: {
            type: Type.ARRAY,
            description: "Uma lista de 2 a 3 sugestões de microcopy.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING, description: "Sugestão de título ou cabeçalho." },
                    body: { type: Type.STRING, description: "Sugestão de corpo de texto ou instrução." },
                    cta: { type: Type.STRING, description: "Sugestão de texto para o Call-to-Action (botão)." },
                    rationale: { type: Type.STRING, description: "Justificativa para a sugestão com base nos princípios de UX Writing." },
                },
                 required: ["title", "body", "cta", "rationale"],
            }
        }
    },
    required: ["component", "suggestions"]
};

export const pitchWriterSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING, description: "Um título impactante para o pitch." },
        tagline: { type: Type.STRING, description: "Um slogan curto e memorável." },
        problem: { type: Type.STRING, description: "A descrição clara do problema que está sendo resolvido." },
        solution: { type: Type.STRING, description: "A descrição da solução, produto ou serviço." },
        targetAudience: { type: Type.STRING, description: "Descrição do público-alvo principal." },
        callToAction: { type: Type.STRING, description: "Uma chamada para ação clara e direta." }
    },
    required: ["title", "tagline", "problem", "solution", "targetAudience", "callToAction"]
};

export const marketAnalyzerSchema = {
    type: Type.OBJECT,
    properties: {
        marketSummary: { type: Type.STRING, description: "Um resumo geral do mercado." },
        keyTrends: { type: Type.ARRAY, items: { type: Type.STRING }, description: "As principais tendências atuais do mercado." },
        competitors: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    strengths: { type: Type.STRING },
                    weaknesses: { type: Type.STRING }
                },
                 required: ["name", "strengths", "weaknesses"]
            }
        },
        opportunities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Potenciais oportunidades de negócio ou nichos." }
    },
    required: ["marketSummary", "keyTrends", "competitors", "opportunities"]
};

export const gameMechanicSchema = {
    type: Type.OBJECT,
    properties: {
        mechanicName: { type: Type.STRING, description: "Um nome criativo para a mecânica de jogo." },
        concept: { type: Type.STRING, description: "O conceito principal da mecânica em uma frase." },
        coreLoop: { type: Type.STRING, description: "A descrição do ciclo de jogo principal (core loop)." },
        playerActions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "As principais ações que o jogador pode realizar relacionadas a esta mecânica." },
        rules: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Uma lista das regras mais importantes da mecânica." }
    },
    required: ["mechanicName", "concept", "coreLoop", "playerActions", "rules"]
};

export const questGeneratorSchema = {
    type: Type.OBJECT,
    properties: {
        questTitle: { type: Type.STRING, description: "O título da missão (quest)." },
        objective: { type: Type.STRING, description: "O objetivo principal da missão." },
        questGiver: { type: Type.STRING, description: "O personagem (NPC) que dá a missão ao jogador." },
        keySteps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Uma lista dos passos ou etapas principais para completar a missão." },
        reward: { type: Type.STRING, description: "A recompensa que o jogador recebe ao completar a missão." }
    },
    required: ["questTitle", "objective", "questGiver", "keySteps", "reward"]
};

export const learningAssistantSchema = {
    type: Type.OBJECT,
    properties: {
        topic: { type: Type.STRING, description: "O tópico do quiz." },
        questions: {
            type: Type.ARRAY,
            description: "Uma lista de 3 a 5 perguntas sobre o tópico.",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING, description: "A pergunta." },
                    options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Uma lista de 4 opções de resposta." },
                    correctAnswerIndex: { type: Type.INTEGER, description: "O índice da resposta correta (de 0 a 3)." },
                    explanation: { type: Type.STRING, description: "Uma breve explicação do porquê a resposta está correta." }
                },
                required: ["question", "options", "correctAnswerIndex", "explanation"]
            }
        }
    },
    required: ["topic", "questions"]
};

export const brandIdentitySchema = {
    type: Type.OBJECT,
    properties: {
        brandName: { type: Type.STRING, description: "Um nome de marca criativo e único." },
        tagline: { type: Type.STRING, description: "Um slogan curto e memorável para a marca." },
        colorPalette: {
            type: Type.OBJECT,
            properties: {
                primary: { type: Type.STRING, description: "Cor primária (HEX code)." },
                secondary: { type: Type.STRING, description: "Cor secundária (HEX code)." },
                accent: { type: Type.STRING, description: "Cor de destaque (HEX code)." },
            },
            required: ["primary", "secondary", "accent"]
        },
        fontPairing: {
            type: Type.OBJECT,
            properties: {
                heading: { type: Type.STRING, description: "Nome de uma fonte sugerida para títulos (ex: 'Montserrat')." },
                body: { type: Type.STRING, description: "Nome de uma fonte sugerida para corpo de texto (ex: 'Lato')." }
            },
            required: ["heading", "body"]
        },
        logoConcept: { type: Type.STRING, description: "Uma breve descrição de um conceito de logo para a marca."}
    },
    required: ["brandName", "tagline", "colorPalette", "fontPairing", "logoConcept"]
};

export const fontGeneratorSchema = {
    type: Type.OBJECT,
    properties: {
        fontName: { type: Type.STRING, description: "Um nome fictício para a fonte gerada." },
        category: { type: Type.STRING, description: "A categoria da fonte (ex: Serif, Sans-serif, Display)." },
        description: { type: Type.STRING, description: "Uma descrição do estilo, personalidade e uso ideal da fonte." },
        characteristics: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Uma lista das principais características visuais (ex: 'altas hastes ascendentes', 'terminais arredondados')."
        },
    },
    required: ["fontName", "category", "description", "characteristics"]
};
