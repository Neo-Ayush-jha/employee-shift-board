"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

type User = {
  id: number;
  username: string;
  email: string;
  role: "ADMIN" | "USER";
};

type AuthContextType = {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  authFetch: (
    input: string,
    init?: RequestInit
  ) => Promise<Response>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "shiftboard_auth";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Load from localStorage on first load
  useEffect(() => {
    const stored = typeof window !== "undefined"
      ? localStorage.getItem(STORAGE_KEY)
      : null;
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed.user);
        setAccessToken(parsed.access);
      } catch {
        // ignore
      }
    }
    setLoading(false);
  }, []);

  const saveAuth = (data: { user: User; access: string; refresh?: string }) => {
    setUser(data.user);
    setAccessToken(data.access);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  };

  const clearAuth = () => {
    setUser(null);
    setAccessToken(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const login = async (username: string, password: string) => {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.detail || "Invalid credentials");
    }

    const data = await res.json();
    // { access, refresh, user: { ... } }
    saveAuth({ access: data.access, user: data.user, refresh: data.refresh });
    router.push("/shifts");
  };

  const logout = () => {
    clearAuth();
    router.push("/login");
  };

  // Wrapper around fetch that:
  // - adds Authorization header
  // - if 401 => logout (token invalid)
  const authFetch = async (input: string, init: RequestInit = {}) => {
    if (!accessToken) throw new Error("No access token, please login");

    const headers = new Headers(init.headers || {});
    headers.set("Authorization", `Bearer ${accessToken}`);
    headers.set("Content-Type", headers.get("Content-Type") || "application/json");

    const res = await fetch(`${API_URL}${input}`, {
      ...init,
      headers,
    });

    if (res.status === 401) {
      // token expired/invalid
      clearAuth();
      router.push("/login");
      throw new Error("Unauthorized, please login again");
    }

    return res;
  };

  return (
    <AuthContext.Provider
      value={{ user, accessToken, loading, login, logout, authFetch }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
