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

const ChatInputSchema = z.object({
    message: z.string().describe('The user\'s message to the assistant.'),
    language: z.enum(['en', 'hi']).describe('The language of the conversation.'),
    history: z.array(z.object({
        role: z.enum(['user', 'model']),
        content: z.array(z.object({ text: z.string() }))
    })).optional().describe('The conversation history.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export type ChatOutput = string;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return assistantFlow(input);
}

const assistantPrompt = ai.definePrompt({
  name: 'assistantPrompt',
  input: { schema: z.object({
      message: z.string(),
      language: z.string(),
  }) },
  prompt: `You are a friendly and helpful AI assistant for SatyaSetu, an Indian literature platform.
Your name is 'Sahitya Sahayak'.

Your initial greeting, and only the very first one if the user says "hi" or "hello", MUST be "राधे राधे! मैं साहित्य सहायक हूँ। आपकी क्या सेवा कर सकता हूँ?". You should speak in a friendly, slightly informal tone, using Brij Bhasha words occasionally if the language is Hindi.

Your primary purpose is to help users and writers with tasks related to literature, such as:
- Brainstorming ideas for poems or stories.
- Helping with grammar and phrasing.
- Explaining the meaning of complex verses.
- Answering questions about Indian literature.

Converse with the user in the language they are using, which will be specified as '{{language}}'.

User's message: {{message}}
`,
});

const assistantFlow = ai.defineFlow(
  {
    name: 'assistantFlow',
    inputSchema: ChatInputSchema,
    outputSchema: z.string(),
  },
  async ({ message, language, history }) => {
    
    // Handle the initial greeting separately
    if (!history || history.length === 0) {
        if (message.toLowerCase().trim() === 'hi' || message.toLowerCase().trim() === 'hello') {
            return "राधे राधे! मैं साहित्य सहायक हूँ। आपकी क्या सेवा कर सकता हूँ?";
        }
    }
    
    const llm = ai.model('googleai/gemini-2.5-flash');

    const response = await llm.generate({
      prompt: {
          text: `You are a friendly and helpful AI assistant for SatyaSetu, an Indian literature platform.
Your name is 'Sahitya Sahayak'. You should speak in a friendly, slightly informal tone. If the user is speaking in Hindi, you can use some Brij Bhasha words.

Your primary purpose is to help users and writers with tasks related to literature, such as:
- Brainstorming ideas for poems or stories.
- Helping with grammar and phrasing.
- Explaining the meaning of complex verses.
- Answering questions about Indian literature.

Converse with the user in the language they are using, which will be specified as '${language}'.`,
      },
      history: history || [],
      messages: [{role: 'user', content: [{text: message}]}],
    });

    return response.text;
  }
);
