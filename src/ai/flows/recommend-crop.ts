'use server';

/**
 * @fileOverview A Genkit flow for recommending a crop based on soil and weather data.
 *
 * - recommendCrop - A function that recommends a crop.
 * - RecommendCropInput - The input type for the recommendCrop function.
 * - RecommendCropOutput - The return type for the recommendCrop function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendCropInputSchema = z.object({
  N: z.number().describe('Nitrogen content in the soil.'),
  P: z.number().describe('Phosphorus content in the soil.'),
  K: z.number().describe('Potassium content in the soil.'),
  temperature: z.number().describe('Temperature in Celsius.'),
  humidity: z.number().describe('Relative humidity percentage.'),
  ph: z.number().describe('The pH value of the soil.'),
  rainfall: z.number().describe('Rainfall in mm.'),
  location: z.string().describe('The geographical location (e.g., state in India).'),
});
export type RecommendCropInput = z.infer<typeof RecommendCropInputSchema>;

const RecommendCropOutputSchema = z.object({
  recommendedCrop: z.string().describe('The single best crop to grow based on the inputs.'),
  reasoning: z
    .string()
    .describe('A detailed explanation for why this crop is recommended, considering all the input factors.'),
});
export type RecommendCropOutput = z.infer<typeof RecommendCropOutputSchema>;

export async function recommendCrop(input: RecommendCropInput): Promise<RecommendCropOutput> {
  return recommendCropFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCropPrompt',
  input: {schema: RecommendCropInputSchema},
  output: {schema: RecommendCropOutputSchema},
  prompt: `You are an expert agriculturalist in India. Your task is to recommend the single best crop to grow based on the provided soil and weather conditions.

Analyze the following data for a farm located in {{{location}}}:
- Nitrogen (N): {{{N}}}
- Phosphorus (P): {{{P}}}
- Potassium (K): {{{K}}}
- Temperature: {{{temperature}}}°C
- Humidity: {{{humidity}}}%
- Soil pH: {{{ph}}}
- Rainfall: {{{rainfall}}} mm

Based on this data, determine the most suitable crop. Provide the name of the crop and a detailed reasoning for your recommendation. The reasoning should explain how the given conditions are favorable for the recommended crop.`,
});

const recommendCropFlow = ai.defineFlow(
  {
    name: 'recommendCropFlow',
    inputSchema: RecommendCropInputSchema,
    outputSchema: RecommendCropOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
