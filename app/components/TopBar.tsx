"use client";

import { useAuth } from "./../context/AuthContext";

export default function TopBar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="mb-4 flex justify-between items-center">
      <div>
        <p className="font-semibold">
          Hello, {user.username}{" "}
          <span className="text-xs px-2 py-1 rounded bg-slate-200 ml-2">
            {user.role}
          </span>
        </p>
      </div>
      <button
        className="px-3 py-1 rounded bg-red-500 text-white text-sm"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}
