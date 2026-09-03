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
import { HarumJayaFooter } from "@/components/landing/HarumJayaFooter";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
        onOpenSidebar={handleOpenSidebar}
      />

      {/* 4. Slide-in Site Bar (Sidebar Drawer with Home, Perusahaan, Proyek, Karir, News) */}
      <HskSidebar 
        open={sidebarOpen} 
        onOpenChange={setSidebarOpen} 
      />

      {/* 5. Main Sections */}
      <main className="flex-1">
        <HarumJayaHero />
        <HarumJayaAbout />
        <HarumJayaProjects />
        <HarumJayaServices />
        <HarumJayaCareerNews />
      </main>

      {/* 6. Footer */}
      <HarumJayaFooter />
      <MadeWithDyad />
    </div>
  );
};

export default Index;
