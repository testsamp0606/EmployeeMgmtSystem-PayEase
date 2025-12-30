"use server";

import { detectPayrollFraud, FraudDetectionInput, FraudDetectionOutput } from "@/ai/flows/fraud-detection";
import { z } from "zod";

const fraudSchema = z.object({
  employeeId: z.string(),
  salary: z.coerce.number(),
  payDate: z.string(),
  department: z.string(),
});

export async function checkForFraudAction(
  prevState: any,
  formData: FormData
): Promise<{
  message: string;
  data: FraudDetectionOutput | null;
  error: string | null;
}> {
  try {
    const rawFormData = Object.fromEntries(formData.entries());
    const parsed = fraudSchema.safeParse(rawFormData);
    if (!parsed.success) {
      return {
        message: "Invalid form data",
        data: null,
        error: parsed.error.flatten().fieldErrors.toString(),
      };
    }
    
    const input: FraudDetectionInput = parsed.data;
    const result = await detectPayrollFraud(input);

    return {
      message: "Fraud check complete",
      data: result,
      error: null,
    };
  } catch (e: any) {
    return {
      message: "Fraud check failed",
      data: null,
      error: e.message,
    };
  }
}
