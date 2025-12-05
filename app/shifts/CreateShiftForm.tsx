"use client";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function CreateShiftForm({
  isAdmin,
  employees,
  selectedEmployeeId,
  loadShifts,
  setError,
}: any) {
  const { authFetch } = useAuth();

  const [form, setForm] = useState({
    employee_id: selectedEmployeeId || "",
    date: "",
    start_time: "",
    end_time: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError("");

    const body: any = {
      date: form.date,
      start_time: form.start_time,
      end_time: form.end_time,
    };

    if (isAdmin) {
      if (!form.employee_id) {
        setError("Please select employee");
        return;
      }
      body.employee_id = Number(form.employee_id);
    }

    const res = await authFetch("/shifts", {
      method: "POST",
      body: JSON.stringify(body),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.non_field_errors?.[0] || "Failed to create shift");
      return;
    }

    setForm({
      employee_id: selectedEmployeeId || "",
      date: "",
      start_time: "",
      end_time: "",
    });

    loadShifts();
  };

  return (
    <div className="bg-white rounded shadow p-4">
      <h3 className="font-semibold mb-3">Create Shift</h3>

      <form onSubmit={handleSubmit} className="flex gap-3 flex-wrap">

        {isAdmin && (
          <div>
            <label className="block text-sm mb-1">Employee</label>
            <select
              className="border rounded px-3 py-2 min-w-[180px]"
              value={form.employee_id}
              onChange={(e) =>
                setForm({ ...form, employee_id: e.target.value })
              }
              required
            >
              <option value="">Select...</option>
              {employees.map((emp: any) => (
                <option key={emp.id} value={emp.id}>
                  {emp.employee_code} - {emp.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm mb-1">Date</label>
          <input
            type="date"
            className="border rounded px-3 py-2"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Start Time</label>
          <input
            type="time"
            className="border rounded px-3 py-2"
            value={form.start_time}
            onChange={(e) => setForm({ ...form, start_time: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">End Time</label>
          <input
            type="time"
            className="border rounded px-3 py-2"
            value={form.end_time}
            onChange={(e) => setForm({ ...form, end_time: e.target.value })}
            required
          />
        </div>

        <button
          type="submit"
          className="px-4 py-1 rounded bg-emerald-600 text-white"
        >
          Add Shift
        </button>
      </form>
    </div>
  );
}
