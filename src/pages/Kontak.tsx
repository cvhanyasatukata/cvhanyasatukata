"use client";

import React from "react";
import { PageLayout } from "@/components/landing/PageLayout";
import { PageHeader } from "@/components/landing/PageHeader";
import { MapPin, Mail, Phone, Clock, MapPin as MapPinIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useKontakContent } from "@/hooks/useKontakContent";

const Kontak: React.FC = () => {
  const kontak = useKontakContent();

  const contactInfo = [
    {
      icon: MapPinIcon,
      title: "Alamat Kantor",
      details: kontak.alamat
    },
    {
      icon: Mail,
      title: "Email",
      details: kontak.email
    },
    {
      icon: Phone,
      title: "Telepon / WhatsApp",
      details: kontak.telepon
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      details: kontak.jamOperasional
    }
  ];

  return (
    <PageLayout>
      <PageHeader
        title="Kontak Kami"
        subtitle="Hubungi tim kami untuk pertanyaan, konsultasi proyek, atau kerja sama. Kami siap membantu Anda."
        breadcrumb="KONTAK"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="max-w-2xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-sans font-bold text-slate-900 text-center">Informasi Kontak</h2>
              <p className="text-slate-600 leading-relaxed text-center">
                CV Hanya Satu Kata berkomitmen untuk memberikan layanan terbaik. 
                Jangan ragu untuk menghubungi kami melalui saluran apa pun di bawah ini.
              </p>

              <div className="space-y-5">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex gap-4 p-5 bg-slate-50 rounded-xl border border-slate-200 hover:border-sky-300 hover:shadow-md transition-all">
                      <div className="w-12 h-12 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-sans font-bold text-base text-slate-900 mb-2">{item.title}</h3>
                        <div className="space-y-1">
                          {item.details.map((detail, i) => (
                            <p key={i} className="text-sm text-slate-600">• {detail}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3 justify-center">
                <Button variant="outline" onClick={() => window.open("https://maps.app.goo.gl/KrjugLTQ99t8xb6e7", "_blank")} className="border-sky-600 text-sky-600 hover:bg-sky-50 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Lihat di Google Maps
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </PageLayout>
  );
};

export default Kontak;