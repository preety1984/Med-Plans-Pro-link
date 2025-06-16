
'use server';
/**
 * @fileOverview A Genkit flow to generate a logo for MediCare Finder.
 *
 * - generateLogo - Generates a logo.
 * - GenerateLogoInput - Input type for the generateLogo function.
 * - GenerateLogoOutput - Output type for the generateLogo function.
 */

import {ai} from '@/ai/ai-instance';
import {z} from 'genkit';

const GenerateLogoInputSchema = z.object({
  companyName: z.string().default('MediCare Finder').describe('The name of the company for the logo.'),
  hint: z.string().default('modern clean professional health insurance trust care safety symbol').describe('Keywords to guide logo generation.'),
});
export type GenerateLogoInput = z.infer<typeof GenerateLogoInputSchema>;

const GenerateLogoOutputSchema = z.object({
  imageDataUri: z.string().optional().describe('The generated logo image as a data URI (e.g., data:image/png;base64,...).'),
  error: z.string().optional().describe('An error message if logo generation failed.'),
});
export type GenerateLogoOutput = z.infer<typeof GenerateLogoOutputSchema>;

// Updated to accept optional input, defaulting for simple calls
export async function generateLogo(input?: GenerateLogoInput): Promise<GenerateLogoOutput> {
  const effectiveInput = input || { companyName: 'MediCare Finder', hint: 'modern clean professional health insurance trust care safety symbol' };
  return generateLogoFlow(effectiveInput);
}

const generateLogoFlow = ai.defineFlow(
  {
    name: 'generateLogoFlow',
    inputSchema: GenerateLogoInputSchema,
    outputSchema: GenerateLogoOutputSchema,
  },
  async (input: GenerateLogoInput): Promise<GenerateLogoOutput> => {
    const prompt = `Generate a modern, clean, and professional logo for a health insurance company named '${input.companyName}'.
The logo should evoke trust, care, and reliability.
It should be suitable for a website header (approx 30x30 or 40x40 pixels) and footer (approx 120x30 or 120x40 pixels), meaning it needs to be clear and recognizable at small sizes.
The design should be primarily symbolic or abstract (e.g., a stylized shield, heart, plus sign, helping hands, an abstract 'M' or 'MF').
If text is part of the logo mark itself, it must be highly stylized, minimal (e.g., initials 'MF'), and seamlessly integrated. Do NOT just write the company name as plain text.
The image must not contain any complex photographic elements; prefer vector-style, flat, or minimalist designs.
The logo should be on a transparent or easily removable background if possible, or a solid neutral background.
Ensure the logo is visually appealing and versatile enough for both light and dark backgrounds.
Output a logo that is roughly square or slightly rectangular.
Consider concepts like: shield, heart, plus sign, helping hands, medical cross, abstract secure shape.
Hint keywords: ${input.hint}.
The image MUST NOT contain any generic placeholder text like 'LOGO HERE' or 'YOUR TEXT'.
Generate an image that is 300x300px or a similar square/slightly rectangular aspect ratio suitable for a logo.
The logo should be simple and not overly detailed.`;

    try {
      const {media} = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp', // Ensure this model supports image generation
        prompt: prompt,
        config: {
          responseModalities: ['TEXT', 'IMAGE'], // Must request TEXT even if not directly used in output
        },
      });

      if (!media?.url) {
        const errorMessage = `Logo generation for ${input.companyName} did not return a media URL.`;
        console.warn(errorMessage); // Changed to console.warn
        return { error: errorMessage };
      }

      return {imageDataUri: media.url};
    } catch (error) {
      const errorMessage = `Failed to generate logo for ${input.companyName}: ${
        error instanceof Error ? error.message : String(error)
      }`;
      console.warn('Error in generateLogoFlow:', errorMessage); // Changed to console.warn
      return { error: errorMessage };
    }
  }
);
