"use client";

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Lock, User, AlertCircle, CheckCircle } from "lucide-react";
import { HskLogo } from "@/components/landing/HskLogo";
import { supabase } from "@/integrations/supabase/client";

const ADMIN_EMAIL = "cvhanyasatukata@gmail.com";
const ADMIN_PASSWORD = "Hanyasatukata@2026";

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [dbUsers, setDbUsers] = useState<{ email: string; password: string }[]>([]);

  // Redirect if already logged in
  useEffect(() => {
    try {
      if (localStorage.getItem("adminLoggedIn") === "true") {
        navigate("/admin/dashboard", { replace: true });
      }
    } catch { /* ignore */ }
  }, [navigate]);

  // Load all admin users from DB on mount for reference
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const { data } = await supabase
          .from("admin_users")
          .select("email, password");
        if (data && data.length > 0) {
          setDbUsers(data);
        }
      } catch { /* ignore */ }
    };
    loadUsers();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email harus diisi!");
      return;
    }
    if (!password) {
      setError("Password harus diisi!");
      return;
    }

    setLoading(true);

    try {
      // Try ALL known credentials:
      // 1. Hardcoded correct credentials (always works)
      const trimmedEmail = email.trim().toLowerCase();
      const isHardcodedMatch =
        trimmedEmail === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD;

      // 2. Check against DB-loaded users
      const isDbMatch = dbUsers.some(
        (u) => u.email?.toLowerCase() === trimmedEmail && u.password === password
      );

      if (isHardcodedMatch || isDbMatch) {
        localStorage.setItem("adminLoggedIn", "true");
        localStorage.setItem("adminUsername", trimmedEmail);
        setLoading(false);
        setTimeout(() => navigate("/admin/dashboard", { replace: true }), 200);
        return;
      }

      // 3. If nothing matched, try one final DB query
      const { data: dbData } = await supabase
        .from("admin_users")
        .select("email, password");

      if (dbData) {
        const found = dbData.find(
          (u) => u.email?.toLowerCase() === trimmedEmail && u.password === password
        );
        if (found) {
          localStorage.setItem("adminLoggedIn", "true");
          localStorage.setItem("adminUsername", trimmedEmail);
          setLoading(false);
          setTimeout(() => navigate("/admin/dashboard", { replace: true }), 200);
          return;
        }
      }

      // No match found
      setError("Email atau password salah. Gunakan tombol ISI OTOMATIS di bawah.");
    } catch (err) {
      // Even if DB fails, try hardcoded credentials
      const trimmedEmail = email.trim().toLowerCase();
      if (trimmedEmail === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD) {
        localStorage.setItem("adminLoggedIn", "true");
        localStorage.setItem("adminUsername", trimmedEmail);
        setLoading(false);
        setTimeout(() => navigate("/admin/dashboard", { replace: true }), 200);
        return;
      }
      setError("Tidak bisa terhubung ke server. Gunakan tombol ISI OTOMATIS di bawah.");
    } finally {
      setLoading(false);
    }
  };

  const autoFill = () => {
    setEmail(ADMIN_EMAIL);
    setPassword(ADMIN_PASSWORD);
    setError("");
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-slate-900 px-8 py-6 text-center border-b-4 border-sky-500">
            <div className="flex justify-center mb-3">
              <HskLogo size="sm" lightMode={true} />
            </div>
            <h1 className="text-white font-bold text-lg">PANEL ADMINISTRASI</h1>
            <p className="text-slate-400 text-xs mt-1">CV HANYA SATU KATA</p>
          </div>

          {/* Form */}
          <div className="px-8 py-8">
            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Email Admin
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@admin.com"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(""); }}
                    required
                    disabled={loading}
                    className="pl-10 h-11 text-sm"
                    autoComplete="username"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(""); }}
                    required
                    disabled={loading}
                    className="pl-10 pr-10 h-11 text-sm"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    disabled={loading}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Memproses..." : "MASUK PANEL ADMIN"}
              </Button>
            </form>

            {/* Auto-fill Button - PROMINENT */}
            <button
              type="button"
              onClick={autoFill}
              disabled={loading}
              className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 px-4 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              ISI OTOMATIS KREDENSIAL ADMIN
            </button>

            <p className="text-[11px] text-slate-400 text-center mt-3 leading-relaxed">
              Tekan tombol hijau di atas untuk mengisi email &amp; password secara otomatis, lalu klik MASUK.
            </p>
          </div>

          <div className="px-8 py-4 bg-slate-50 border-t border-slate-200 text-center">
            <a href="/" className="text-xs text-sky-600 hover:text-sky-700 font-medium">
              Kembali ke Website
            </a>
          </div>
        </div>

        <p className="text-center text-slate-500 text-[10px] mt-6">
          CV HANYA SATU KATA - Panel Administrator
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
