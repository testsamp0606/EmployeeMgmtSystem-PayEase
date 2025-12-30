import { Header } from "@/components/common/Header";
import { mockAttendance } from "@/lib/placeholder-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileUp, CalendarDays, Download } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function AttendancePage() {
  return (
    <>
      <Header title="Attendance" />
      <main className="flex-1 p-4 md:p-8 pt-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Attendance Records</CardTitle>
              <CardDescription>
                View and manage employee attendance for July 2024.
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <Select defaultValue="july">
                  <SelectTrigger className="w-[180px]">
                    <CalendarDays className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="july">July 2024</SelectItem>
                    <SelectItem value="june">June 2024</SelectItem>
                    <SelectItem value="may">May 2024</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm" className="gap-1">
                    <FileUp className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only">Import</span>
                </Button>
                <Button size="sm" className="gap-1">
                    <Download className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only">Export</span>
                </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead className="text-center">Working Days</TableHead>
                  <TableHead className="text-center">Present Days</TableHead>
                  <TableHead className="text-center">Leaves</TableHead>
                  <TableHead className="text-center text-destructive">LOP Days</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockAttendance.map((record) => (
                  <TableRow key={record.employeeId}>
                    <TableCell>
                      <div className="font-medium">{record.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {record.employeeId}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">{record.workingDays}</TableCell>
                    <TableCell className="text-center">{record.presentDays}</TableCell>
                    <TableCell className="text-center">{record.leaves}</TableCell>
                    <TableCell className="text-center font-medium text-destructive">{record.lopDays}</TableCell>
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
