"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import EmployeesPanel from "./EmployeesPanel";
import ShiftsList from "./ShiftsList";
import CreateShiftForm from "./CreateShiftForm";
import AddEmployeeModal from "./../components/AddEmployeeModal";

export default function ShiftsInner() {
  const { user, authFetch } = useAuth();

  const [employees, setEmployees] = useState<any[]>([]);
  const [shifts, setShifts] = useState<any[]>([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(
    null
  );
  const [dateFilter, setDateFilter] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isAdmin = user?.role === "ADMIN";

  const loadEmployees = async () => {
    const res = await authFetch("/employees");
    if (!res.ok) return;
    const data = await res.json();
    setEmployees(data);

    if (!selectedEmployeeId && data.length > 0) {
      setSelectedEmployeeId(data[0].id);
    }
  };

  const loadShifts = async () => {
    setLoading(true);
    const q = new URLSearchParams();

    if (isAdmin && selectedEmployeeId)
      q.set("employee", String(selectedEmployeeId));
    if (dateFilter) q.set("date", dateFilter);

    const res = await authFetch(`/shifts`);
    const data = await res.json();
    setShifts(data);
    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) loadEmployees();
  }, []);

  useEffect(() => {
    if (!isAdmin || selectedEmployeeId !== null) {
      loadShifts();
    }
  }, [selectedEmployeeId, dateFilter]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[240px,1fr] gap-4 mt-4">
      {isAdmin && (
        <EmployeesPanel
          employees={employees}
          selectedEmployeeId={selectedEmployeeId}
          onSelect={setSelectedEmployeeId}
        />
      )}

      <div className="space-y-4">
        <CreateShiftForm
          isAdmin={isAdmin}
          employees={employees}
          selectedEmployeeId={selectedEmployeeId}
          loadShifts={loadShifts}
          setError={setError}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
        />

        <ShiftsList
          shifts={shifts}
          isAdmin={isAdmin}
          loading={loading}
          error={error}
          onDeleteShift={async (id: number) => {
            if (!confirm("Delete this shift?")) return;
            await authFetch(`/shift/${id}`, { method: "DELETE" });
            setShifts(shifts.filter((s) => s.id !== id));
          }}
        />
      </div>
    </div>
  );
}
