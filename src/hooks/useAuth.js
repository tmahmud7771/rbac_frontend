"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "@/services/api";
import { ENDPOINTS } from "@/services/endpoints";
import { authStorage } from "@/lib/auth-storage";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(authStorage.getUser());
  const [loading, setLoading] = useState(true);

  // bootstrap (optional): validate token / get fresh user
  useEffect(() => {
    const token = authStorage.getToken();
    const baseUrl_me = `${process.env.NEXT_PUBLIC_API_BASE_URL}${ENDPOINTS.AUTH_ME}`;
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get(baseUrl_me)
      .then(({ data }) => {
        setUser(data?.user ?? authStorage.getUser());
      })
      .catch(() => {
        authStorage.clearAll();
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const baseUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}${ENDPOINTS.AUTH_LOGIN}`;

  const login = async (email, password) => {
    const { data } = await api.post(baseUrl, {
      email,
      password,
    });
    // expecting your sample response shape:
    // { token: "...", user: { id, ebaseUrlmail } }
    authStorage.setToken(data.token);
    authStorage.setUser(data.user);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    authStorage.clearAll();
    setUser(null);
    if (typeof window !== "undefined") window.location.href = "/login";
  };

  const value = useMemo(
    () => ({ user, setUser, loading, login, logout }),
    [user, loading]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
