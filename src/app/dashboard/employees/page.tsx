import { Header } from "@/components/common/Header";
import EmployeeTable from "./_components/EmployeeTable";

export default function EmployeesPage() {
  return (
    <>
      <Header title="Employee Management" />
      <main className="flex-1 p-4 md:p-8 pt-6">
        <EmployeeTable />
      </main>
    </>
  );
}
