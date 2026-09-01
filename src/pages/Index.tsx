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
import { QuickNavSwitcher } from "@/components/common/QuickNavSwitcher";
import { MadeWithDyad } from "@/components/made-with-dyad";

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

      {/* 3. Navigation Bar with Site Bar & Direct Admin Button */}
      <HarumJayaNavbar 
        onOpenRegister={handleOpenRegister} 
        onOpenSidebar={handleOpenSidebar}
      />

      {/* 4. Slide-in Site Bar */}
      <HskSidebar 
        open={sidebarOpen} 
        onOpenChange={setSidebarOpen} 
        onOpenRegister={handleOpenRegister}
      />

      {/* 5. Main Sections */}
      <main className="flex-1">
        <HarumJayaHero onOpenRegister={handleOpenRegister} />
          <HarumJayaAbout onOpenRegister={handleOpenRegister} />
          <HarumJayaStructureValues onOpenRegister={handleOpenRegister} />
          <HarumJayaProjects />
        <HarumJayaServices onOpenRegister={handleOpenRegister} />
        <HarumJayaCareerNews onOpenRegister={handleOpenRegister} />
      </main>

      {/* 6. Interactive SKK BNSP Registration Modal */}
      <HarumJayaRegistrationModal 
        open={registerModalOpen} 
        onOpenChange={setRegisterModalOpen} 
      />

      {/* 7. Footer */}
      <HarumJayaFooter />

      {/* 8. Quick Floating Switcher (One-Click to Admin Panel / Public Portal) */}
      <QuickNavSwitcher />
      <MadeWithDyad />
    </div>
  );
};

export default Index;