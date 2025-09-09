'use server';
/**
 * @fileOverview A flow that generates creative and compelling descriptions for wine cellars.
 *
 * - generateWineCellarDescription - A function that generates the wine cellar description.
 * - GenerateWineCellarDescriptionInput - The input type for the generateWineCellarDescription function.
 * - GenerateWineCellarDescriptionOutput - The return type for the generateWineCellarDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWineCellarDescriptionInputSchema = z.object({
  name: z.string().describe('The name of the wine cellar.'),
  capacity: z.string().describe('The capacity of the wine cellar.'),
  material: z.string().describe('The material of the wine cellar.'),
  color: z.string().describe('The color of the wine cellar.'),
  features: z.string().describe('Additional features of the wine cellar.'),
});
export type GenerateWineCellarDescriptionInput = z.infer<typeof GenerateWineCellarDescriptionInputSchema>;

const GenerateWineCellarDescriptionOutputSchema = z.object({
  description: z.string().describe('A creative and compelling description of the wine cellar.'),
});
export type GenerateWineCellarDescriptionOutput = z.infer<
  typeof GenerateWineCellarDescriptionOutputSchema
>;

export async function generateWineCellarDescription(
  input: GenerateWineCellarDescriptionInput
): Promise<GenerateWineCellarDescriptionOutput> {
  return generateWineCellarDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWineCellarDescriptionPrompt',
  input: {schema: GenerateWineCellarDescriptionInputSchema},
  output: {schema: GenerateWineCellarDescriptionOutputSchema},
  prompt: `You are a creative copywriter specializing in crafting compelling product descriptions.

  Create a unique and appealing description for a wine cellar with the following attributes:

  Name: {{{name}}}
  Capacity: {{{capacity}}}
  Material: {{{material}}}
  Color: {{{color}}}
  Features: {{{features}}}
  `,
});

const generateWineCellarDescriptionFlow = ai.defineFlow(
  {
    name: 'generateWineCellarDescriptionFlow',
    inputSchema: GenerateWineCellarDescriptionInputSchema,
    outputSchema: GenerateWineCellarDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
