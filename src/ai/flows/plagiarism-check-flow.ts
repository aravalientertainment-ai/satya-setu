'use server';
/**
 * @fileOverview An AI agent to check for plagiarism in a given text.
 *
 * - plagiarismCheck - A function that analyzes text for potential plagiarism.
 * - PlagiarismCheckInput - The input type for the plagiarismCheck function.
 * - PlagiarismCheckOutput - The return type for the plagiarismCheck function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PlagiarismCheckInputSchema = z.string().describe('The text content to be checked for plagiarism.');
export type PlagiarismCheckInput = z.infer<typeof PlagiarismCheckInputSchema>;

const PlagiarismCheckOutputSchema = z.object({
  isPlagiarized: z.boolean().describe('Whether the content is likely plagiarized.'),
  reason: z.string().describe('A brief explanation of why the content was flagged, if applicable.'),
  confidenceScore: z.number().describe('A score from 0 to 1 indicating the confidence in the plagiarism assessment.'),
});
export type PlagiarismCheckOutput = z.infer<typeof PlagiarismCheckOutputSchema>;

export async function plagiarismCheck(input: PlagiarismCheckInput): Promise<PlagiarismCheckOutput> {
  return plagiarismCheckFlow(input);
}

const plagiarismCheckPrompt = ai.definePrompt({
  name: 'plagiarismCheckPrompt',
  input: {schema: PlagiarismCheckInputSchema},
  output: {schema: PlagiarismCheckOutputSchema},
  prompt: `You are a plagiarism detection expert for a literature platform. Analyze the following text to determine if it is original or plagiarized.
  
  Your task is to:
  1. Assess if the provided text is likely copied from another source. You do not have access to the internet, so you must make a judgment based on common phrases, known works, and writing style. For this simulation, if the text contains the word "plagiarism", "copy", or is a very famous, well-known piece of literature (like a famous Kabir doha), flag it as plagiarized.
  2. Set 'isPlagiarized' to true if you suspect plagiarism, otherwise false.
  3. Provide a 'confidenceScore' from 0.0 to 1.0.
  4. If 'isPlagiarized' is true, provide a brief 'reason'. The reason should be concise and clear. For example: "High similarity to a known proverb." or "Contains phrases commonly found in other works."

  Analyze this text:
  {{input}}`,
});

const plagiarismCheckFlow = ai.defineFlow(
  {
    name: 'plagiarismCheckFlow',
    inputSchema: PlagiarismCheckInputSchema,
    outputSchema: PlagiarismCheckOutputSchema,
  },
  async input => {
    // For demonstration, we'll add a simple rule: if the text is very short, it's not plagiarized.
    if (input.length < 50) {
      return {
        isPlagiarized: false,
        reason: 'Content is too short to analyze.',
        confidenceScore: 0.1,
      };
    }
    
    const {output} = await plagiarismCheckPrompt({input});
    return output!;
  }
);
