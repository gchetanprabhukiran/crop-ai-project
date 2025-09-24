'use server';

import { generateCropRecommendations } from '@/ai/flows/generate-crop-recommendations';
import { explainYieldPrediction } from '@/ai/flows/explain-yield-prediction';
import type { FormData, AiData } from '@/lib/types';

export async function getAiInsights(
  data: FormData
): Promise<{ data: AiData | null; error: string | null }> {
  try {
    const [recommendations, explanation] = await Promise.all([
      generateCropRecommendations({
        cropType: data.cropType,
        location: data.location,
        predictedYield: data.predictedYield,
        weatherData: data.weatherData,
        soilMetrics: data.soilMetrics,
      }),
      explainYieldPrediction({
        cropType: data.cropType,
        predictedYield: data.predictedYield,
        weatherData: data.weatherData,
        soilData: data.soilMetrics, // Re-using soilMetrics as soilData
        historicalData: data.historicalData,
      }),
    ]);

    if (!recommendations || !explanation) {
      throw new Error('Failed to generate AI insights.');
    }

    return {
      data: { recommendations, explanation },
      error: null,
    };
  } catch (err) {
    console.error(err);
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
    return { data: null, error: `Error generating insights: ${errorMessage}` };
  }
}
