'use server';
/**
 * @fileOverview A poster generation AI agent.
 *
 * - generatePoster - A function that handles the poster generation process.
 * - GeneratePosterInput - The input type for the generatePoster function.
 * - GeneratePosterOutput - The return type for the generatePoster function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePosterInputSchema = z.object({
  title: z.string().describe('The title of the literature.'),
  description: z.string().describe('A short description or excerpt of the literature.'),
});
export type GeneratePosterInput = z.infer<typeof GeneratePosterInputSchema>;

const GeneratePosterOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated poster image, as a data URI.'),
});
export type GeneratePosterOutput = z.infer<typeof GeneratePosterOutputSchema>;

export async function generatePoster(input: GeneratePosterInput): Promise<GeneratePosterOutput> {
  return generatePosterFlow(input);
}

const generatePosterFlow = ai.defineFlow(
  {
    name: 'generatePosterFlow',
    inputSchema: GeneratePosterInputSchema,
    outputSchema: GeneratePosterOutputSchema,
  },
  async ({ title, description }) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate an artistic, abstract, and visually stunning book cover for a piece of literature.
      The cover should be symbolic and evocative, not literal.
      Title: "${title}"
      Description: "${description}"
      Style: Minimalist, abstract, elegant, with a modern Indian aesthetic. Avoid text.`,
    });
    
    if (!media.url) {
        throw new Error('Image generation failed.');
    }

    return { imageUrl: media.url };
  }
);
