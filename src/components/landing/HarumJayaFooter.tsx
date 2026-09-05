"use client";

import React from "react";
import { Mail, MapPin, Clock, Instagram } from "lucide-react";
import { HskLogo } from "./HskLogo";

// TikTok Icon (karena belum ada di lucide-react)
const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.45a8.16 8.16 0 0 0 4.77 1.52V6.69a4.85 4.85 0 0 1-1.84-0z" />
  </svg>
);

export const HarumJayaFooter: React.FC = () => {
  return (
    <footer className="bg-[#0f172a] text-slate-300 border-t-4 border-sky-500 text-xs">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand Col */}
          <div className="space-y-4">
            <HskLogo size="md" lightMode={true} />
            <p className="text-slate-400 text-xs leading-relaxed pt-1">
              Perusahaan General Contractor &amp; Leveransier Suplai Material dan Alat Berat terpercaya di Indonesia.
            </p>

            {/* Social Media */}
            <div className="pt-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400 mb-2.5">
                Ikuti Kami
              </p>
              <div className="flex items-center gap-2">
                <a
                  href="https://instagram.com/cvhanyasatukata"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram CV Hanya Satu Kata"
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-gradient-to-br hover:from-pink-500 hover:via-red-500 hover:to-yellow-500 text-slate-300 hover:text-white flex items-center justify-center transition-all border border-slate-700 hover:border-transparent"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://tiktok.com/@cv.hanyasatukata"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok CV Hanya Satu Kata"
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-black text-slate-300 hover:text-white flex items-center justify-center transition-all border border-slate-700 hover:border-sky-400"
                >
                  <TikTokIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Training / BNSP */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-sky-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Layanan Utama
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>• Kontraktor Gedung</li>
              <li>• Pekerjaan Sipil</li>
              <li>• Rancang dan Bangun</li>
              <li>• Program Magang</li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-sky-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Kantor Operasional
            </h4>
            <div className="space-y-2.5 text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a href="mailto:hanyasatukata@gmail.com" className="hover:text-sky-400 transition-colors">
                  hanyasatukata@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>Senin - Sabtu: 08.00 - 17.30</span>
              </div>
            </div>
          </div>

          {/* Maps Col */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-sky-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Lokasi Kami
            </h4>
            <a
              href="https://maps.google.com/?q=UNIDA+Syiah+Kuala+Banda+Aceh"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl overflow-hidden border border-slate-700 hover:border-sky-500 transition-colors"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.066665555555!2d95.3654!3d5.5678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnMDAuMCJTIDk1wrAyMSczNC44IkU!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="140"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
                title="Lokasi CV Hanya Satu Kata di Google Maps"
              />
              <div className="bg-slate-800 px-3 py-2 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-[10px] text-sky-400 font-semibold uppercase tracking-wider">
                  Buka di Google Maps →
                </span>
              </div>
            </a>
          </div>

        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 text-center text-slate-500 text-[11px] flex flex-col sm:flex-row justify-between items-center gap-2">
                  <p>© {new Date().getFullYear()} CV HANYA SATU KATA. All Rights Reserved.</p>
                  <div className="flex items-center gap-3">
                    <a href="/admin/login" className="text-sky-400 hover:text-sky-300 font-medium hover:underline">
                      Login Panel Admin
                    </a>
                    <span className="text-slate-700">|</span>
                    <p className="text-sky-400 font-medium">Banda Aceh, Aceh - 23320</p>
                  </div>
                  <button
                    onClick={() => window.location.href = "/admin/login"}
                    className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded transition-colors"
                    aria-label="Login Panel Admin"
                  >
                    Panel Admin
                  </button>
                </div>
      </div>
    </footer>
  );
};