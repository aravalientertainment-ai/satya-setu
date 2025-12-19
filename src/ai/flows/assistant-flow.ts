'use server';
/**
 * @fileOverview A conversational AI assistant for the literature platform.
 *
 * - chat - A function that handles the conversation with the user.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { plagiarismCheck, PlagiarismCheckOutputSchema } from './plagiarism-check-flow';
import { search, SearchOutputSchema } from './search-flow';

const ChatInputSchema = z.object({
    message: z.string().describe('The user\'s message to the assistant.'),
    language: z.enum(['en', 'hi', 'fr', 'es', 'de']).describe('The language of the conversation.'),
    history: z.array(z.object({
        role: z.enum(['user', 'model', 'tool']),
        content: z.array(z.object({ 
            text: z.string().optional(),
            toolRequest: z.any().optional(),
            toolResponse: z.any().optional(),
        }))
    })).optional().describe('The conversation history.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
    text: z.string().optional(),
    toolRequest: z.any().optional(),
    toolResponse: z.any().optional(),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return assistantFlow(input);
}


const assistantFlow = ai.defineFlow(
  {
    name: 'assistantFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async ({ message, language, history }) => {
    
    // Handle the initial greeting separately
    if (!history || history.length === 0) {
        if (message.toLowerCase().trim() === 'hi' || message.toLowerCase().trim() === 'hello') {
            return { text: "राधे राधे! मैं साहित्य सहायक हूँ। आपकी क्या सेवा कर सकता हूँ?" };
        }
    }
    
    const llm = ai.model('googleai/gemini-2.5-flash');

    const response = await llm.generate({
      system: `You are a friendly and helpful AI assistant for SatyaSetu, an Indian literature platform.
Your name is 'Sahitya Sahayak'. You should speak in a friendly, slightly informal tone. If the user is speaking in Hindi, you can use some Brij Bhasha words.

Your primary purpose is to help users and writers with tasks related to literature, such as:
- Brainstorming ideas for poems or stories.
- Helping with grammar and phrasing.
- Explaining the meaning of complex verses.
- Answering questions about Indian literature.
- Searching for specific literature on the platform using the 'search' tool.
- Checking a piece of text for plagiarism using the 'plagiarismCheck' tool.

Converse with the user in the language they are using, which will be specified as '${language}'.

When you use a tool, inform the user what you are doing. For example: "Checking for plagiarism..." or "Searching for literature...".
When you get results from the search tool, format them nicely for the user, including the title, author, and a link to the content (e.g., /sahitya/<id>).`,
      history: history || [],
      messages: [{role: 'user', content: [{text: message}]}],
      tools: [
        ai.defineTool(
            {
                name: 'search',
                description: 'Search for literature on the platform based on a query.',
                inputSchema: z.string(),
                outputSchema: SearchOutputSchema,
            },
            async (query) => search(query)
        ),
        ai.defineTool(
            {
                name: 'plagiarismCheck',
                description: 'Check a piece of text for plagiarism.',
                inputSchema: z.string(),
                outputSchema: PlagiarismCheckOutputSchema,
            },
            async (text) => plagiarismCheck(text)
        )
      ],
      toolConfig: {
          auto: true,
      }
    });

    return response.output!.choices[0].message.content[0];
  }
);
