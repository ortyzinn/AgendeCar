'use server';

/**
 * @fileOverview Analyzes historical service data to identify trends for optimizing staffing and resource allocation.
 *
 * - analyzeServiceTrends - A function that analyzes service trends.
 * - AnalyzeServiceTrendsInput - The input type for the analyzeServiceTrends function.
 * - AnalyzeServiceTrendsOutput - The return type for the analyzeServiceTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeServiceTrendsInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical data of services performed, including service type, date, time, and other relevant details.'
    ),
});
export type AnalyzeServiceTrendsInput = z.infer<typeof AnalyzeServiceTrendsInputSchema>;

const AnalyzeServiceTrendsOutputSchema = z.object({
  popularServices: z
    .string()
    .describe('A summary of the most popular services based on the historical data.'),
  peakDemandTimes: z
    .string()
    .describe('Identification of peak demand times for services to optimize staffing.'),
  suggestedOptimizations: z
    .string()
    .describe(
      'Suggestions for optimizing staffing and resource allocation based on the identified trends.'
    ),
});
export type AnalyzeServiceTrendsOutput = z.infer<typeof AnalyzeServiceTrendsOutputSchema>;

export async function analyzeServiceTrends(
  input: AnalyzeServiceTrendsInput
): Promise<AnalyzeServiceTrendsOutput> {
  return analyzeServiceTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeServiceTrendsPrompt',
  input: {schema: AnalyzeServiceTrendsInputSchema},
  output: {schema: AnalyzeServiceTrendsOutputSchema},
  prompt: `You are an AI assistant designed to analyze historical service data and identify trends to optimize staffing and resource allocation for automotive aesthetics businesses.

  Analyze the following historical data to identify:
  1. Most popular services.
  2. Peak demand times for services.

  Based on these trends, suggest optimizations for staffing and resource allocation.

  Historical Data: {{{historicalData}}}

  Output the most popular services, peak demand times, and suggested optimizations.`,
});

const analyzeServiceTrendsFlow = ai.defineFlow(
  {
    name: 'analyzeServiceTrendsFlow',
    inputSchema: AnalyzeServiceTrendsInputSchema,
    outputSchema: AnalyzeServiceTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
