"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { Building2, PencilRuler, HardHat, Building, Lightbulb, GraduationCap, CheckCircle } from "lucide-react";
import { useDataStore, defaultServices } from "@/lib/dataStore";

const iconMap: Record<string, React.ElementType> = {
  Building2, PencilRuler, HardHat, Building, Lightbulb, GraduationCap,
};

const Pelayanan: React.FC = () => {
  const [services] = useDataStore(() => {
    if (typeof window === "undefined") return defaultServices;
    try {
      const raw = localStorage.getItem("hsk_admin_services");
      if (raw) return JSON.parse(raw);
    } catch {}
    return defaultServices;
  }, ["hsk_admin_services"]);

  return (
    <PageLayout>
      <PageHeader 
        title="Layanan Unggulan" 
        subtitle="Solusi terintegrasi untuk kebutuhan konstruksi, teknologi, dan pengembangan SDM konstruksi Anda."
        breadcrumb="PELAYANAN"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Building2;
              return (
                <div key={service.id || i} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-sky-500 transition-all group flex flex-col">
                  <div className="w-14 h-14 rounded-xl bg-slate-900 text-sky-400 flex items-center justify-center mb-5 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-sans font-bold text-lg text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">{service.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <ul className="space-y-2 flex-1">
                    {service.features.map((f, j) => (
                      <li key={j} className="text-xs text-slate-700 font-medium flex items-start gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-sky-600 flex-shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Pelayanan;
