import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Perusahaan from "./pages/Perusahaan";
import Proyek from "./pages/Proyek";
import Pelayanan from "./pages/Pelayanan";
import Karir from "./pages/Karir";
import News from "./pages/News";
import NotFound from "./pages/NotFound";
import PanelAdmin from "./pages/PanelAdmin";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminProyek from "./pages/admin/AdminProyek";
import AdminPelayanan from "./pages/admin/AdminPelayanan";
import AdminKarir from "./pages/admin/AdminKarir";
import AdminNews from "./pages/admin/AdminNews";
import AdminPerusahaan from "./pages/admin/AdminPerusahaan";
import AdminHome from "./pages/admin/AdminHome";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Index />} />
        <Route path="/perusahaan" element={<Perusahaan />} />
        <Route path="/proyek" element={<Proyek />} />
        <Route path="/pelayanan" element={<Pelayanan />} />
        <Route path="/karir" element={<Karir />} />
        <Route path="/news" element={<News />} />

        {/* Admin Pages */}
        <Route path="/panel-admin" element={<PanelAdmin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/loginadmincvhanyasatukata" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/proyek" element={<AdminProyek />} />
        <Route path="/admin/pelayanan" element={<AdminPelayanan />} />
        <Route path="/admin/karir" element={<AdminKarir />} />
        <Route path="/admin/news" element={<AdminNews />} />
        <Route path="/admin/perusahaan" element={<AdminPerusahaan />} />
        <Route path="/admin/home" element={<AdminHome />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
