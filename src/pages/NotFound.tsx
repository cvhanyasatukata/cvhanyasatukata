"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="text-8xl font-black text-sky-500 mb-4">404</div>
        <h1 className="text-2xl font-bold mb-3">Halaman Tidak Ditemukan</h1>
        <p className="text-slate-400 text-sm mb-8">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan. Kembali ke beranda untuk melanjutkan.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm px-6 py-3 rounded-full transition-colors shadow-lg"
        >
          <Home className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
