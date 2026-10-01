import React from "react";
import { Home, LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { HskLogo } from "@/components/landing/HskLogo";
import { useAuth } from "@/components/auth/AuthContext";

export const AdminHeader: React.FC = () => {
  const navigate = useNavigate();
  const { user, signOut, isAdmin } = useAuth();

  const handleLogout = async () => {
    await signOut();
    navigate("/admin/login", { replace: true });
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className="flex items-center justify-between px-4 lg:px-6 h-16">
        <div className="flex items-center gap-3">
          <HskLogo size="sm" lightMode={true} />
          <div>
            <h1 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Panel Admin
            </h1>
            <p className="text-[10px] text-slate-500">CV Hanya Satu Kata</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-sky-600 px-3 py-1.5 rounded-md border border-slate-200 hover:border-sky-500 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            Lihat Website
          </a>
          {user && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-md border border-slate-200">
              <User className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-xs font-medium text-slate-700 truncate max-w-[150px]">
                {user.email}
              </span>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs font-medium text-red-600 hover:text-white hover:bg-red-600 px-3 py-1.5 rounded-md border border-red-200 hover:border-red-600 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};