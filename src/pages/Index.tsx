"use client";

import React, { useState } from "react";
import { HarumJayaTopBar } from "@/components/landing/HarumJayaTopBar";
import { HarumJayaHeader } from "@/components/landing/HarumJayaHeader";
import { HarumJayaNavbar } from "@/components/landing/HarumJayaNavbar";
import { HskSidebar } from "@/components/landing/HskSidebar";
import { HarumJayaHero } from "@/components/landing/HarumJayaHero";
import { HarumJayaAbout } from "@/components/landing/HarumJayaAbout";
import { HarumJayaCareerNews } from "@/components/landing/HarumJayaCareerNews";
import { GoogleReviews } from "@/components/landing/GoogleReviews";
import { HarumJayaRegistrationModal } from "@/components/landing/HarumJayaRegistrationModal";
import { HarumJayaFooter } from "@/components/landing/HarumJayaFooter";
import { Toaster } from "@/components/ui/sonner";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { MapPin } from "lucide-react";
import { useMapsContent } from "@/hooks/useHomeContent";

const Index: React.FC = () => {
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const maps = useMapsContent();

  const handleOpenRegister = () => {
    setRegisterModalOpen(true);
  };

  const handleOpenSidebar = () => {
    setSidebarOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <HarumJayaTopBar />
      <HarumJayaHeader />
      <HarumJayaNavbar 
        onOpenRegister={handleOpenRegister} 
        onOpenSidebar={handleOpenSidebar}
      />
      <HskSidebar 
        open={sidebarOpen} 
        onOpenChange={setSidebarOpen} 
        onOpenRegister={handleOpenRegister}
      />

      <main className="flex-1">
        <HarumJayaHero onOpenRegister={handleOpenRegister} />
        <HarumJayaAbout onOpenRegister={handleOpenRegister} />
        <HarumJayaCareerNews onOpenRegister={handleOpenRegister} />

        <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
                LOKASI KANTOR
              </span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 mt-3">
                Kunjungi Kantor Kami
              </h2>
              <p className="text-slate-600 text-sm mt-2">
                Jalan Kampus UNIDA Nomor 16, Gampong Lamteumen Timur, Kecamatan Jaya Baru, Kota Banda Aceh, Aceh 23320
              </p>
              <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
            </div>

            <a
              href={maps.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl overflow-hidden shadow-xl border-4 border-white hover:border-sky-500 transition-all max-w-5xl mx-auto"
            >
              <iframe
                src={maps.embedUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Lokasi ${maps.locationName}`}
              />
              <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sky-600/20 text-sky-400 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{maps.locationName}</p>
                    <p className="text-slate-400 text-xs">{maps.locationCity}</p>
                  </div>
                </div>
                <span className="bg-sky-500 text-white text-xs font-bold uppercase px-4 py-2 rounded-lg hover:bg-sky-600 transition-colors">
                  Buka di Google Maps →
                </span>
              </div>
            </a>
          </div>
        </section>

        <GoogleReviews mapsLink="https://maps.app.goo.gl/KrjugLTQ99t8xb6e7" />
      </main>

      <HarumJayaRegistrationModal 
        open={registerModalOpen} 
        onOpenChange={setRegisterModalOpen} 
      />
      <HarumJayaFooter />
      <Toaster />
      <MadeWithDyad />
    </div>
  );
};

export default Index;