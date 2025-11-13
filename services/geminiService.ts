
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import type { ImageResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash-image';

export const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        if (typeof reader.result === 'string') {
            resolve(reader.result.split(',')[1]);
        } else {
            reject(new Error('Failed to read file as a data URL string.'));
        }
    };
    reader.onerror = (error) => reject(error);
  });

const extractImageFromResponse = (response: GenerateContentResponse): ImageResult | null => {
    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData) {
            return {
                base64: part.inlineData.data,
                mimeType: part.inlineData.mimeType,
            };
        }
    }
    return null;
}

export const generateImage = async (prompt: string): Promise<ImageResult | null> => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        return extractImageFromResponse(response);
    } catch (error) {
        console.error('Error generating image:', error);
        throw error;
    }
};

export const editImage = async (base64ImageData: string, mimeType: string, prompt: string): Promise<ImageResult | null> => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: base64ImageData,
                            mimeType: mimeType,
                        },
                    },
                    { text: prompt },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        return extractImageFromResponse(response);
    } catch (error) {
        console.error('Error editing image:', error);
        throw error;
    }
};
