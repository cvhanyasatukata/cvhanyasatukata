"use client";

import React, { useState } from "react";
import { HarumJayaTopBar } from "@/components/landing/HarumJayaTopBar";
import { HarumJayaHeader } from "@/components/landing/HarumJayaHeader";
import { HarumJayaNavbar } from "@/components/landing/HarumJayaNavbar";
import { HskSidebar } from "@/components/landing/HskSidebar";
import { HarumJayaHero } from "@/components/landing/HarumJayaHero";
import { HarumJayaServices } from "@/components/landing/HarumJayaServices";
import { HarumJayaAbout } from "@/components/landing/HarumJayaAbout";
import { HarumJayaProjects } from "@/components/landing/HarumJayaProjects";
import { HarumJayaCareerNews } from "@/components/landing/HarumJayaCareerNews";
import { HarumJayaRegistrationModal } from "@/components/landing/HarumJayaRegistrationModal";
import { HarumJayaFooter } from "@/components/landing/HarumJayaFooter";
import { Toaster } from "@/components/ui/sonner";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { MapPin } from "lucide-react";

const Index: React.FC = () => {
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleOpenRegister = () => {
    setRegisterModalOpen(true);
  };

  const handleOpenSidebar = () => {
    setSidebarOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      {/* 1. Top Sub-header Bar */}
      <HarumJayaTopBar />

      {/* 2. Main Company Header with HSK Logo & Contacts */}
      <HarumJayaHeader />

      {/* 3. Navigation Bar with Site Bar button */}
      <HarumJayaNavbar 
        onOpenRegister={handleOpenRegister} 
        onOpenSidebar={handleOpenSidebar}
      />

      {/* 4. Slide-in Site Bar (Sidebar Drawer with Home, Perusahaan, Proyek, Pelayanan, Karir, News) */}
      <HskSidebar 
        open={sidebarOpen} 
        onOpenChange={setSidebarOpen} 
        onOpenRegister={handleOpenRegister}
      />

      {/* 5. Main Sections */}
      <main className="flex-1">
        <HarumJayaHero onOpenRegister={handleOpenRegister} />
        <HarumJayaAbout onOpenRegister={handleOpenRegister} />
        <HarumJayaProjects />
        <HarumJayaServices onOpenRegister={handleOpenRegister} />
        <HarumJayaCareerNews onOpenRegister={handleOpenRegister} />

        {/* Maps Section */}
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
                Jl. Kampus UNIDA No. 16, Gam. Lamteumen Timur, Kec. Jaya, Kota Banda Aceh
              </p>
              <div className="w-16 h-1 bg-sky-500 mx-auto mt-3 rounded-full" />
            </div>

            <a
              href="https://maps.google.com/?q=UNIDA+Syiah+Kuala+Banda+Aceh"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl overflow-hidden shadow-xl border-4 border-white hover:border-sky-500 transition-all max-w-5xl mx-auto"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3971.066665555555!2d95.3654!3d5.5678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzQnMDAuMCJTIDk1wrAyMSczNC44IkU!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi CV Hanya Satu Kata"
              />
              <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sky-600/20 text-sky-400 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">CV HANYA SATU KATA</p>
                    <p className="text-slate-400 text-xs">Banda Aceh, Kode Pos 23236</p>
                  </div>
                </div>
                <span className="bg-sky-500 text-white text-xs font-bold uppercase px-4 py-2 rounded-lg hover:bg-sky-600 transition-colors">
                  Buka di Google Maps →
                </span>
              </div>
            </a>
          </div>
        </section>
      </main>

      {/* 6. Interactive SKK BNSP Registration Modal */}
      <HarumJayaRegistrationModal 
        open={registerModalOpen} 
        onOpenChange={setRegisterModalOpen} 
      />

      {/* 7. Footer */}
      <HarumJayaFooter />
      <Toaster />
      <MadeWithDyad />
    </div>
  );
};

export default Index;