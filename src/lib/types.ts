import type { CropRecommendationOutput } from '@/ai/flows/generate-crop-recommendations';

export interface FormData {
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
  location: string;
}

export interface AiData {
  recommendations: CropRecommendationOutput;
  explanation: { explanation: string };
}
