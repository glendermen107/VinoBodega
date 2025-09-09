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
    console.error("Error in generateDescriptionAction:", error);
    throw new Error("Failed to generate description.");
  }
}
