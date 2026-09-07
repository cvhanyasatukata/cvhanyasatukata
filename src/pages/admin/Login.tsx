"use client";

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Lock, User, AlertCircle, ShieldAlert } from "lucide-react";
import { HskLogo } from "@/components/landing/HskLogo";
import { supabase } from "@/integrations/supabase/client";

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);

  // Clear login flag on mount — user MUST enter credentials every time
  useEffect(() => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminUsername");
  }, []);

  // Lockout timer
  useEffect(() => {
    if (lockedUntil) {
      const remaining = Math.ceil((lockedUntil - Date.now()) / 1000);
      if (remaining > 0) {
        const timer = setTimeout(() => {
          setLockedUntil(null);
          setAttempts(0);
        }, remaining * 1000);
        return () => clearTimeout(timer);
      } else {
        setLockedUntil(null);
        setAttempts(0);
      }
    }
  }, [lockedUntil]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (lockedUntil && Date.now() < lockedUntil) {
      const remaining = Math.ceil((lockedUntil - Date.now()) / 1000);
      setError(`Terlalu banyak percobaan gagal. Coba lagi dalam ${remaining} detik.`);
      return;
    }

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
      const trimmedEmail = email.trim().toLowerCase();
      let isValid = false;

      // Verify against Supabase admin_users table (single source of truth)
      const { data: dbData, error: dbError } = await supabase
        .from("admin_users")
        .select("email, password")
        .eq("email", trimmedEmail)
        .maybeSingle();

      if (!dbError && dbData && dbData.password === password) {
        isValid = true;
      }

      if (isValid) {
        localStorage.setItem("adminLoggedIn", "true");
        localStorage.setItem("adminUsername", trimmedEmail);
        setAttempts(0);
        navigate("/admin/dashboard", { replace: true });
        return;
      }

      // Wrong credentials
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      if (newAttempts >= 5) {
        setLockedUntil(Date.now() + 60000); // Lock for 60 seconds
        setError("Terlalu banyak percobaan gagal. Login dikunci selama 60 detik.");
      } else {
        setError(`Email atau password salah. Sisa percobaan: ${5 - newAttempts} kali.`);
      }
    } catch (err) {
      setError("Tidak bisa terhubung ke server. Coba lagi nanti.");
    } finally {
      setLoading(false);
    }
  };

  const isLocked = lockedUntil !== null && Date.now() < lockedUntil;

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

          {/* Security Notice */}
          <div className="bg-amber-50 border-b border-amber-200 px-6 py-3 flex items-center gap-2 text-xs text-amber-800">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span><strong>Akses terbatas.</strong> Hanya admin yang berwenang.</span>
          </div>

          {/* Form */}
          <div className="px-8 py-8">
            <form onSubmit={handleLogin} autoComplete="off" className="space-y-5">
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
                    placeholder="Masukkan email admin"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(""); }}
                    required
                    disabled={loading || isLocked}
                    className="pl-10 h-11 text-sm"
                    autoComplete="off"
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
                    disabled={loading || isLocked}
                    className="pl-10 pr-10 h-11 text-sm"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    disabled={loading || isLocked}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading || isLocked}
                className="w-full h-11 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Memverifikasi..." : isLocked ? "Login Dikunci" : "MASUK PANEL ADMIN"}
              </Button>
            </form>

            {isLocked && (
              <p className="text-[11px] text-red-600 text-center mt-3 font-medium">
                ⚠️ Login dikunci karena terlalu banyak percobaan gagal. Tunggu 60 detik.
              </p>
            )}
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
