'use server';

import {
  analyzeServiceTrends,
  type AnalyzeServiceTrendsInput,
  type AnalyzeServiceTrendsOutput,
} from '@/ai/flows/analyze-service-trends';
import { z } from 'zod';

const FormSchema = z.object({
  historicalData: z
    .string()
    .min(10, 'Por favor, insira dados históricos suficientes para análise.'),
});

export type State = {
  message?: string | null;
  result?: AnalyzeServiceTrendsOutput | null;
  errors?: {
    historicalData?: string[];
  };
};

export async function analyzeServiceTrendsAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    historicalData: formData.get('historicalData'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'A análise falhou. Por favor, verifique os dados inseridos.',
    };
  }

  const input: AnalyzeServiceTrendsInput = {
    historicalData: validatedFields.data.historicalData,
  };

  try {
    const result = await analyzeServiceTrends(input);
    return {
      message: 'Análise concluída com sucesso!',
      result: result,
    };
  } catch (error) {
    return {
      message:
        'Ocorreu um erro ao processar a análise. Tente novamente mais tarde.',
    };
  }
}
