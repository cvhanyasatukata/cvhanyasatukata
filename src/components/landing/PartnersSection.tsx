"use client";

import React from "react";
import { Building2, Globe, Cpu, Layers2, ShieldAlert, Sparkles } from "lucide-react";

export const PartnersSection: React.FC = () => {
  const partners = [
    { name: "TechNova Corp", icon: Globe },
    { name: "AlphaFintech", icon: Building2 },
    { name: "QuantumSoft", icon: Cpu },
    { name: "CloudMatrix", icon: Layers2 },
    { name: "SecureVentures", icon: ShieldAlert },
  ];

  return (
    <section className="border-y border-border/60 bg-muted/30 py-10">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs sm:text-sm font-semibold tracking-wider text-muted-foreground uppercase mb-6">
          Dipercaya oleh lebih dari 5,000+ perusahaan dan tim profesional di Asia Tenggara
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center justify-items-center opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div 
                key={index}
                className="flex items-center gap-2.5 font-semibold text-foreground/80 hover:text-foreground text-sm sm:text-base transition-colors"
              >
                <Icon className="h-6 w-6 text-indigo-600" />
                <span>{partner.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};