"use client";

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Lock, User, AlertCircle, CheckCircle } from "lucide-react";
import { HskLogo } from "@/components/landing/HskLogo";

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    // Simulasi validasi - hapus setTimeout untuk respons instan
    try {
      if (username.trim() === "cvhanyasatukata@gmail.com" && password.trim() === "Hanyasatukata@2026") {
        // Set localStorage SEBELUM navigasi
        localStorage.setItem("adminLoggedIn", "true");
        localStorage.setItem("adminUsername", "admin");
        setSuccess(true);
        
        // Navigasi setelah state update
        setTimeout(() => {
          navigate("/admin/dashboard", { replace: true });
        }, 100);
      } else {
        setError("Username atau password salah! Periksa kembali kredensial Anda.");
      }
    } catch (err) {
      setError("Terjadi kesalahan sistem. Coba lagi.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Auto-fill demo credentials untuk kemudahan testing
  const fillDemo = () => {
      setUsername("cvhanyasatukata@gmail.com");
      setPassword("Hanyasatukata@2026");
    };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-slate-900 px-8 py-6 text-center border-b-4 border-sky-500">
            <div className="flex justify-center mb-3">
              <HskLogo size="sm" lightMode={true} />
            </div>
            <h1 className="text-white font-bold text-lg">PANEL ADMINISTRASI</h1>
            <p className="text-slate-400 text-xs mt-1">CV HANYA SATU KATA</p>
          </div>

          <div className="px-8 py-8">
            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm animate-shake">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-lg text-sm">
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Login berhasil! Mengalihkan...</span>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="username" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Masukkan username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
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
                    onChange={(e) => setPassword(e.target.value)}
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

            <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Demo Login:</p>
                          <div className="space-y-1.5">
                            <p className="text-xs text-slate-600">Username: <span className="font-mono font-bold">cvhanyasatukata@gmail.com</span></p>
                            <p className="text-xs text-slate-600">Password: <span className="font-mono font-bold">Hanyasatukata@2026</span></p>
                          </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-3 w-full"
                onClick={fillDemo}
                disabled={loading}
              >
                Isi Otomatis Demo
              </Button>
            </div>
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

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;