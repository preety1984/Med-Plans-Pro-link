
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  promptDir: './prompts', // Ensure this directory exists or Genkit might complain
  plugins: [
    googleAI({
      apiKey: process.env.GOOGLE_GENAI_API_KEY,
      // Default model for text generation, can be overridden in specific calls
      // gemini-2.0-flash is a good default.
      // For image generation, we'll specify 'googleai/gemini-2.0-flash-exp' directly in the call.
    }),
  ],
  // Removed default model here to avoid confusion, as image generation needs a specific one.
  // The model will be specified in each ai.generate() or ai.definePrompt() call.
});
