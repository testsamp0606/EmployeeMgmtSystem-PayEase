// src/ai/flows/fraud-detection.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow for fraud detection in payroll activities.
 *
 * The flow analyzes payroll data to identify anomalies and suspicious activities,
 * alerting administrators to potential financial discrepancies.
 *
 * @module FraudDetection
 * @exports {
 *   detectPayrollFraud,
 *   FraudDetectionInput,
 *   FraudDetectionOutput
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the fraud detection flow
const FraudDetectionInputSchema = z.object({
  employeeId: z.string().describe('The ID of the employee.'),
  salary: z.number().describe('The salary amount for the employee.'),
  payDate: z.string().describe('The date the employee was paid.'),
  department: z.string().describe('The department of the employee.'),
  // Add more payroll data fields as needed
});
export type FraudDetectionInput = z.infer<typeof FraudDetectionInputSchema>;

// Define the output schema for the fraud detection flow
const FraudDetectionOutputSchema = z.object({
  isFraudulent: z.boolean().describe('Whether the payroll activity is potentially fraudulent.'),
  fraudExplanation: z.string().describe('The explanation of why the activity is considered fraudulent.'),
});
export type FraudDetectionOutput = z.infer<typeof FraudDetectionOutputSchema>;

// Define the tool to fetch employee's historical payroll data
const getEmployeePayrollHistory = ai.defineTool(
  {
    name: 'getEmployeePayrollHistory',
    description: 'Retrieves the historical payroll data for an employee.',
    inputSchema: z.object({
      employeeId: z.string().describe('The ID of the employee.'),
    }),
    outputSchema: z.array(z.object({
        salary: z.number(),
        payDate: z.string()
    })),
  },
  async (input) => {
    // TODO: Replace with actual implementation to fetch historical payroll data
    // This is a placeholder implementation
    console.log(`Tool getEmployeePayrollHistory called with input: ${input.employeeId}`);
    return [{
        salary: 50000,
        payDate: '2024-01-01'
    }, {
        salary: 50000,
        payDate: '2024-02-01'
    }]
  }
);

// Define the prompt for fraud detection
const fraudDetectionPrompt = ai.definePrompt({
  name: 'fraudDetectionPrompt',
  input: {schema: FraudDetectionInputSchema},
  output: {schema: FraudDetectionOutputSchema},
  tools: [getEmployeePayrollHistory],
  prompt: `You are an AI expert in detecting fraudulent activities in payroll data.

  Analyze the following payroll activity and determine if it is potentially fraudulent.
  Consider factors such as unusual salary amounts, payment dates, and other anomalies.

  Here is the payroll data:
  Employee ID: {{{employeeId}}}
  Salary: {{{salary}}}
  Pay Date: {{{payDate}}}
  Department: {{{department}}}

  First call the getEmployeePayrollHistory tool to obtain the employee's payroll history.
  Then, based on the current payroll data and the employee's payroll history, determine if the activity is fraudulent.
  If there are large discrepancies compared to the historic payroll data, this is likely to be fraudulent.
  
  Return a JSON object indicating whether the activity is fraudulent and provide an explanation.
  `,
});

// Define the fraud detection flow
const fraudDetectionFlow = ai.defineFlow(
  {
    name: 'fraudDetectionFlow',
    inputSchema: FraudDetectionInputSchema,
    outputSchema: FraudDetectionOutputSchema,
  },
  async (input) => {
    const {output} = await fraudDetectionPrompt(input);
    return output!;
  }
);

/**
 * Detects potential fraud in payroll activities.
 * @param input - The input data for fraud detection.
 * @returns A promise that resolves to the fraud detection output.
 */
export async function detectPayrollFraud(input: FraudDetectionInput): Promise<FraudDetectionOutput> {
  return fraudDetectionFlow(input);
}
