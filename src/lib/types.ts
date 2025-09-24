import type { CropRecommendationOutput } from '@/ai/flows/generate-crop-recommendations';
import type { ExplainYieldPredictionOutput } from '@/ai/flows/explain-yield-prediction';

export interface FormData {
  cropType: string;
  location: string;
  predictedYield: number;
  weatherData: string;
  soilMetrics: string;
  historicalData: string;
}

export interface AiData {
  recommendations: CropRecommendationOutput;
  explanation: ExplainYieldPredictionOutput;
}
