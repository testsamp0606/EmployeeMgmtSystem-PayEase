import { Header } from "@/components/common/Header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mockRoles } from "@/lib/placeholder-data";
import type { Permission } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";

const allPermissions: { module: keyof (typeof mockRoles)[0]['permissions'], permissions: Permission[] }[] = [
    { module: 'employeeManagement', permissions: ['create', 'read', 'update', 'delete'] },
    { module: 'attendance', permissions: ['create', 'read', 'update', 'delete'] },
    { module: 'payroll', permissions: ['run', 'read', 'finalize'] },
    { module: 'reports', permissions: ['generate', 'read'] },
    { module: 'fraudDetection', permissions: ['configure', 'read'] },
    { module: 'settings', permissions: ['update', 'read'] },
];

const permissionLabels: Record<Permission, string> = {
    create: "Create", read: "Read", update: "Update", delete: "Delete",
    run: "Run", finalize: "Finalize", generate: "Generate", read_own: "Read Own",
    read_own_payslip: "View Payslip", configure: "Configure"
}

export default function SettingsPage() {
  return (
    <>
      <Header title="Settings" />
      <main className="flex-1 p-4 md:p-8 pt-6">
        <Card>
          <CardHeader>
            <CardTitle>Role-Based Access Control</CardTitle>
            <CardDescription>
              Define and manage permissions for different user roles.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Feature / Permission</TableHead>
                    {mockRoles.map((role) => (
                        <TableHead key={role.id} className="text-center">
                        <Badge variant="default">{role.name}</Badge>
                        </TableHead>
                    ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {allPermissions.map(({ module, permissions }) => (
                    <React.Fragment key={module}>
                        <TableRow className="bg-muted/50">
                            <TableCell colSpan={mockRoles.length + 1} className="font-semibold capitalize">
                                {module.replace(/([A-Z])/g, ' $1')}
                            </TableCell>
                        </TableRow>
                        {permissions.map((permission) => (
                            <TableRow key={`${module}-${permission}`}>
                                <TableCell className="pl-8">{permissionLabels[permission] || permission}</TableCell>
                                {mockRoles.map((role) => (
                                <TableCell key={`${role.id}-${module}-${permission}`} className="text-center">
                                    <div className="flex justify-center">
                                    {role.permissions[module]?.includes(permission) ? (
                                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                                    ) : (
                                        <XCircle className="h-5 w-5 text-muted-foreground opacity-50" />
                                    )}
                                    </div>
                                </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </React.Fragment>
                    ))}
                </TableBody>
                </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}

// Re-export React to avoid build errors in some environments
import React from "react";
