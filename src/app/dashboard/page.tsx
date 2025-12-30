import { Header } from "@/components/common/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, DollarSign, FileCheck, AlertTriangle, LineChart } from 'lucide-react';
import { mockEmployees, mockPayroll } from "@/lib/placeholder-data";

export default function DashboardPage() {
  const totalEmployees = mockEmployees.length;
  const payrollCost = mockPayroll.reduce((acc, p) => acc + p.grossSalary, 0);

  return (
    <>
      <Header title="Dashboard" />
      <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalEmployees}</div>
              <p className="text-xs text-muted-foreground">+2 since last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Payroll Cost</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{payrollCost.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+5.2% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Payroll Status</CardTitle>
              <FileCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">July 2024</div>
              <p className="text-xs text-muted-foreground">Completed on 07/31/2024</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Compliance Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">No pending statutory filings</p>
            </CardContent>
          </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><LineChart className="h-5 w-5" /> Recent Payroll Activities</CardTitle>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Employee</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Month</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockPayroll.slice(0, 5).map((p) => (
                            <TableRow key={p.payslipId}>
                                <TableCell>
                                    <div className="font-medium">{p.employeeName}</div>
                                    <div className="text-sm text-muted-foreground">{p.employeeId}</div>
                                </TableCell>
                                <TableCell>₹{p.netSalary.toLocaleString()}</TableCell>
                                <TableCell>
                                    <Badge variant={p.status === 'Paid' ? 'default' : 'destructive'} className={p.status === 'Paid' ? 'bg-green-500' : ''}>{p.status}</Badge>
                                </TableCell>
                                <TableCell>{p.month}</TableCell>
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
