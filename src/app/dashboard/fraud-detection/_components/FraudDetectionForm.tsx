"use client";

import { useFormState, useFormStatus } from "react-dom";
import { checkForFraudAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2, Loader2, Terminal } from "lucide-react";
import { mockEmployees } from "@/lib/placeholder-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  message: "",
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        "Check for Fraud"
      )}
    </Button>
  );
}

export function FraudDetectionForm() {
  const [state, formAction] = useFormState(checkForFraudAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.data?.isFraudulent) {
      toast({
        variant: "destructive",
        title: "Fraud Alert",
        description: state.data.fraudExplanation,
      });
    }
  }, [state.data, toast]);


  return (
    <form action={formAction} className="space-y-6">
      <div className="grid gap-4">
        <div className="space-y-2">
            <Label htmlFor="employeeId">Employee</Label>
            <Select name="employeeId" required>
                <SelectTrigger id="employeeId">
                    <SelectValue placeholder="Select an employee" />
                </SelectTrigger>
                <SelectContent>
                    {mockEmployees.map((emp) => (
                        <SelectItem key={emp.id} value={emp.id}>{emp.name} ({emp.id})</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="salary">Salary Amount</Label>
                <Input
                id="salary"
                name="salary"
                type="number"
                placeholder="e.g., 75000"
                required
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="payDate">Pay Date</Label>
                <Input id="payDate" name="payDate" type="date" required defaultValue={new Date().toISOString().split('T')[0]} />
            </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="department">Department</Label>
          <Input
            id="department"
            name="department"
            placeholder="e.g. Technology"
            required
            defaultValue="Technology"
          />
        </div>
      </div>
      <SubmitButton />

      {state?.data && (
        <Alert variant={state.data.isFraudulent ? "destructive" : "default"} className={!state.data.isFraudulent ? "border-green-500" : ""}>
          {state.data.isFraudulent ? (
            <AlertCircle className="h-4 w-4" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          )}
          <AlertTitle>
            {state.data.isFraudulent
              ? "Potential Fraud Detected"
              : "No Fraud Detected"}
          </AlertTitle>
          <AlertDescription>{state.data.fraudExplanation}</AlertDescription>
        </Alert>
      )}

      {state?.error && (
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>An Error Occurred</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
    </form>
  );
}
