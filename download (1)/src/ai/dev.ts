import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-user-reviews.ts';
import '@/ai/flows/suggest-alternative-activities.ts';
import '@/ai/flows/generate-initial-itinerary.ts';