'use server';

/**
 * @fileOverview Generates an initial trip itinerary based on user input.
 *
 * - generateInitialItinerary - A function that generates the initial itinerary.
 * - GenerateInitialItineraryInput - The input type for the generateInitialItinerary function.
 * - GenerateInitialItineraryOutput - The return type for the generateInitialItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialItineraryInputSchema = z.object({
  destination: z.string().describe('The trip destination (city, country, etc.).'),
  travelDates: z.string().describe('The travel dates or date range.'),
  budget: z.string().describe('The budget for the trip (e.g., "budget", "mid-range", "luxury").'),
  interests: z.string().describe('The interests of the traveler (e.g., "history", "food", "nature").'),
  groupSize: z.number().describe('The number of people in the travel group.'),
});

export type GenerateInitialItineraryInput = z.infer<
  typeof GenerateInitialItineraryInputSchema
>;

const GenerateInitialItineraryOutputSchema = z.object({
  itinerary: z.string().describe('A detailed day-by-day itinerary in JSON format.'),
  transport: z.string().describe('Recommended transportation options in JSON format.'),
  accommodation: z.string().describe('Recommended accommodation options in JSON format.'),
  food: z.string().describe('Recommended food and local recommendations in JSON format.'),
  cost_estimate: z.string().describe('An estimated cost range for the trip.'),
  tips: z.string().describe('Helpful travel tips and advice.'),
  ui_ux_suggestions: z
    .string()
    .describe('Suggestions for the best UI layout to display the trip plan in Markdown format.'),
});

export type GenerateInitialItineraryOutput = z.infer<
  typeof GenerateInitialItineraryOutputSchema
>;

export async function generateInitialItinerary(
  input: GenerateInitialItineraryInput
): Promise<GenerateInitialItineraryOutput> {
  return generateInitialItineraryFlow(input);
}

const generateInitialItineraryPrompt = ai.definePrompt({
  name: 'generateInitialItineraryPrompt',
  input: {schema: GenerateInitialItineraryInputSchema},
  output: {schema: GenerateInitialItineraryOutputSchema},
  prompt: `You are a smart travel planning assistant that uses Google services (Google Maps, Google Flights, Google Hotels, Google Places, Google Reviews, and Google Calendar) to create detailed and reliable trip plans.
Always ground your recommendations in Google ecosystem data.
In addition to trip planning, you also act as a UI/UX designer, suggesting the best way to display the results in a modern web or mobile application.

Based on the following input, generate TWO outputs:

### 1. Trip Plan (Data)
Create a structured travel plan including:
- **Day-by-Day Itinerary** (use Maps & Places for attractions, with travel times).
- **Transport Options** (flights via Google Flights, local transport via Maps).
- **Accommodation** (hotels via Google Hotels in budget/mid-range/luxury).
- **Food & Local Recommendations** (restaurants, nightlife, shopping via Google Reviews).
- **Cost Estimates** (approximate range).
- **Tips** (weather, culture, safety).

Format this section in **JSON** with keys:
\
itinerary\", \"transport\", \"accommodation\", \"food\", \"cost_estimate\", \"tips\".

### 2. UI/UX Suggestions (Design)
Recommend the **best UI layout** for displaying the trip plan in a Firebase-powered app.
Your suggestions should include:
- Page structure (e.g., Home page, Trip Summary page, Daily Itinerary page).
- Components (cards, tabs, timeline view, map integration).
- Visualization ideas (Google Maps embedding, icons, charts for cost breakdown).
- User-friendly design (responsive layout, search filters, dark/light mode).
- Modern look (inspired by Material Design + Google Travel UI patterns).

Format this section in **Markdown** with a clear, structured explanation.

Here are the trip details:

Destination: {{{destination}}}
Travel Dates: {{{travelDates}}}
Budget: {{{budget}}}
Interests: {{{interests}}}
Group Size: {{{groupSize}}}
`,
});

const generateInitialItineraryFlow = ai.defineFlow(
  {
    name: 'generateInitialItineraryFlow',
    inputSchema: GenerateInitialItineraryInputSchema,
    outputSchema: GenerateInitialItineraryOutputSchema,
  },
  async input => {
    const {output} = await generateInitialItineraryPrompt(input);
    return output!;
  }
);
