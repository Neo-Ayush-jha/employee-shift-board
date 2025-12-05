"use client";

import { useEffect, useState } from "react";
import Protected from "../components/Protected";
import TopBar from "../components/TopBar";
import { useAuth } from "./../context/AuthContext";

type Employee = {
  id: number;
  name: string;
  employee_code: string;
  department: string;
};

export default function EmployeesPage() {
  return (
    <Protected>
      <EmployeesInner />
    </Protected>
  );
}

function EmployeesInner() {
  const { user, authFetch } = useAuth();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [error, setError] = useState("");

  const isAdmin = user?.role === "ADMIN";

  useEffect(() => {
    const load = async () => {
      try {
        const res = await authFetch("/employees");
        if (!res.ok) throw new Error("Failed to load employees");
        const data = await res.json();
        setEmployees(data);
      } catch (err: any) {
        setError(err.message || "Error loading employees");
      }
    };
    if (isAdmin) load();
  }, [authFetch, isAdmin]);

  if (!isAdmin) {
    return (
      <div>
        <TopBar />
        <p className="text-sm text-red-600">
          You do not have permission to view this page.
        </p>
      </div>
    );
  }

  return (
    <div>
      <TopBar />
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-lg font-semibold mb-3">Employees</h2>
        {error && (
          <p className="mb-3 text-sm text-red-600 border border-red-300 rounded px-3 py-2">
            {error}
          </p>
        )}
        {employees.length === 0 ? (
          <p>No employees.</p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="border px-3 py-2 text-left">ID</th>
                <th className="border px-3 py-2 text-left">Code</th>
                <th className="border px-3 py-2 text-left">Name</th>
                <th className="border px-3 py-2 text-left">Department</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td className="border px-3 py-2">{emp.id}</td>
                  <td className="border px-3 py-2">{emp.employee_code}</td>
                  <td className="border px-3 py-2">{emp.name}</td>
                  <td className="border px-3 py-2">{emp.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
