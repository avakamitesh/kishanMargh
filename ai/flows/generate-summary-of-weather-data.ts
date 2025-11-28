'use server';
/**
 * @fileOverview Generates a short audio and text summary of the current weather conditions and forecast for a given location.
 *
 * - generateSummaryOfWeatherData - A function that handles the weather data summarization process.
 * - GenerateSummaryOfWeatherDataInput - The input type for the generateSummaryOfWeatherData function.
 * - GenerateSummaryOfWeatherDataOutput - The return type for the generateSummaryOfWeatherData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';
import {googleAI} from '@genkit-ai/google-genai';

const GenerateSummaryOfWeatherDataInputSchema = z.object({
  location: z.string().describe('The location for which to retrieve weather data.'),
  weatherData: z.string().describe('The weather data in JSON format.'),
});
export type GenerateSummaryOfWeatherDataInput = z.infer<typeof GenerateSummaryOfWeatherDataInputSchema>;

const GenerateSummaryOfWeatherDataOutputSchema = z.object({
  textSummary: z.string().describe('A short text summary of the current weather conditions and forecast.'),
  audioSummary: z.string().describe('A short audio summary of the current weather conditions and forecast in base64 encoded WAV format.'),
});
export type GenerateSummaryOfWeatherDataOutput = z.infer<typeof GenerateSummaryOfWeatherDataOutputSchema>;

export async function generateSummaryOfWeatherData(input: GenerateSummaryOfWeatherDataInput): Promise<GenerateSummaryOfWeatherDataOutput> {
  return generateSummaryOfWeatherDataFlow(input);
}

const weatherSummaryPrompt = ai.definePrompt({
  name: 'weatherSummaryPrompt',
  input: {schema: GenerateSummaryOfWeatherDataInputSchema},
  output: {schema: z.object({textSummary: z.string()})},
  prompt: `You are a helpful assistant for farmers.  Summarize the weather data below in a concise and easy-to-understand manner for a farmer. Include key information such as temperature, precipitation, wind speed, and a brief forecast. Be sure to mention the location.

Location: {{{location}}}
Weather Data: {{{weatherData}}}
`,
});

const generateSummaryOfWeatherDataFlow = ai.defineFlow(
  {
    name: 'generateSummaryOfWeatherDataFlow',
    inputSchema: GenerateSummaryOfWeatherDataInputSchema,
    outputSchema: GenerateSummaryOfWeatherDataOutputSchema,
  },
  async input => {
    const {output} = await weatherSummaryPrompt(input);
    if (!output?.textSummary) {
      throw new Error('Failed to generate text summary.');
    }

    const ttsResult = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: output.textSummary,
    });

    if (!ttsResult.media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      ttsResult.media.url.substring(ttsResult.media.url.indexOf(',') + 1),
      'base64'
    );
    const audioSummary = 'data:audio/wav;base64,' + (await toWav(audioBuffer));

    return {
      textSummary: output.textSummary,
      audioSummary,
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
