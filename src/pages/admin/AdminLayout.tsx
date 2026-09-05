"use client";

import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  LogOut,
} from "lucide-react";
import { HskLogo } from "@/components/landing/HskLogo";

interface AdminLayoutProps {
  children: React.ReactNode;
}

interface MenuItem {
  path: string;
  label: string;
  icon: React.ElementType;
  badge?: number;
  external?: boolean;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  // Check if logged in - with proper handling
  useEffect(() => {
    const checkAuth = () => {
      try {
        const isLoggedIn = localStorage.getItem("adminLoggedIn");
        if (!isLoggedIn) {
          navigate("/admin/login", { replace: true });
        }
      } catch (error) {
        // localStorage not available
        navigate("/admin/login", { replace: true });
      }
    };

    // Check immediately
    checkAuth();
  }, [navigate]);

  const handleLogout = () => {
    try {
      localStorage.removeItem("adminLoggedIn");
      localStorage.removeItem("adminUsername");
    } catch (error) {
      // localStorage not available
    }
    navigate("/admin/login", { replace: true });
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
          <div className="flex items-center justify-between px-4 lg:px-6 h-16">
            <div className="flex items-center gap-3">
              <h1 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Panel Admin
              </h1>
              <p className="text-[10px] text-slate-500">CV Hanya Satu Kata</p>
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

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;