"use client";

import { FormEvent, useState, useEffect } from "react";
import { useAuth } from "./../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login, user, loading } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState("hire-me@anshumat.org");
  const [password, setPassword] = useState("HireMe@2025!");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && user) {
      router.replace("/shifts");
    }
  }, [user, loading, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(username, password);
    } catch (err: any) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Login to Shift Board
      </h2>
      {error && (
        <p className="mb-3 text-sm text-red-600 border border-red-300 rounded px-3 py-2">
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Username / Email</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="hire-me@anshumat.org"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Password</label>
          <input
            type="password"
            className="w-full border rounded px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 rounded bg-slate-900 text-white mt-2"
        >
          Login
        </button>
      </form>
    </div>
  );
}
