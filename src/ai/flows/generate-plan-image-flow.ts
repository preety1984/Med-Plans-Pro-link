
'use server';
/**
 * @fileOverview A Genkit flow to generate images for medical insurance plans.
 *
 * - generatePlanImage - Generates an image based on a plan title and hint.
 * - GeneratePlanImageInput - Input type for the generatePlanImage function.
 * - GeneratePlanImageOutput - Output type for the generatePlanImage function.
 */

import {ai} from '@/ai/ai-instance'; // Use ai-instance
import {z} from 'genkit';

const GeneratePlanImageInputSchema = z.object({
  planTitle: z.string().describe('The title of the medical insurance plan.'),
  planHint: z
    .string()
    .describe(
      'A hint or keywords describing the desired visual elements for the plan image.'
    ),
});
export type GeneratePlanImageInput = z.infer<
  typeof GeneratePlanImageInputSchema
>;

const GeneratePlanImageOutputSchema = z.object({
  imageDataUri: z
    .string()
    .optional() // Make imageDataUri optional
    .describe('The generated image as a data URI (e.g., data:image/png;base64,...).'),
  error: z.string().optional().describe('An error message if image generation failed.'), // Add error field
});
export type GeneratePlanImageOutput = z.infer<
  typeof GeneratePlanImageOutputSchema
>;

export async function generatePlanImage(
  input: GeneratePlanImageInput
): Promise<GeneratePlanImageOutput> {
  return generatePlanImageFlow(input);
}

const generatePlanImageFlow = ai.defineFlow(
  {
    name: 'generatePlanImageFlow',
    inputSchema: GeneratePlanImageInputSchema,
    outputSchema: GeneratePlanImageOutputSchema,
  },
  async (input: GeneratePlanImageInput): Promise<GeneratePlanImageOutput> => {
    const prompt = `Generate a professional and visually appealing image for a medical insurance plan card. The plan is titled '${input.planTitle}'. The image should evoke feelings of security, care, and trust, and be relevant to the hint: '${input.planHint}'. The image must not contain any text or words. It should be a clean, modern illustration or a symbolic representation, suitable for a 300x200px card.`;

    try {
      const {media} = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp',
        prompt: prompt,
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      });

      if (!media?.url) {
        // This case might indicate an unexpected response structure rather than a quota error
        const errorMessage = `Image generation for ${input.planTitle} did not return a media URL.`;
        console.error(errorMessage);
        return { error: errorMessage };
      }

      return {imageDataUri: media.url};
    } catch (error) {
      const errorMessage = `Failed to generate image for ${input.planTitle}: ${
        error instanceof Error ? error.message : String(error)
      }`;
      console.error('Error in generatePlanImageFlow:', errorMessage); // Server-side log
      return { error: errorMessage }; // Return error object instead of throwing
    }
  }
);

