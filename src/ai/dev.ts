import { config } from 'dotenv';
config();

import '@/ai/flows/recommend-crop.ts';
import '@/ai/flows/diagnose-plant.ts';
import '@/ai/flows/text-to-speech.ts';