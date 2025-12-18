'use server';

import { enhanceAudioExpressiveness } from '@/ai/flows/enhance-audio-expressiveness';
import type { EnhanceAudioExpressivenessOutput } from '@/ai/flows/enhance-audio-expressiveness';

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
