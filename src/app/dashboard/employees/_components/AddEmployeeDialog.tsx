"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ReactNode } from "react";

export function AddEmployeeDialog({ children }: { children: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Add New Employee</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new employee to the system.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] p-4">
          <div className="grid gap-6">
            <h4 className="font-semibold text-sm">Personal Information</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="employee-id">Employee ID</Label>
                <Input id="employee-id" defaultValue={`EMP${Math.floor(100 + Math.random() * 900)}`} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="full-name">Full Name</Label>
                <Input id="full-name" placeholder="e.g. John Doe" />
              </div>
            </div>

            <h4 className="font-semibold text-sm">Job Details</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" placeholder="e.g. Software Engineer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" placeholder="e.g. Technology" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="joining-date">Joining Date</Label>
                <Input id="joining-date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="employment-type">Employment Type</Label>
                <Select>
                  <SelectTrigger id="employment-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Part-time">Part-time</SelectItem>
                    <SelectItem value="Contract">Contract</SelectItem>
                    <SelectItem value="Intern">Intern</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <h4 className="font-semibold text-sm">Salary & Financials</h4>
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label htmlFor="salary-structure">Salary Structure</Label>
                <Select>
                  <SelectTrigger id="salary-structure">
                    <SelectValue placeholder="Select structure" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CTC">CTC</SelectItem>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Hourly">Hourly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
               <div className="space-y-2">
                <Label htmlFor="bank-name">Bank Name</Label>
                <Input id="bank-name" placeholder="e.g. Global Bank" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="account-number">Account Number</Label>
                <Input id="account-number" placeholder="e.g. 1234567890" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="ifsc-code">IFSC Code</Label>
                <Input id="ifsc-code" placeholder="e.g. GBIN0001" />
              </div>
            </div>

            <h4 className="font-semibold text-sm">Statutory Details</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="pan">PAN</Label>
                <Input id="pan" placeholder="e.g. ABCDE1234F" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="uan">UAN</Label>
                <Input id="uan" placeholder="e.g. 100987654321" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pf">PF Account No.</Label>
                <Input id="pf" placeholder="e.g. PF001" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="esi">ESI Number</Label>
                <Input id="esi" placeholder="e.g. ESI001" />
              </div>
            </div>

          </div>
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button type="submit">Save Employee</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
