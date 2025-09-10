'use server';
/**
 * @fileOverview Un flujo que genera descripciones creativas y atractivas para bodegas de vino.
 *
 * - generateWineCellarDescription - Una función que genera la descripción de la bodega.
 * - GenerateWineCellarDescriptionInput - El tipo de entrada para la función generateWineCellarDescription.
 * - GenerateWineCellarDescriptionOutput - El tipo de retorno para la función generateWineCellarDescription.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWineCellarDescriptionInputSchema = z.object({
  name: z.string().describe('El nombre de la bodega.'),
  capacity: z.string().describe('La capacidad de la bodega.'),
  material: z.string().describe('El material de la bodega.'),
  color: z.string().describe('El color de la bodega.'),
  features: z.string().describe('Características adicionales de la bodega.'),
});
export type GenerateWineCellarDescriptionInput = z.infer<typeof GenerateWineCellarDescriptionInputSchema>;

const GenerateWineCellarDescriptionOutputSchema = z.object({
  description: z.string().describe('Una descripción creativa y atractiva de la bodega.'),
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
  prompt: `Eres un redactor creativo especializado en la elaboración de descripciones de productos atractivas.

  Crea una descripción única y atractiva para una bodega con los siguientes atributos:

  Nombre: {{{name}}}
  Capacidad: {{{capacity}}}
  Material: {{{material}}}
  Color: {{{color}}}
  Características: {{{features}}}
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
