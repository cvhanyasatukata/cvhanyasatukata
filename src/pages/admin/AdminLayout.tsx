"use client";

import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  FolderKanban,
  Truck,
  Briefcase,
  Newspaper,
  FileText,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  ChevronDown,
  Loader2,
  Users,
  Eye,
  Target,
  Award,
  Network,
  LineChart,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import { HskLogo } from "@/components/landing/HskLogo";

interface AdminLayoutProps {
  children: React.ReactNode;
}

interface MenuItem {
  path?: string;
  label?: string;
  icon?: React.ElementType;
  badge?: number;
  external?: boolean;
  children?: MenuItem[];
  title?: string;
  items?: MenuItem[];
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [perusahaanOpen, setPerusahaanOpen] = useState(false);

  // Menu items - navigasi panel admin
  const menuSections: MenuItem[] = [
    {
      title: "Beranda",
      items: [
        { path: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { path: "/admin/home", label: "Home", icon: Home },
      ],
    },
    {
      title: "Manajemen Konten",
      items: [
        { path: "/admin/perusahaan", label: "Perusahaan", icon: Users, children: [
          { path: "/admin/perusahaan?section=profil", label: "Profil Perusahaan", icon: Users },
          { path: "/admin/perusahaan?section=visi-misi", label: "Visi & Misi", icon: Target },
          { path: "/admin/perusahaan?section=nilai-inti", label: "Nilai Inti", icon: Award },
          { path: "/admin/perusahaan?section=struktur", label: "Struktur Organisasi", icon: Network },
          { path: "/admin/perusahaan?section=strategi", label: "Strategi Bisnis", icon: LineChart },
        ]},
        { path: "/admin/proyek", label: "Proyek", icon: FolderKanban },
        { path: "/admin/pelayanan", label: "Pelayanan", icon: Truck },
        { path: "/admin/karir", label: "Karir", icon: Briefcase },
        { path: "/admin/news", label: "Berita", icon: Newspaper },
                { path: "/admin/bare-pajak", label: "Pajak", icon: FileText },
                { path: "/admin/kontak", label: "Kontak", icon: Mail },
                      ],
                    },
                  ];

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
      } finally {
        setCheckingAuth(false);
      }
    };

    // Small delay to ensure localStorage is ready
    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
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

  // Show loading while checking auth
  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto mb-2" />
          <p className="text-slate-600 text-sm">Memeriksa status login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-slate-900 text-slate-200 z-40 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } flex flex-col`}
      >
        {/* Logo Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <HskLogo size="sm" lightMode={true} />
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {menuSections.map((section, idx) => (
            <div key={idx}>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-sky-400 px-3 mb-2">
                {section.title}
              </h4>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.path}>
                      {item.external ? (
                        <a
                          href={item.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setSidebarOpen(false)}
                          className="flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-sky-400 transition-colors group"
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="w-4 h-4" />
                            <span className="uppercase tracking-wider">{item.label}</span>
                          </span>
                          <svg className="w-3 h-3 opacity-0 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      ) : item.children && item.children.length > 0 ? (
                        <div>
                          <button
                            onClick={() => setPerusahaanOpen(!perusahaanOpen)}
                            className="w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-sky-400 transition-colors"
                          >
                            <span className="flex items-center gap-2.5">
                              <Icon className="w-4 h-4" />
                              <span className="uppercase tracking-wider">{item.label}</span>
                            </span>
                            <ChevronDown className={`w-3 h-3 transition-transform ${perusahaanOpen ? "rotate-180" : ""}`} />
                          </button>
                          {perusahaanOpen && (
                            <ul className="ml-4 mt-1 space-y-0.5 border-l border-slate-700 pl-3">
                              {item.children?.map((child) => {
                                const ChildIcon = child.icon;
                                return (
                                  <li key={child.path}>
                                    <Link
                                      to={child.path}
                                      onClick={() => setSidebarOpen(false)}
                                      className="flex items-center gap-2 px-3 py-1.5 rounded text-[11px] text-slate-400 hover:text-sky-400 hover:bg-slate-800/50 transition-colors"
                                    >
                                      <ChildIcon className="w-3 h-3" />
                                      <span>{child.label}</span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      ) : (
                        <Link
                          to={item.path}
                          onClick={() => setSidebarOpen(false)}
                          className={`flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                            isActive(item.path)
                              ? "bg-sky-600 text-white shadow-md"
                              : "text-slate-300 hover:bg-slate-800 hover:text-sky-400"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="w-4 h-4" />
                            <span className="uppercase tracking-wider">{item.label}</span>
                          </span>
                          {item.badge && (
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              isActive(item.path) ? "bg-white/20" : "bg-red-500 text-white"
                            }`}>
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* User Profile */}
        <div className="border-t border-slate-800 p-3">
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold text-sm">
                A
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-white">Admin HSK</p>
                <p className="text-[10px] text-slate-400">Super Administrator</p>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${profileOpen ? "rotate-180" : ""}`} />
            </button>

            {profileOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-1 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-xs text-red-400 hover:bg-slate-700 flex items-center gap-2"
                >
                  <LogOut className="w-3 h-3" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
          <div className="flex items-center justify-between px-4 lg:px-6 h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Panel Admin
                </h1>
                <p className="text-[10px] text-slate-500">CV Hanya Satu Kata</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="flex items-center gap-1.5 text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 px-3 py-2 rounded-md transition-colors"
                title="Buka Halaman Utama Website"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">HOME</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs font-medium text-red-600 hover:text-white hover:bg-red-600 px-3 py-2 rounded-md border border-red-200 hover:border-red-600 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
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