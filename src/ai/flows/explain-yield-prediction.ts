'use server';

/**
 * @fileOverview Explains the reasoning behind a predicted crop yield, highlighting key factors.
 *
 * - explainYieldPrediction - A function that generates an explanation for the yield prediction.
 * - ExplainYieldPredictionInput - The input type for the explainYieldPrediction function.
 * - ExplainYieldPredictionOutput - The return type for the explainYieldPrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainYieldPredictionInputSchema = z.object({
  cropType: z.string().describe('The type of crop.'),
  predictedYield: z.number().describe('The predicted crop yield.'),
  weatherData: z.string().describe('Weather data for the growing season.'),
  soilData: z.string().describe('Soil condition metrics.'),
  historicalData: z.string().describe('Historical agricultural data.'),
});
export type ExplainYieldPredictionInput = z.infer<typeof ExplainYieldPredictionInputSchema>;

const ExplainYieldPredictionOutputSchema = z.object({
  explanation: z.string().describe('Explanation of the predicted crop yield.'),
});
export type ExplainYieldPredictionOutput = z.infer<typeof ExplainYieldPredictionOutputSchema>;

export async function explainYieldPrediction(input: ExplainYieldPredictionInput): Promise<ExplainYieldPredictionOutput> {
  return explainYieldPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainYieldPredictionPrompt',
  input: {schema: ExplainYieldPredictionInputSchema},
  output: {schema: ExplainYieldPredictionOutputSchema},
  prompt: `You are an expert agricultural consultant. A farmer wants to understand why their crop yield is predicted to be {{predictedYield}} for {{cropType}}. Explain the reasoning behind this prediction, highlighting the key factors influencing the prediction, such as weather patterns, soil conditions, and historical data.

Weather Data: {{weatherData}}
Soil Data: {{soilData}}
Historical Data: {{historicalData}}`,
});

const explainYieldPredictionFlow = ai.defineFlow(
  {
    name: 'explainYieldPredictionFlow',
    inputSchema: ExplainYieldPredictionInputSchema,
    outputSchema: ExplainYieldPredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
