import { z } from 'zod';

// This schema validates the data as it comes from the client form (serialized)
// Dates are received as strings, so we validate them as such.
export const formSchema = z.object({
  destination: z.string().min(2, {
    message: "Destination must be at least 2 characters.",
  }),
  travelDates: z.object({
    from: z.string({ required_error: "Start date is required."}),
    to: z.string({ required_error: "End date is required."}),
  }).refine((data) => {
    if (!data.from || !data.to) return false; // This check is for type safety.
    return new Date(data.from) <= new Date(data.to);
  }, {
    message: "End date cannot be before the start date.",
    path: ["to"], // Point the error to the 'to' date field for clarity
  }),
  budget: z.string().min(1, { message: "Please select a budget." }),
  interests: z.string().min(3, { message: "Please list some interests." }),
  groupSize: z.coerce.number().min(1, { message: "Group size must be at least 1." }),
});


export type FormSchema = z.infer<typeof formSchema>;
