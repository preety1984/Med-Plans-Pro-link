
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
    .describe('The generated image as a data URI (e.g., data:image/png;base64,...).'),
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
  async (input: GeneratePlanImageInput) => {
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
        throw new Error('Image generation failed or did not return a media URL.');
      }

      return {imageDataUri: media.url};
    } catch (error) {
      console.error('Error generating plan image:', error);
      // Fallback or rethrow, depending on desired error handling
      // For now, let's rethrow to indicate failure
      throw new Error(
        `Failed to generate image for ${input.planTitle}: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
    }
  }
);
