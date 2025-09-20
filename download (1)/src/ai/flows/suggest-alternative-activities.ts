'use server';

/**
 * @fileOverview A flow to suggest alternative activities if the selected activity is fully booked or closed.
 *
 * - suggestAlternativeActivities - A function that suggests alternative activities.
 * - SuggestAlternativeActivitiesInput - The input type for the suggestAlternativeActivities function.
 * - SuggestAlternativeActivitiesOutput - The return type for the suggestAlternativeActivities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAlternativeActivitiesInputSchema = z.object({
  activityName: z.string().describe('The name of the activity that is fully booked or closed.'),
  location: z.string().describe('The location of the activity.'),
  interests: z.string().describe('The interests of the user, comma separated.'),
  date: z.string().describe('The date of the activity.'),
  time: z.string().describe('The time of the activity.'),
});
export type SuggestAlternativeActivitiesInput = z.infer<
  typeof SuggestAlternativeActivitiesInputSchema
>;

const SuggestAlternativeActivitiesOutputSchema = z.object({
  alternativeActivities: z
    .array(z.string())
    .describe('A list of alternative activities.'),
});
export type SuggestAlternativeActivitiesOutput = z.infer<
  typeof SuggestAlternativeActivitiesOutputSchema
>;

export async function suggestAlternativeActivities(
  input: SuggestAlternativeActivitiesInput
): Promise<SuggestAlternativeActivitiesOutput> {
  return suggestAlternativeActivitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAlternativeActivitiesPrompt',
  input: {schema: SuggestAlternativeActivitiesInputSchema},
  output: {schema: SuggestAlternativeActivitiesOutputSchema},
  prompt: `You are a travel assistant that suggests alternative activities if the selected activity is fully booked or closed.

The user is interested in: {{{interests}}}

The selected activity is: {{{activityName}}}

The location is: {{{location}}}

The date is: {{{date}}}

The time is: {{{time}}}

Suggest a list of alternative activities:
`,
});

const suggestAlternativeActivitiesFlow = ai.defineFlow(
  {
    name: 'suggestAlternativeActivitiesFlow',
    inputSchema: SuggestAlternativeActivitiesInputSchema,
    outputSchema: SuggestAlternativeActivitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
