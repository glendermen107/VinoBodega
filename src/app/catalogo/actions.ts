"use server";

import {
  generateWineCellarDescription,
  GenerateWineCellarDescriptionInput,
  GenerateWineCellarDescriptionOutput,
} from '@/ai/flows/generate-wine-cellar-descriptions';

export async function generateDescriptionAction(
  input: GenerateWineCellarDescriptionInput
): Promise<GenerateWineCellarDescriptionOutput> {
  try {
    const output = await generateWineCellarDescription(input);
    return output;
  } catch (error) {
    console.error("Error en generateDescriptionAction:", error);
    throw new Error("No se pudo generar la descripción.");
  }
}
