import type { Employee, Attendance, Payroll, Role, Report } from '@/lib/types';

export const mockEmployees: Employee[] = [
  {
    id: 'EMP001',
    name: 'Alice Johnson',
    role: 'Software Engineer',
    department: 'Technology',
    joiningDate: '2022-08-15',
    salaryStructure: 'CTC',
    employmentType: 'Full-time',
    bankDetails: {
      accountNumber: '1234567890',
      bankName: 'Global Bank',
      ifsc: 'GBIN0001',
    },
    statutoryDetails: {
      pan: 'ABCDE1234F',
      uan: '100987654321',
      pf: 'PF001',
      esi: 'ESI001',
    },
  },
  {
    id: 'EMP002',
    name: 'Bob Williams',
    role: 'Product Manager',
    department: 'Product',
    joiningDate: '2021-03-20',
    salaryStructure: 'Monthly',
    employmentType: 'Full-time',
    bankDetails: {
      accountNumber: '0987654321',
      bankName: 'Finance Bank',
      ifsc: 'FBIN0002',
    },
    statutoryDetails: {
      pan: 'FGHIJ5678K',
      uan: '100123456789',
      pf: 'PF002',
      esi: 'ESI002',
    },
  },
  {
    id: 'EMP003',
    name: 'Charlie Brown',
    role: 'UX Designer',
    department: 'Design',
    joiningDate: '2023-01-10',
    salaryStructure: 'Hourly',
    employmentType: 'Contract',
    bankDetails: {
      accountNumber: '1122334455',
      bankName: 'Creative Bank',
      ifsc: 'CBIN0003',
    },
    statutoryDetails: {
      pan: 'KLMNO9012L',
      uan: '100234567890',
      pf: 'N/A',
      esi: 'N/A',
    },
  },
    {
    id: 'EMP004',
    name: 'Diana Prince',
    role: 'HR Manager',
    department: 'Human Resources',
    joiningDate: '2020-11-05',
    salaryStructure: 'CTC',
    employmentType: 'Full-time',
    bankDetails: {
      accountNumber: '2233445566',
      bankName: 'People\'s Bank',
      ifsc: 'PBIN0004',
    },
    statutoryDetails: {
      pan: 'PQRST3456M',
      uan: '100345678901',
      pf: 'PF004',
      esi: 'ESI004',
    },
  },
  {
    id: 'EMP005',
    name: 'Ethan Hunt',
    role: 'DevOps Engineer',
    department: 'Technology',
    joiningDate: '2023-05-25',
    salaryStructure: 'Monthly',
    employmentType: 'Full-time',
    bankDetails: {
      accountNumber: '5566778899',
      bankName: 'Global Bank',
      ifsc: 'GBIN0005',
    },
    statutoryDetails: {
      pan: 'UVWXY7890N',
      uan: '100456789012',
      pf: 'PF005',
      esi: 'ESI005',
    },
  },
];

export const mockAttendance: Attendance[] = [
    { employeeId: 'EMP001', name: 'Alice Johnson', workingDays: 22, presentDays: 21, leaves: 1, lopDays: 0 },
    { employeeId: 'EMP002', name: 'Bob Williams', workingDays: 22, presentDays: 22, leaves: 0, lopDays: 0 },
    { employeeId: 'EMP003', name: 'Charlie Brown', workingDays: 22, presentDays: 20, leaves: 0, lopDays: 2 },
    { employeeId: 'EMP004', name: 'Diana Prince', workingDays: 22, presentDays: 22, leaves: 0, lopDays: 0 },
    { employeeId: 'EMP005', name: 'Ethan Hunt', workingDays: 22, presentDays: 21, leaves: 1, lopDays: 0 },
];

export const mockPayroll: Payroll[] = [
  {
    payslipId: 'PSLIP001',
    employeeId: 'EMP001',
    employeeName: 'Alice Johnson',
    month: 'July 2024',
    grossSalary: 80000,
    deductions: 12000,
    netSalary: 68000,
    status: 'Paid',
  },
  {
    payslipId: 'PSLIP002',
    employeeId: 'EMP002',
    employeeName: 'Bob Williams',
    month: 'July 2024',
    grossSalary: 95000,
    deductions: 15000,
    netSalary: 80000,
    status: 'Paid',
  },
    {
    payslipId: 'PSLIP003',
    employeeId: 'EMP003',
    employeeName: 'Charlie Brown',
    month: 'July 2024',
    grossSalary: 50000,
    deductions: 5000,
    netSalary: 45000,
    status: 'Paid',
  },
  {
    payslipId: 'PSLIP004',
    employeeId: 'EMP004',
    employeeName: 'Diana Prince',
    month: 'July 2024',
    grossSalary: 85000,
    deductions: 13000,
    netSalary: 72000,
    status: 'Paid',
  },
  {
    payslipId: 'PSLIP005',
    employeeId: 'EMP005',
    employeeName: 'Ethan Hunt',
    month: 'July 2024',
    grossSalary: 78000,
    deductions: 11500,
    netSalary: 66500,
    status: 'Paid',
  },
];

export const mockRoles: Role[] = [
  {
    id: 'admin',
    name: 'Admin',
    permissions: {
      employeeManagement: ['create', 'read', 'update', 'delete'],
      attendance: ['create', 'read', 'update', 'delete'],
      payroll: ['run', 'read', 'finalize'],
      reports: ['read', 'generate'],
      settings: ['read', 'update'],
      fraudDetection: ['read', 'configure']
    },
  },
  {
    id: 'hr',
    name: 'HR',
    permissions: {
      employeeManagement: ['create', 'read', 'update'],
      attendance: ['read', 'update'],
      payroll: ['read'],
      reports: ['read', 'generate'],
      settings: [],
      fraudDetection: ['read']
    },
  },
  {
    id: 'employee',
    name: 'Employee',
    permissions: {
      employeeManagement: ['read_own'],
      attendance: ['read_own'],
      payroll: ['read_own_payslip'],
      reports: [],
      settings: [],
      fraudDetection: []
    },
  },
];

export const mockReports: Report[] = [
    { id: 'pf_report', name: 'PF Report', description: 'Provident Fund contribution report.' },
    { id: 'esi_report', name: 'ESI Report', description: 'Employee State Insurance report.' },
    { id: 'pt_report', name: 'Professional Tax Report', description: 'Professional Tax challan.' },
    { id: 'tds_report', name: 'TDS Report', description: 'Tax Deducted at Source report.' },
    { id: 'salary_register', name: 'Salary Register', description: 'Monthly salary register.' },
    { id: 'form_16', name: 'Form 16', description: 'Certificate of TDS.' },
];
