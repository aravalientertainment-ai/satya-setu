'use server';

import { enhanceAudioExpressiveness } from '@/ai/flows/enhance-audio-expressiveness';
import type { EnhanceAudioExpressivenessOutput } from '@/ai/flows/enhance-audio-expressiveness';
import { generatePoster } from '@/ai/flows/generate-poster-flow';
import type { GeneratePosterOutput } from '@/ai/flows/generate-poster-flow';

export async function generateEnhancedAudioAction(text: string): Promise<{ audioData: EnhanceAudioExpressivenessOutput | null; error: string | null; }> {
    if (!text) {
        return { audioData: null, error: 'Text input cannot be empty.' };
    }
    try {
        const result = await enhanceAudioExpressiveness(text);
        return { audioData: result, error: null };
    } catch (error) {
        console.error("Error in enhanceAudioExpressiveness flow:", error);
        return { audioData: null, error: "Failed to generate audio. Please try again." };
    }
}

export async function generatePosterAction(title: string, description: string): Promise<{ posterData: GeneratePosterOutput | null; error: string | null; }> {
    if (!title || !description) {
        return { posterData: null, error: 'Title and description cannot be empty.' };
    }
    try {
        const result = await generatePoster({ title, description });
        return { posterData: result, error: null };
    } catch (error) {
        console.error("Error in generatePoster flow:", error);
        return { posterData: null, error: "Failed to generate poster. Please try again." };
    }
}
