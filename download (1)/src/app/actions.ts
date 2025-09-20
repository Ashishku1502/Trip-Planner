'use server';

import { generateInitialItinerary } from '@/ai/flows/generate-initial-itinerary';
import type { GenerateInitialItineraryOutput } from '@/ai/flows/generate-initial-itinerary';
import { format } from "date-fns";
import { formSchema } from '@/lib/schemas';
import { z } from 'zod';

// This action accepts the raw form data from the client.
export async function generateItineraryAction(values: unknown): Promise<{
    success: boolean;
    data: GenerateInitialItineraryOutput | null;
    error: string | null;
}> {
  try {
    // 1. Validate the raw incoming data using the schema that expects strings for dates.
    const validatedValues = formSchema.parse(values);
    
    // 2. Create Date objects from the validated strings.
    const fromDate = new Date(validatedValues.travelDates.from);
    const toDate = new Date(validatedValues.travelDates.to);

    // 3. Format dates beautifully for the AI prompt.
    const travelDates = `${format(fromDate, "PPP")} - ${format(toDate, "PPP")}`;
    
    // 4. Call the AI flow with the fully processed and typed data.
    const result = await generateInitialItinerary({
      destination: validatedValues.destination,
      budget: validatedValues.budget,
      interests: validatedValues.interests,
      groupSize: validatedValues.groupSize, // Already a number from schema coercion
      travelDates,
    });
    
    return { success: true, data: result, error: null };
  } catch (error) {
    console.error("Error in generateItineraryAction:", error);
    
    let errorMessage = "An unknown error occurred.";
    if (error instanceof z.ZodError) {
      // Create a more user-friendly error message from the validation errors.
      errorMessage = error.errors.map(e => `${e.path.join('.')} - ${e.message}`).join(', ');
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }
    
    return { success: false, data: null, error: `Failed to generate itinerary: ${errorMessage}` };
  }
}
