import Link from "next/link";
import { Header } from "@/components/common/Header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, FileDown, Mail } from "lucide-react";
import { mockPayroll } from "@/lib/placeholder-data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function PayrollPage() {
  return (
    <>
      <Header title="Payroll Processing" />
      <main className="flex-1 space-y-6 p-4 md:p-8 pt-6">
        <Card>
          <CardHeader>
            <CardTitle>Run Payroll</CardTitle>
            <CardDescription>
              Process payroll for the month of July 2024. All calculations will be automated.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                <PlayCircle className="mr-2 h-5 w-5" /> Run Payroll for July
              </Button>
              <p className="text-sm text-muted-foreground">
                Last run: June 30, 2024
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Generated Payslips</CardTitle>
            <CardDescription>
              View, download, or email payslips for July 2024.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Net Salary</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPayroll.map((p) => (
                  <TableRow key={p.payslipId}>
                    <TableCell>
                      <div className="font-medium">{p.employeeName}</div>
                      <div className="text-sm text-muted-foreground">{p.employeeId}</div>
                    </TableCell>
                    <TableCell>₹{p.netSalary.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">{p.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="ghost" size="sm"><Link href={`/dashboard/payroll/${p.payslipId}`}>View</Link></Button>
                      <Button variant="ghost" size="sm"><FileDown className="h-4 w-4 mr-1" /> PDF</Button>
                      <Button variant="ghost" size="sm"><Mail className="h-4 w-4 mr-1" /> Email</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
