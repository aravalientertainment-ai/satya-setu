'use server';
/**
 * @fileOverview An AI agent to perform smart search on the literature platform.
 *
 * - search - A function that takes a query and returns relevant results.
 * - SearchInput - The input type for the search function.
 * - SearchOutput - The return type for the search function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { mockSahitya } from '@/lib/mock-data';

const SearchInputSchema = z.string().describe('The user\'s search query.');
export type SearchInput = z.infer<typeof SearchInputSchema>;

const SearchResultItemSchema = z.object({
    id: z.string(),
    title: z.string(),
    author: z.string(),
    type: z.string(),
    excerpt: z.string(),
    relevanceScore: z.number().describe('A score from 0 to 1 indicating how relevant the result is.'),
});

const SearchOutputSchema = z.array(SearchResultItemSchema);
export type SearchOutput = z.infer<typeof SearchOutputSchema>;

export async function search(input: SearchInput): Promise<SearchOutput> {
  return searchFlow(input);
}

// In a real app, this would be a database call or a vector search.
// For now, we simulate it by providing mock data to the LLM.
const availableContent = mockSahitya.map(item => ({
    id: item.id,
    title: item.title.en, // Search in English for simplicity
    content: item.content.en,
    author: item.author.name,
    type: item.type,
    moods: item.moods,
}));

const searchPrompt = ai.definePrompt({
  name: 'searchPrompt',
  input: { schema: z.object({ query: SearchInputSchema, content: z.any() }) },
  output: { schema: SearchOutputSchema },
  prompt: `You are a highly intelligent search engine for a literature platform.
  Your task is to find the most relevant pieces of literature based on the user's query from the provided content list.

  Analyze the user's query: "{{query}}"

  Search through the following available content:
  \`\`\`json
  {{{json content}}}
  \`\`\`

  Return a ranked list of the most relevant results. For each result, provide the id, title, author, type, a short excerpt from the content, and a relevanceScore.
  The excerpt should be relevant to the query if possible.
  The relevanceScore should be based on how well the title, content, author, or moods match the query.
  - A direct title match should have a very high score (e.g., 0.9-1.0).
  - A strong content match should have a high score (e.g., 0.7-0.9).
  - An author or mood match should have a medium score (e.g., 0.5-0.7).
  
  If the query is "love poems by Mira Bai", you should look for items where the type is 'Poem', author is 'Mira Bai', and mood is 'Prem' or 'Bhakti'.
  
  Return an empty array if no relevant results are found.`,
});

const searchFlow = ai.defineFlow(
  {
    name: 'searchFlow',
    inputSchema: SearchInputSchema,
    outputSchema: SearchOutputSchema,
  },
  async (query) => {
    const {output} = await searchPrompt({ query, content: availableContent });
    return output || [];
  }
);
