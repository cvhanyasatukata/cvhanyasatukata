"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { PartnersSection } from "@/components/landing/PartnersSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { ProductPreview } from "@/components/landing/ProductPreview";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { CtaSection } from "@/components/landing/CtaSection";
import { Footer } from "@/components/landing/Footer";
import { LeadDialog } from "@/components/landing/LeadDialog";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index: React.FC = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Starter");

  const handleOpenDemo = (plan = "Starter") => {
    setSelectedPlan(plan);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Sticky Navigation */}
      <Navbar onOpenDemo={() => handleOpenDemo()} />

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection onOpenDemo={() => handleOpenDemo()} />
        <PartnersSection />
        <FeaturesSection />
        <ProductPreview onOpenDemo={() => handleOpenDemo()} />
        <TestimonialsSection />
        <PricingSection onOpenDemo={handleOpenDemo} />
        <FaqSection />
        <CtaSection onOpenDemo={() => handleOpenDemo()} />
      </main>

      {/* Interactive Modal for Lead Capture / Free Trial */}
      <LeadDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
        selectedPlan={selectedPlan}
      />

      {/* Footer */}
      <Footer />
      <MadeWithDyad />
    </div>
  );
};

export default Index;