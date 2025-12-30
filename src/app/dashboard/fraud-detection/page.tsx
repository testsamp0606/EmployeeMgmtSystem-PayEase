import { Header } from "@/components/common/Header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FraudDetectionForm } from "./_components/FraudDetectionForm";

export default function FraudDetectionPage() {
  return (
    <>
      <Header title="Fraud Detection" />
      <main className="flex-1 p-4 md:p-8 pt-6">
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>AI-Powered Anomaly Detection</CardTitle>
                    <CardDescription>
                    Use our GenAI tool to analyze payroll entries for potential fraud. 
                    Enter the details of a payroll activity to get an assessment.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <FraudDetectionForm />
                </CardContent>
            </Card>
            <div className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>How it Works</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground space-y-2">
                        <p>
                            1. <span className="font-semibold text-foreground">Input Data:</span> Provide details of a single payroll transaction.
                        </p>
                        <p>
                            2. <span className="font-semibold text-foreground">Historical Comparison:</span> The AI fetches the employee's past payroll data for context.
                        </p>
                         <p>
                            3. <span className="font-semibold text-foreground">Analysis:</span> It looks for anomalies such as significant salary deviations or unusual pay dates.
                        </p>
                        <p>
                           4. <span className="font-semibold text-foreground">Result:</span> You receive a clear "Fraudulent" or "Not Fraudulent" verdict with an explanation.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
      </main>
    </>
  );
}
