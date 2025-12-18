'use server';

import { plagiarismCheck } from '@/ai/flows/plagiarism-check-flow';
import type { PlagiarismCheckOutput } from '@/ai/flows/plagiarism-check-flow';
import { search } from '@/ai/flows/search-flow';
import type { SearchOutput } from '@/ai/flows/search-flow';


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
