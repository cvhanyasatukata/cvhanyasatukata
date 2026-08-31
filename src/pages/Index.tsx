"use client";

import React, { useState } from "react";
import { HarumJayaTopBar } from "@/components/landing/HarumJayaTopBar";
import { HarumJayaHeader } from "@/components/landing/HarumJayaHeader";
import { HarumJayaNavbar } from "@/components/landing/HarumJayaNavbar";
import { HarumJayaHero } from "@/components/landing/HarumJayaHero";
import { HarumJayaServices } from "@/components/landing/HarumJayaServices";
import { HarumJayaAbout } from "@/components/landing/HarumJayaAbout";
import { HarumJayaProjects } from "@/components/landing/HarumJayaProjects";
import { HarumJayaRegistrationModal } from "@/components/landing/HarumJayaRegistrationModal";
import { HarumJayaFooter } from "@/components/landing/HarumJayaFooter";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index: React.FC = () => {
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  const handleOpenRegister = () => {
    setRegisterModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col font-sans selection:bg-amber-500 selection:text-white">
      {/* 1. Top Sub-header Bar */}
      <HarumJayaTopBar />

      {/* 2. Main Company Header with Logo & Contacts */}
      <HarumJayaHeader />

      {/* 3. Dark Blue / Navy Navigation Bar with Icons & Search */}
      <HarumJayaNavbar onOpenRegister={handleOpenRegister} />

      {/* 4. Exact Matching Hero Banner */}
      <main className="flex-1">
        <HarumJayaHero onOpenRegister={handleOpenRegister} />
        <HarumJayaServices onOpenRegister={handleOpenRegister} />
        <HarumJayaAbout onOpenRegister={handleOpenRegister} />
        <HarumJayaProjects />
      </main>

      {/* 5. Interactive SKK BNSP Registration Modal */}
      <HarumJayaRegistrationModal 
        open={registerModalOpen} 
        onOpenChange={setRegisterModalOpen} 
      />

      {/* 6. Footer */}
      <HarumJayaFooter />
      <MadeWithDyad />
    </div>
  );
};

export default Index;