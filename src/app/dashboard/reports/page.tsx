import { Header } from "@/components/common/Header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { mockReports } from "@/lib/placeholder-data";

export default function ReportsPage() {
  return (
    <>
      <Header title="Compliance & Reports" />
      <main className="flex-1 p-4 md:p-8 pt-6">
        <Card>
          <CardHeader>
            <CardTitle>Statutory Reports</CardTitle>
            <CardDescription>
              Generate and download monthly, quarterly, and annual compliance reports.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockReports.map((report) => (
                <Card key={report.id} className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-base">{report.name}</CardTitle>
                    <CardDescription className="text-xs">{report.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <Button variant="outline" className="w-full">
                      <Download className="mr-2 h-4 w-4" />
                      Generate Report
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
