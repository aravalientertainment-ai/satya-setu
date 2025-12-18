'use server';
/**
 * @fileOverview A smart audio generation AI agent that enhances audio expressiveness by deciding when emphasis should be used.
 *
 * - enhanceAudioExpressiveness - A function that takes text input and returns audio with enhanced expressiveness.
 * - EnhanceAudioExpressivenessInput - The input type for the enhanceAudioExpressiveness function.
 * - EnhanceAudioExpressivenessOutput - The return type for the enhanceAudioExpressiveness function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const EnhanceAudioExpressivenessInputSchema = z.string().describe('The text to be converted to speech with enhanced expressiveness.');
export type EnhanceAudioExpressivenessInput = z.infer<typeof EnhanceAudioExpressivenessInputSchema>;

const EnhanceAudioExpressivenessOutputSchema = z.object({
  media: z.string().describe('The audio data in WAV format as a data URI.'),
});
export type EnhanceAudioExpressivenessOutput = z.infer<typeof EnhanceAudioExpressivenessOutputSchema>;

export async function enhanceAudioExpressiveness(input: EnhanceAudioExpressivenessInput): Promise<EnhanceAudioExpressivenessOutput> {
  return enhanceAudioExpressivenessFlow(input);
}

const enhanceAudioPrompt = ai.definePrompt({
  name: 'enhanceAudioPrompt',
  input: {schema: EnhanceAudioExpressivenessInputSchema},
  prompt: `You are an AI assistant designed to enhance the expressiveness of audio generated from text.
  You will receive a text input, and you should return the same text, but with special markdown to indicate
  where emphasis should be placed in the audio.

  For example, if the input is:
  "This is a test sentence."

  You might return:
  "This is *a* test sentence."

  Only add emphasis if it improves the expressiveness of the audio and doesn't sound unnatural.

  Here is the text to enhance:
  {{input}}
  `,
});

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const enhanceAudioExpressivenessFlow = ai.defineFlow(
  {
    name: 'enhanceAudioExpressivenessFlow',
    inputSchema: EnhanceAudioExpressivenessInputSchema,
    outputSchema: EnhanceAudioExpressivenessOutputSchema,
  },
  async input => {
    const {text} = await enhanceAudioPrompt({input});

    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: text,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);
