"use client";

import { useState } from "react";
import { useAuth } from "./../context/AuthContext";

export default function AddEmployeeModal({ onClose, onSuccess }: any) {
  const { authFetch } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
    department: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError("");

    const res = await authFetch("/employee/register", {
      method: "POST",
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      const err = await res.json();
      setError(err?.non_field_errors?.[0] || "Failed to create employee");
      return;
    }

    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded shadow p-6 w-[400px]">
        <h2 className="text-lg font-semibold mb-4">Create Employee</h2>

        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            className="border w-full px-3 py-2 rounded"
            placeholder="Username"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
            required
          />

          <input
            className="border w-full px-3 py-2 rounded"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            type="password"
            className="border w-full px-3 py-2 rounded"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <input
            className="border w-full px-3 py-2 rounded"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          <input
            className="border w-full px-3 py-2 rounded"
            placeholder="Department"
            value={form.department}
            onChange={(e) =>
              setForm({ ...form, department: e.target.value })
            }
            required
          />

          <button className="w-full bg-emerald-600 text-white py-2 rounded">
            Create
          </button>
        </form>

        <button
          onClick={onClose}
          className="mt-3 text-sm text-gray-600 underline"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
