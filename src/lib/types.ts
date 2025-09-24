import type { RecommendCropOutput } from '@/ai/flows/recommend-crop';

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

export type AiData = RecommendCropOutput;
