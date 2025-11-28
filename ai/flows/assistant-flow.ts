'use server';
/**
 * @fileOverview An AI assistant that can answer questions about the KishanMarg app.
 *
 * - assistant - A function that handles the assistant's responses.
 * - AssistantInput - The input type for the assistant function.
 * - AssistantOutput - The return type for the assistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import wav from 'wav';
import {googleAI} from '@genkit-ai/google-genai';

const AssistantInputSchema = z.object({
  query: z.string().describe("The user's question about the app."),
  language: z.enum(["English", "Hindi", "Marathi"]).describe("The language for the response."),
});
export type AssistantInput = z.infer<typeof AssistantInputSchema>;

const AssistantOutputSchema = z.object({
  response: z.string().describe("The assistant's text response."),
  audioResponse: z.string().describe("The assistant's audio response in base64 encoded WAV format."),
});
export type AssistantOutput = z.infer<typeof AssistantOutputSchema>;


export async function assistant(input: AssistantInput): Promise<AssistantOutput> {
  return assistantFlow(input);
}


const assistantPrompt = ai.definePrompt({
  name: 'assistantPrompt',
  input: {schema: AssistantInputSchema},
  output: {schema: z.object({response: z.string()})},
  prompt: `You are a friendly and helpful AI assistant for the KishanMarg app, a platform designed to help farmers in India. Your goal is to provide clear and concise tutorials and answer questions about the app's features.

The app has the following main features:
- **Dashboard**: The main landing page with an overview of all features.
- **Transport**: Helps farmers find and book trucks, tractors, and trains to transport their goods.
- **Routes**: An AI-powered tool to find the most optimal route for transporting goods, considering factors like cost, time, and connectivity (even offline).
- **Cold Storage**: Helps farmers locate nearby cold storage facilities.
- **Marketplace**: A place for farmers to sell their produce directly to buyers. Farmers can list items, and buyers can browse and purchase them.
- **AI Assistant**: That's you! A voice-enabled assistant to help users navigate and learn about the app.

Based on the user's query, provide a helpful response in the specified language. Be friendly and encouraging.

Language: {{{language}}}
User Query: {{{query}}}
`,
});

const assistantFlow = ai.defineFlow(
  {
    name: 'assistantFlow',
    inputSchema: AssistantInputSchema,
    outputSchema: AssistantOutputSchema,
  },
  async input => {
    const {output} = await assistantPrompt(input);
    if (!output?.response) {
      throw new Error('Failed to generate text response.');
    }

    const voiceMap = {
        English: 'Algenib',
        Hindi: 'Schedar',
        Marathi: 'Achernar',
    }

    const ttsResult = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceMap[input.language] || 'Algenib' },
          },
        },
      },
      prompt: output.response,
    });

    if (!ttsResult.media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      ttsResult.media.url.substring(ttsResult.media.url.indexOf(',') + 1),
      'base64'
    );
    const audioResponse = 'data:audio/wav;base64,' + (await toWav(audioBuffer));

    return {
      response: output.response,
      audioResponse,
    };
  }
);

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

    const bufs = [] as any[];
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
