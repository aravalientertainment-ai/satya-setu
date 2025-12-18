'use server';

import { enhanceAudioExpressiveness } from '@/ai/flows/enhance-audio-expressiveness';
import type { EnhanceAudioExpressivenessOutput } from '@/ai/flows/enhance-audio-expressiveness';
import { generatePoster } from '@/ai/flows/generate-poster-flow';
import type { GeneratePosterOutput } from '@/ai/flows/generate-poster-flow';
import { plagiarismCheck } from '@/ai/flows/plagiarism-check-flow';
import type { PlagiarismCheckOutput } from '@/ai/flows/plagiarism-check-flow';
import { search } from '@/ai/flows/search-flow';
import type { SearchOutput } from '@/ai/flows/search-flow';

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


export async function plagiarismCheckAction(text: string): Promise<{ report: PlagiarismCheckOutput | null; error: string | null; }> {
    if (!text) {
        return { report: null, error: 'Content cannot be empty.' };
    }
    try {
        const result = await plagiarismCheck(text);
        return { report: result, error: null };
    } catch (error) {
        console.error("Error in plagiarismCheck flow:", error);
        return { report: null, error: "Failed to check for plagiarism. Please try again." };
    }
}

export async function searchAction(query: string): Promise<{ results: SearchOutput | null; error: string | null; }> {
    if (!query) {
        return { results: null, error: 'Search query cannot be empty.' };
    }
    try {
        const result = await search(query);
        return { results: result, error: null };
    } catch (error) {
        console.error("Error in search flow:", error);
        return { results: null, error: "Failed to perform search. Please try again." };
    }
}
