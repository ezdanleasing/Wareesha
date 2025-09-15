
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { GeneratedImage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64,
      mimeType,
    },
  };
};

export const enhancePhoto = async (
  base64: string,
  mimeType: string,
  prompt: string
): Promise<GeneratedImage[]> => {
  const model = 'gemini-2.5-flash-image-preview';
  const imagePart = fileToGenerativePart(base64, mimeType);
  
  const textPrompt = prompt.trim()
    ? `Enhance this photo according to the following instructions: ${prompt}`
    : 'Enhance this photo. Improve its quality, lighting, sharpness, and color vibrancy to make it look more professional and appealing.';

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: model,
    contents: {
      parts: [imagePart, { text: textPrompt }],
    },
    config: {
      responseModalities: [Modality.IMAGE, Modality.TEXT],
    },
  });

  const generatedImages: GeneratedImage[] = [];
  
  for (const part of response.candidates[0].content.parts) {
      if(part.inlineData) {
        generatedImages.push({
            id: `enhanced-${Date.now()}`,
            base64: part.inlineData.data,
            prompt: textPrompt,
        });
      }
  }

  if(generatedImages.length === 0) {
    throw new Error("The AI could not generate an enhanced image. Please try again.");
  }

  return generatedImages;
};

export const createImageSeries = async (
  base64: string,
  mimeType: string,
  prompt: string,
  count: number
): Promise<GeneratedImage[]> => {
  if (!prompt.trim()) {
    throw new Error("A prompt is required to generate an image series.");
  }

  const imagePart = fileToGenerativePart(base64, mimeType);

  // Step 1: Use a vision model to generate a detailed prompt for the image generator.
  const promptGeneratorModel = 'gemini-2.5-flash';
  const metaPrompt = `Based on the user's request: "${prompt}" and the provided image, create one single, highly detailed, and descriptive prompt for an AI image generation model like Imagen. The prompt should capture the key subjects, style, and artistic essence of the user's request and the reference image. Describe the scene, characters, lighting, and mood vividly. Do not mention the original image; create a standalone prompt that generates new images inspired by it.`;
  
  const promptGenerationResponse = await ai.models.generateContent({
      model: promptGeneratorModel,
      contents: {
          parts: [{text: metaPrompt}, imagePart]
      }
  });

  const detailedPrompt = promptGenerationResponse.text;

  // Step 2: Use the image generation model with the detailed prompt.
  const imageGeneratorModel = 'imagen-4.0-generate-001';
  const imageResponse = await ai.models.generateImages({
    model: imageGeneratorModel,
    prompt: detailedPrompt,
    config: {
      numberOfImages: count,
      aspectRatio: '1:1',
      outputMimeType: 'image/png',
    },
  });

  if (!imageResponse.generatedImages || imageResponse.generatedImages.length === 0) {
    throw new Error("The AI could not generate any images for the series. Try a different prompt.");
  }
  
  return imageResponse.generatedImages.map((img, index) => ({
      id: `series-${Date.now()}-${index}`,
      base64: img.image.imageBytes,
      prompt: detailedPrompt,
  }));
};
