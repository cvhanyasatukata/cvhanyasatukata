import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/components/auth/AuthContext";
import Index from "./pages/Index";
import Perusahaan from "./pages/Perusahaan";
import Proyek from "./pages/Proyek";
import Pelayanan from "./pages/Pelayanan";
import Karir from "./pages/Karir";
import News from "./pages/News";
import Kontak from "./pages/Kontak";
import BarePajak from "./pages/BarePajak";
import NotFound from "./pages/NotFound";
import PanelAdmin from "./pages/PanelAdmin";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminProyek from "./pages/admin/AdminProyek";
import AdminPelayanan from "./pages/admin/AdminPelayanan";
import AdminKarir from "./pages/admin/AdminKarir";
import AdminNews from "./pages/admin/AdminNews";
import AdminBarePajak from "./pages/admin/AdminBarePajak";
import AdminPerusahaan from "./pages/admin/AdminPerusahaan";
import AdminHome from "./pages/admin/AdminHome";
import AdminKontak from "./pages/admin/AdminKontak";

// Protected route component for admin pages
function AdminProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-sky-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Index />} />
      <Route path="/perusahaan" element={<Perusahaan />} />
      <Route path="/proyek" element={<Proyek />} />
      <Route path="/pelayanan" element={<Pelayanan />} />
      <Route path="/karir" element={<Karir />} />
      <Route path="/news" element={<News />} />
      <Route path="/bare-pajak" element={<BarePajak />} />
      <Route path="/kontak" element={<Kontak />} />

      {/* Admin Login Pages (public) */}
      <Route path="/panel-admin" element={<PanelAdmin />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/loginadmincvhsk" element={<AdminLogin />} />

      {/* Protected Admin Pages */}
      <Route
        path="/admin/dashboard"
        element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/proyek"
        element={
          <AdminProtectedRoute>
            <AdminProyek />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/pelayanan"
        element={
          <AdminProtectedRoute>
            <AdminPelayanan />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/karir"
        element={
          <AdminProtectedRoute>
            <AdminKarir />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/news"
        element={
          <AdminProtectedRoute>
            <AdminNews />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/bare-pajak"
        element={
          <AdminProtectedRoute>
            <AdminBarePajak />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/perusahaan"
        element={
          <AdminProtectedRoute>
            <AdminPerusahaan />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/kontak"
        element={
          <AdminProtectedRoute>
            <AdminKontak />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/home"
        element={
          <AdminProtectedRoute>
            <AdminHome />
          </AdminProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;