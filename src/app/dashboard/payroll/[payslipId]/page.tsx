"use client";

import { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Header } from "@/components/common/Header";
import { mockEmployees, mockPayroll } from "@/lib/placeholder-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Download, Printer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toWords } from 'number-to-words';

export default function PayslipPage({
  params,
}: {
  params: { payslipId: string };
}) {
  const { payslipId } = params;
  const payslip = mockPayroll.find((p) => p.payslipId === payslipId);
  const employee = mockEmployees.find((e) => e.id === payslip?.employeeId);
  const payslipRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (payslipRef.current) {
      html2canvas(payslipRef.current, { scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        const width = pdfWidth;
        const height = width / ratio;

        let finalHeight = height;
        if (height > pdfHeight) {
          finalHeight = pdfHeight;
        }
        
        pdf.addImage(imgData, 'PNG', 0, 0, width, finalHeight);
        pdf.save(`payslip-${payslip?.payslipId}.pdf`);
      });
    }
  };

  if (!payslip || !employee) {
    return (
      <>
        <Header title="Payslip Not Found" />
        <main className="flex-1 p-4 md:p-8 pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Error</CardTitle>
            </CardHeader>
            <CardContent>
              <p>The requested payslip could not be found.</p>
            </CardContent>
          </Card>
        </main>
      </>
    );
  }

  const earnings = [
    { label: "Basic Salary", amount: payslip.grossSalary * 0.5 },
    { label: "House Rent Allowance (HRA)", amount: payslip.grossSalary * 0.2 },
    { label: "Special Allowance", amount: payslip.grossSalary * 0.3 },
  ];

  const deductions = [
    { label: "Provident Fund (PF)", amount: payslip.deductions * 0.6 },
    { label: "Professional Tax (PT)", amount: 200 },
    { label: "Income Tax (TDS)", amount: payslip.deductions * 0.4 - 200 },
  ];

  const totalEarnings = earnings.reduce((sum, item) => sum + item.amount, 0);
  const netSalaryInWords = toWords(payslip.netSalary);

  return (
    <>
      <Header title={`Payslip - ${payslip.month}`} />
      <main className="flex-1 p-4 md:p-8 pt-6">
        <Card className="max-w-4xl mx-auto" id="payslip" ref={payslipRef}>
          <CardHeader className="bg-muted/30">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold text-primary">PayEase Inc.</h1>
                <p className="text-muted-foreground">123 Business Rd, Suite 456, Bangalore, 560001</p>
              </div>
              <div className="text-right">
                <h2 className="text-xl font-semibold">Payslip</h2>
                <p className="text-sm text-muted-foreground">For the month of {payslip.month}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-semibold mb-2">Employee Details</h3>
                <div className="text-sm space-y-1">
                  <p><span className="font-medium w-24 inline-block">Name:</span> {employee.name}</p>
                  <p><span className="font-medium w-24 inline-block">Employee ID:</span> {employee.id}</p>
                  <p><span className="font-medium w-24 inline-block">Department:</span> {employee.department}</p>
                  <p><span className="font-medium w-24 inline-block">Role:</span> {employee.role}</p>
                </div>
              </div>
              <div className="text-right">
                 <h3 className="font-semibold mb-2">Payment Details</h3>
                 <div className="text-sm space-y-1">
                  <p><span className="font-medium">Payslip ID:</span> {payslip.payslipId}</p>
                  <p><span className="font-medium">Payment Date:</span> {`July 31, 2024`}</p>
                  <p><span className="font-medium">Bank:</span> {employee.bankDetails.bankName}</p>
                  <p><span className="font-medium">Account No:</span> ...{employee.bankDetails.accountNumber.slice(-4)}</p>
                 </div>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                <div>
                    <h4 className="font-semibold mb-2 text-green-600">Earnings</h4>
                    {earnings.map(item => (
                        <div key={item.label} className="flex justify-between text-sm py-1 border-b">
                            <span>{item.label}</span>
                            <span>₹{item.amount.toLocaleString()}</span>
                        </div>
                    ))}
                    <div className="flex justify-between font-semibold text-sm py-2">
                        <span>Total Earnings</span>
                        <span>₹{totalEarnings.toLocaleString()}</span>
                    </div>
                </div>

                 <div>
                    <h4 className="font-semibold mb-2 text-red-600">Deductions</h4>
                    {deductions.map(item => (
                        <div key={item.label} className="flex justify-between text-sm py-1 border-b">
                            <span>{item.label}</span>
                            <span>₹{item.amount.toLocaleString()}</span>
                        </div>
                    ))}
                    <div className="flex justify-between font-semibold text-sm py-2">
                        <span>Total Deductions</span>
                        <span>₹{payslip.deductions.toLocaleString()}</span>
                    </div>
                </div>
            </div>

            <Separator className="my-4" />
            
            <div className="flex justify-between items-center bg-primary/10 p-4 rounded-lg">
                <h3 className="text-lg font-bold text-primary">Net Salary</h3>
                <p className="text-2xl font-bold text-primary">₹{payslip.netSalary.toLocaleString()}</p>
            </div>
             <p className="text-center text-xs text-muted-foreground mt-2 capitalize">Amount in Words: {netSalaryInWords} Rupees Only.</p>

          </CardContent>
          </Card>
          <CardFooter className="max-w-4xl mx-auto justify-end gap-2 bg-muted/30 p-2 border-t-0 rounded-b-lg">
            <Button variant="outline" onClick={handlePrint}><Printer className="mr-2 h-4 w-4"/> Print</Button>
            <Button onClick={handleDownload}><Download className="mr-2 h-4 w-4"/> Download PDF</Button>
          </CardFooter>
      </main>
    </>
  );
}
