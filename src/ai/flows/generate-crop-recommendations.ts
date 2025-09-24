// src/ai/flows/generate-crop-recommendations.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized crop recommendations.
 *
 * It takes predicted yield, weather data, and soil metrics as input and provides
 * recommendations for irrigation, fertilization, and pest control.
 *
 * @exports {
 *   generateCropRecommendations: (input: CropRecommendationInput) => Promise<CropRecommendationOutput>,
 *   CropRecommendationInput: type,
 *   CropRecommendationOutput: type,
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const CropRecommendationInputSchema = z.object({
  predictedYield: z.number().describe('The predicted crop yield in tons per hectare.'),
  weatherData: z.string().describe('The current weather forecast data.'),
  soilMetrics: z.string().describe('The soil metrics including pH, nitrogen, phosphorus, and potassium levels.'),
  cropType: z.string().describe('The type of crop being grown.'),
  location: z.string().describe('The geographical location of the farm.'),
});

export type CropRecommendationInput = z.infer<typeof CropRecommendationInputSchema>;

// Define the output schema
const CropRecommendationOutputSchema = z.object({
  irrigationRecommendation: z.string().describe('Recommendation for irrigation adjustments.'),
  fertilizationRecommendation: z.string().describe('Recommendation for fertilization adjustments.'),
  pestControlRecommendation: z.string().describe('Recommendation for pest control measures.'),
});

export type CropRecommendationOutput = z.infer<typeof CropRecommendationOutputSchema>;

// Define the flow
export async function generateCropRecommendations(input: CropRecommendationInput): Promise<CropRecommendationOutput> {
  return generateCropRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cropRecommendationPrompt',
  input: {schema: CropRecommendationInputSchema},
  output: {schema: CropRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the following information, provide personalized recommendations for irrigation, fertilization, and pest control for a farm.

Crop Type: {{{cropType}}}
Location: {{{location}}}
Predicted Yield: {{{predictedYield}}} tons/hectare
Weather Data: {{{weatherData}}}
Soil Metrics: {{{soilMetrics}}}

Provide specific, actionable recommendations for each category. Focus on optimizing yield and minimizing environmental impact.
`,
});

const generateCropRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateCropRecommendationsFlow',
    inputSchema: CropRecommendationInputSchema,
    outputSchema: CropRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
