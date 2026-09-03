"use client";

import React, { useState, ReactNode } from "react";
import { HarumJayaTopBar } from "@/components/landing/HarumJayaTopBar";
import { HarumJayaHeader } from "@/components/landing/HarumJayaHeader";
import { HarumJayaNavbar } from "@/components/landing/HarumJayaNavbar";
import { HskSidebar } from "@/components/landing/HskSidebar";
import { HarumJayaFooter } from "@/components/landing/HarumJayaFooter";
import { MadeWithDyad } from "@/components/made-with-dyad";

interface PageLayoutProps {
  children: ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <HarumJayaTopBar />
      <HarumJayaHeader />
      <HarumJayaNavbar
        onOpenSidebar={() => setSidebarOpen(true)}
      />
      <HskSidebar
        open={sidebarOpen}
        onOpenChange={setSidebarOpen}
      />

      <main className="flex-1">{children}</main>

      <HarumJayaFooter />
      <MadeWithDyad />
    </div>
  );
};
