export type Employee = {
  id: string;
  name: string;
  role: string;
  department: string;
  joiningDate: string;
  salaryStructure: 'CTC' | 'Monthly' | 'Hourly';
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Intern';
  bankDetails: {
    accountNumber: string;
    bankName: string;
    ifsc: string;
  };
  statutoryDetails: {
    pan: string;
    uan: string;
    pf: string;
    esi: string;
  };
};

export type Attendance = {
    employeeId: string;
    name: string;
    workingDays: number;
    presentDays: number;
    leaves: number;
    lopDays: number;
};

export type Payroll = {
    payslipId: string;
    employeeId: string;
    employeeName: string;
    month: string;
    grossSalary: number;
    deductions: number;
    netSalary: number;
    status: 'Pending' | 'Paid' | 'Error';
};

export type Permission = 'create' | 'read' | 'update' | 'delete' | 'run' | 'finalize' | 'generate' | 'read_own' | 'read_own_payslip' | 'configure';

export type Role = {
  id: string;
  name: string;
  permissions: {
    employeeManagement: Permission[];
    attendance: Permission[];
    payroll: Permission[];
    reports: Permission[];
    settings: Permission[];
    fraudDetection: Permission[];
  };
};

export type Report = {
    id: string;
    name: string;
    description: string;
};
