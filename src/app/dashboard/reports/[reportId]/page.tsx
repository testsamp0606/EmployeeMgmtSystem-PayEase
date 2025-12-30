"use client";

import { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Header } from "@/components/common/Header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { mockReports, mockEmployees } from "@/lib/placeholder-data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download, Printer } from "lucide-react";

export default function ReportViewerPage({
  params,
}: {
  params: { reportId: string };
}) {
  const reportId = params.reportId;
  const report = mockReports.find((r) => r.id === reportId);
  const reportRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (reportRef.current) {
      html2canvas(reportRef.current, { scale: 2 }).then((canvas) => {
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
        pdf.save(`report-${report?.id}.pdf`);
      });
    }
  };

  if (!report) {
    return (
      <>
        <Header title="Report Not Found" />
        <main className="flex-1 p-4 md:p-8 pt-6">
          <p>Report not found.</p>
        </main>
      </>
    );
  }

  const pfData = mockEmployees.map(emp => ({
      id: emp.id,
      name: emp.name,
      pfAccount: emp.statutoryDetails.pf,
      grossWages: 60000 + Math.random() * 20000,
      employeeContribution: 1800,
      employerContribution: 1800,
  }));

  const totalEmployeeContribution = pfData.reduce((sum, d) => sum + d.employeeContribution, 0);
  const totalEmployerContribution = pfData.reduce((sum, d) => sum + d.employerContribution, 0);
  const totalContribution = totalEmployeeContribution + totalEmployerContribution;


  return (
    <>
      <Header title={report.name} />
      <main className="flex-1 p-4 md:p-8 pt-6">
        <Card className="max-w-5xl mx-auto" ref={reportRef}>
          <CardHeader className="flex flex-row justify-between items-center">
            <div>
              <CardTitle>{report.name} - July 2024</CardTitle>
              <CardDescription>{report.description}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Employee ID</TableHead>
                            <TableHead>Employee Name</TableHead>
                            <TableHead>PF Account No.</TableHead>
                            <TableHead className="text-right">Gross Wages (₹)</TableHead>
                            <TableHead className="text-right">Employee Share (₹)</TableHead>
                            <TableHead className="text-right">Employer Share (₹)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pfData.map(data => (
                            <TableRow key={data.id}>
                                <TableCell>{data.id}</TableCell>
                                <TableCell className="font-medium">{data.name}</TableCell>
                                <TableCell>{data.pfAccount}</TableCell>
                                <TableCell className="text-right">{data.grossWages.toLocaleString(undefined, {minimumFractionDigits: 2})}</TableCell>
                                <TableCell className="text-right">{data.employeeContribution.toLocaleString(undefined, {minimumFractionDigits: 2})}</TableCell>
                                <TableCell className="text-right">{data.employerContribution.toLocaleString(undefined, {minimumFractionDigits: 2})}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                    <TableFooter>
                        <TableRow className="bg-muted/50 font-semibold">
                            <TableCell colSpan={4} className="text-right">Total</TableCell>
                            <TableCell className="text-right">{totalEmployeeContribution.toLocaleString(undefined, {minimumFractionDigits: 2})}</TableCell>
                            <TableCell className="text-right">{totalEmployerContribution.toLocaleString(undefined, {minimumFractionDigits: 2})}</TableCell>
                        </TableRow>
                         <TableRow className="bg-card font-bold text-lg">
                            <TableCell colSpan={5} className="text-right">Grand Total Contribution</TableCell>
                            <TableCell className="text-right">₹{totalContribution.toLocaleString(undefined, {minimumFractionDigits: 2})}</TableCell>
                        </TableRow>
                    </TableFooter>
                </Table>
            </div>
          </CardContent>
        </Card>
        <div className="max-w-5xl mx-auto mt-4 flex justify-end gap-2">
            <Button variant="outline" onClick={handlePrint}><Printer className="h-4 w-4 mr-2" /> Print</Button>
            <Button onClick={handleDownload}><Download className="h-4 w-4 mr-2" /> Download PDF</Button>
        </div>
      </main>
    </>
  );
}
